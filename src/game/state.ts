// Creating the game state and small helpers for updating it immutably.

import { BOARD_COLS, BOARD_ROWS } from '../config';
import { createBoard } from '../core/board';
import { drawFromBag } from '../core/randomizer';
import type { GameState, Piece, PlayerId, PlayerState, Rng } from '../types';

export const PLAYER_IDS: readonly PlayerId[] = [0, 1];

export function createPlayer(rng: Rng): PlayerState {
  const { shape, bag } = drawFromBag([], rng);
  return { piece: null, next: shape, bag, gravityTimer: 0, lockTimer: 0, lockResets: 0 };
}

/** A fresh game waiting for the start key. */
export function createGame(rng: Rng, cols = BOARD_COLS, rows = BOARD_ROWS): GameState {
  return {
    board: createBoard(cols, rows),
    players: [createPlayer(rng), createPlayer(rng)],
    score: 0,
    lines: 0,
    level: 1,
    status: 'ready',
    rng,
  };
}

export function otherPlayer(id: PlayerId): PlayerId {
  return id === 0 ? 1 : 0;
}

export function setPlayer(state: GameState, id: PlayerId, player: PlayerState): GameState {
  const players: [PlayerState, PlayerState] =
    id === 0 ? [player, state.players[1]] : [state.players[0], player];
  return { ...state, players };
}

export function updatePlayer(state: GameState, id: PlayerId, patch: Partial<PlayerState>): GameState {
  return setPlayer(state, id, { ...state.players[id], ...patch });
}

/** Sets the pieces of player `id` and of the other player in one go. */
export function setPieces(state: GameState, id: PlayerId, own: Piece | null, other: Piece | null): GameState {
  return updatePlayer(updatePlayer(state, id, { piece: own }), otherPlayer(id), { piece: other });
}

export function addScore(state: GameState, points: number): GameState {
  return points === 0 ? state : { ...state, score: state.score + points };
}
