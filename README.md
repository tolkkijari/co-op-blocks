# Co-op Blocks

A falling-block puzzle game for two players who work together at the same keyboard. You share one wide board and one score. Each of you controls your own falling piece, and the pieces can bump into and push each other.

## Controls

| Action | Left player | Right player |
|---|---|---|
| Move left | A | J |
| Move right | D | L |
| Rotate | W | I |
| Soft drop (move down faster) | S | K |
| Hard drop (drop all the way) | Q | U |
| Start / play again | Enter | Enter |

Hold a move or soft drop key to repeat it.

The controls are also shown on the start screen and the game over screen.

## How to play

Fill complete horizontal rows to clear them. Every cleared row counts for both players.

- **Your piece:** your piece has an outline in your colour, blue for the left player and orange for the right player. Your next piece is shown in the box on your side of the board.
- **Pushing:**
  - Moving sideways into the other player's piece pushes it along, if it has room.
  - A soft drop or hard drop onto the other piece pushes it down.
  - Rotating never pushes. The game tries to nudge your piece into a free spot instead.
- **Resting and locking:**
  - Gravity alone never pushes, so a piece falling onto the other piece just rests on top of it.
  - A piece only locks into place when it lands on the floor or on locked blocks, never when it rests on the other player's piece.
  - After landing you have a moment to slide or rotate it before it locks. A hard drop onto the floor or locked blocks locks the piece at once.
- **Spawning:** if the other piece is in the way where your next piece would appear, your piece waits until the spot is free.
- **Levels:** every 10 cleared rows raises the level, and pieces fall faster.
- **Scoring:** clearing 1, 2, 3 or 4 rows at once scores 100, 300, 500 or 800 points, multiplied by the level. Soft and hard drops give a few bonus points.
- **Game over:** the game ends for both players when a new piece has no room to appear.

Work together: plan who fills which part of the board, and keep out of each other's way, or push each other into the right place.

## Running the game

You need [Node.js](https://nodejs.org/) (LTS).

```
npm install
npm run build
```

Then open `index.html` in a web browser. No server is needed.

## Development

| Command | What it does |
|---|---|
| `npm run build` | Bundles the game into `dist/blocks.js` |
| `npm run dev` | Rebuilds automatically when files change |
| `npm test` | Runs the unit tests |
| `npm run typecheck` | Checks the TypeScript types |
| `npm run lint` | Lints the code (including the function length limit) |
| `npm run check` | All of the above |

The board size, speeds, timings and colours are in `src/config.ts`. The design is described in `docs/PLAN.md` (in Finnish).

Source layout:

- `src/core/`: pure game rules (shapes, board, collisions, pushing, rotation, scoring)
- `src/game/`: game state and how it changes each frame
- `src/input/`: keyboard handling
- `src/render/`: drawing on the canvas
- `tests/`: unit tests, mirroring `src/`
