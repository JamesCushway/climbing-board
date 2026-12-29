import { useEffect, useState } from 'react';
import { searchClimbs } from '../data/climbRepository';
import { Climb } from '../domain/types';

export function useClimbSearch(query: string) {
  const [climbs, setClimbs] = useState<Climb[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    searchClimbs(query.trim())
      .then((results) => {
        if (!cancelled) {
          setClimbs(results);
          setLoading(false);
        }
      })
      .catch((e) => {
        console.error('Climb search failed', e);
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [query]);

  return { climbs, loading };
}