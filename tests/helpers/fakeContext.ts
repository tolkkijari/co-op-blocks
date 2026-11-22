// A fake canvas context that records every drawing call.

import type { DrawContext } from '../../src/render/context';

export interface RecordedCall {
  readonly name: string;
  readonly args: readonly unknown[];
  readonly fillStyle: unknown;
  readonly strokeStyle: unknown;
}

export class FakeContext implements DrawContext {
  fillStyle: string | CanvasGradient | CanvasPattern = '';
  strokeStyle: string | CanvasGradient | CanvasPattern = '';
  lineWidth = 1;
  font = '';
  textAlign: CanvasTextAlign = 'start';
  textBaseline: CanvasTextBaseline = 'alphabetic';
  readonly calls: RecordedCall[] = [];

  private record(name: string, args: unknown[]): void {
    this.calls.push({ name, args, fillStyle: this.fillStyle, strokeStyle: this.strokeStyle });
  }

  callsNamed(name: string): RecordedCall[] {
    return this.calls.filter((call) => call.name === name);
  }

  fillRect(...args: [number, number, number, number]): void {
    this.record('fillRect', args);
  }
  strokeRect(...args: [number, number, number, number]): void {
    this.record('strokeRect', args);
  }
  fillText(text: string, x: number, y: number): void {
    this.record('fillText', [text, x, y]);
  }
  beginPath(): void {
    this.record('beginPath', []);
  }
  moveTo(...args: [number, number]): void {
    this.record('moveTo', args);
  }
  lineTo(...args: [number, number]): void {
    this.record('lineTo', args);
  }
  stroke(): void {
    this.record('stroke', []);
  }
}
