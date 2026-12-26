import { NewClimb } from '../domain/types';
import { getClimbs, saveClimb } from './climbRepository';

// Grid is 10 wide (x 0-9) by 16 tall (y 0-15), y = 0 at the bottom.
// Placeholder routes: untested, and the grades are made up.
const SEED_CLIMBS: NewClimb[] = [
  // ---- V4 ----
  {
    name: 'Crimp Lord', grade: 'V4',
    setter: 'abc',
    start: [[1, 1], [2, 2]],
    hands: [[2, 4], [3, 6], [2, 8], [4, 9], [3, 11], [4, 13]],
    feet: [[0, 0], [1, 3], [3, 3]],
    finish: [[3, 15]],
  },
  {
    name: 'Dyno Dreams', grade: 'V4',
    setter: 'abc',
    start: [[6, 1], [7, 1]],
    hands: [[6, 3], [7, 5], [5, 8], [7, 11], [6, 13]],
    feet: [[5, 0], [8, 2], [6, 4]],
    finish: [[7, 15]],
  },
  {
    name: 'Slab Attack', grade: 'V4',
    setter: 'abc',
    start: [[4, 1], [5, 1]],
    hands: [[3, 3], [5, 4], [4, 6], [6, 7], [5, 9], [7, 10], [6, 12]],
    feet: [[3, 0], [6, 0], [4, 2], [5, 3], [5, 6], [4, 8]],
    finish: [[6, 14]],
  },

  // ---- V5 ----
  {
    name: 'Centre Line', grade: 'V5',
    setter: 'abc',
    start: [[4, 1], [5, 1]],
    hands: [[4, 4], [5, 7], [4, 10], [5, 13]],
    feet: [[4, 0], [5, 3], [4, 6]],
    finish: [[4, 15], [5, 15]],
  },
  {
    name: 'Left Wall Lurch', grade: 'V5',
    setter: 'abc',
    start: [[0, 1], [1, 2]],
    hands: [[0, 4], [1, 6], [0, 8], [2, 10], [1, 12]],
    feet: [[0, 0], [1, 3], [2, 5]],
    finish: [[2, 14]],
  },
  {
    name: 'Pinch Panic', grade: 'V5',
    setter: 'abc',
    start: [[7, 2], [8, 2]],
    hands: [[8, 5], [6, 7], [8, 9], [6, 11], [7, 13]],
    feet: [[7, 0], [9, 3], [7, 4]],
    finish: [[8, 15]],
  },

  // ---- V6 ----
  {
    name: 'Cross Over', grade: 'V6',
    setter: 'abc',
    start: [[2, 1], [3, 2]],
    hands: [[3, 4], [6, 6], [4, 8], [7, 10], [5, 12]],
    feet: [[2, 0], [4, 3], [5, 5]],
    finish: [[6, 14]],
  },
  {
    name: 'Sloper Season', grade: 'V6',
    setter: 'abc',
    start: [[5, 1], [6, 1]],
    hands: [[5, 4], [3, 6], [5, 9], [7, 11], [5, 13]],
    feet: [[4, 0], [6, 3], [4, 5]],
    finish: [[5, 15]],
  },
  {
    name: 'Wide Open', grade: 'V6',
    setter: 'abc',
    start: [[0, 2], [9, 2]],
    hands: [[1, 5], [8, 7], [2, 10], [7, 12]],
    feet: [[0, 0], [9, 4], [3, 6]],
    finish: [[5, 14]],
  },

  // ---- V7 ----
  {
    name: 'Compression', grade: 'V7',
    setter: 'abc',
    start: [[4, 2], [5, 2]],
    hands: [[3, 5], [6, 6], [4, 8], [5, 11], [4, 13]],
    feet: [[4, 0], [5, 1], [6, 4]],
    finish: [[5, 15]],
  },
  {
    name: 'Reach Around', grade: 'V7',
    setter: 'abc',
    start: [[1, 1], [2, 1]],
    hands: [[2, 4], [5, 6], [2, 9], [6, 11], [3, 13]],
    feet: [[1, 0], [3, 3]],
    finish: [[4, 15]],
  },
  {
    name: 'Heel Hook Heaven', grade: 'V7',
    setter: 'abc',
    start: [[7, 1], [8, 2]],
    hands: [[7, 4], [4, 6], [7, 8], [3, 10], [6, 12]],
    feet: [[8, 0], [6, 3], [5, 5]],
    finish: [[5, 15]],
  },

  // ---- V8 ----
  {
    name: 'Two Finger Pocket', grade: 'V8',
    setter: 'abc',
    start: [[3, 2], [4, 2]],
    hands: [[3, 5], [5, 7], [3, 10], [5, 13]],
    feet: [[3, 0], [4, 4]],
    finish: [[4, 15]],
  },
  {
    name: 'Big Move Bonanza', grade: 'V8',
    setter: 'abc',
    start: [[2, 1], [7, 1]],
    hands: [[2, 5], [7, 8], [3, 11], [6, 13]],
    feet: [[1, 0], [8, 0], [3, 3]],
    finish: [[5, 15]],
  },
  {
    name: 'Campus Corner', grade: 'V8',
    setter: 'abc',
    start: [[0, 3], [1, 3]],
    hands: [[1, 6], [0, 9], [2, 12]],
    feet: [[0, 1]],
    finish: [[2, 15]],
  },

  // ---- V9 ----
  {
    name: 'The Gauntlet', grade: 'V9',
    setter: 'abc',
    start: [[0, 1], [9, 1]],
    hands: [[1, 4], [8, 6], [2, 9], [7, 11], [4, 13]],
    feet: [[0, 0], [9, 3], [3, 5]],
    finish: [[5, 15]],
  },
  {
    name: 'No Feet Friday', grade: 'V9',
    setter: 'abc',
    start: [[4, 3], [5, 3]],
    hands: [[3, 6], [6, 8], [4, 11], [5, 13]],
    feet: [],
    finish: [[4, 15]],
  },
  {
    name: 'Final Boss', grade: 'V9',
    setter: 'abc',
    start: [[1, 2], [8, 2]],
    hands: [[2, 6], [7, 8], [1, 10], [8, 12]],
    feet: [[4, 0]],
    finish: [[4, 15], [5, 15]],
  },
];

export async function seedClimbsIfEmpty(): Promise<void> {
  const existing = await getClimbs();
  if (existing.length > 0) return;

  for (const c of SEED_CLIMBS) {
    await saveClimb({
      name: c.name,
      grade: c.grade,
      setter: null,
      start: c.start,
      hands: c.hands,
      feet: c.feet,
      finish: c.finish,
    });
  }
}