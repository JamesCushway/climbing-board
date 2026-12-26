export type Position = [x: number, y: number];

export interface Climb {
  id: number;
  name: string;
  grade: string;
  setter: string | null;
  createdAt: number; // ms since epoch
  start: Position[];
  hands: Position[];
  feet: Position[];
  finish: Position[];
}

// A climb before it has been saved: no id or createdAt yet.
export type NewClimb = Omit<Climb, 'id' | 'createdAt'>;