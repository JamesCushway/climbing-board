export interface ClimbHold {
  x: number; // column, 0 = left
  y: number; // row, 0 = bottom
}

export interface Climb {
  id: number;
  name: string;
  grade: string;
  setter: string | null;
  createdAt: number; // ms since epoch
  start: ClimbHold[];
  hands: ClimbHold[];
  feet: ClimbHold[];
  finish: ClimbHold[];
}

// A climb before it has been saved: no id or createdAt yet.
export type NewClimb = Omit<Climb, 'id' | 'createdAt'>;