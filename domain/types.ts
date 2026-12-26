export type HoldPosition = [x: number, y: number];

export interface Climb {
  id: number;
  name: string;
  grade: string;
  setter: string | null;
  createdAt: number; // ms since epoch
  start: HoldPosition[];
  hands: HoldPosition[];
  feet: HoldPosition[];
  finish: HoldPosition[];
}

// A climb before it has been saved: no id or createdAt yet.
export type NewClimb = Omit<Climb, 'id' | 'createdAt'>;