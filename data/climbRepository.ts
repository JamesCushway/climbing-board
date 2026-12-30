import { getDb } from './db';
import { Climb, NewClimb } from '../domain/types';

interface ClimbRow {
  id: number;
  name: string;
  grade: string;
  setter: string | null;
  created_at: number;
  holds_json: string;
}

type HoldGroups = Pick<Climb, 'start' | 'hands' | 'feet' | 'finish'>;

function parseHolds(json: string): HoldGroups {
  const parsed = JSON.parse(json) as Partial<HoldGroups>;
  return {
    start: parsed.start ?? [],
    hands: parsed.hands ?? [],
    feet: parsed.feet ?? [],
    finish: parsed.finish ?? [],
  };
}

function serializeHolds(c: HoldGroups): string {
  // Pick the four arrays explicitly so no stray fields end up in the JSON.
  return JSON.stringify({
    start: c.start,
    hands: c.hands,
    feet: c.feet,
    finish: c.finish,
  });
}

function toClimb(row: ClimbRow): Climb {
  return {
    id: row.id,
    name: row.name,
    grade: row.grade,
    setter: row.setter,
    createdAt: row.created_at,
    ...parseHolds(row.holds_json),
  };
}

export async function saveClimb(input: NewClimb): Promise<number> {
  const db = await getDb();
  const res = await db.runAsync(
    'INSERT INTO climbs (name, grade, setter, created_at, holds_json) VALUES (?, ?, ?, ?, ?)',
    input.name,
    input.grade,
    input.setter,
    Date.now(),
    serializeHolds(input)
  );
  return res.lastInsertRowId;
}

export async function getClimbs(): Promise<Climb[]> {
  const db = await getDb();
  const rows = await db.getAllAsync<ClimbRow>(
    'SELECT * FROM climbs ORDER BY created_at DESC'
  );
  return rows.map(toClimb);
}

export async function deleteClimb(id: number): Promise<void> {
  const db = await getDb();
  await db.runAsync('DELETE FROM climbs WHERE id = ?', id);
}

export async function searchClimbs(query: string, limit = 20, grades: string[] = []): Promise<Climb[]> {
  const gradeParams = `(${grades.map(() => '?').join(', ')})`;
  const db = await getDb();
  const rows = await db.getAllAsync<ClimbRow>(
    `SELECT * FROM climbs WHERE name LIKE ? AND grade IN ${gradeParams} ORDER BY name LIMIT ?`,
    `%${query}%`,
    ...grades,
    limit
  );
  return rows.map(toClimb);
}

export async function getClimbsByGrade(grades: string[]): Promise<Climb[]> {
  const db = await getDb();
  const gradeString = grades.join(', ');
  const rows = await db.getAllAsync<ClimbRow>(
    'SELECT * FROM climbs WHERE grade IN ?',
    `(${gradeString})`,
  );
  return rows.map(toClimb);
}