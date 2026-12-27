import { getDb } from './db';
import { seedClimbsIfEmpty } from './seed';

let initPromise: Promise<void> | null = null;

export function initDatabase(): Promise<void> {
  if (!initPromise) {
    initPromise = (async () => {
      await getDb();               // opens the file, runs migrations
      await seedClimbsIfEmpty();   // fills it if empty
    })();
  }
  return initPromise;
}