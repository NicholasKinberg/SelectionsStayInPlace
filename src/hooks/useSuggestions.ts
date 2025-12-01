import { useCallback, useEffect, useRef, useState } from 'react';

import { Suggestion, mockSuggestionSource } from '../data/mockSuggestions';

type UseSuggestionsOptions = {
  updateInterval?: number;
};

const DEFAULT_INTERVAL = 1500;

export const useSuggestions = (
  options: UseSuggestionsOptions = {}
): {
  query: string;
  setQuery: (value: string) => void;
  suggestions: Suggestion[];
  refreshNow: () => void;
} => {
  const intervalDuration = options.updateInterval ?? DEFAULT_INTERVAL;
  const [query, setQuery] = useState('');
  const [tick, setTick] = useState(0);
  const [suggestions, setSuggestions] = useState<Suggestion[]>(() =>
    mockSuggestionSource('', 0)
  );
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setSuggestions(mockSuggestionSource(query, tick));
  }, [query, tick]);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setTick((prev) => prev + 1);
    }, intervalDuration);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [intervalDuration]);

  const refreshNow = useCallback(() => {
    setTick((prev) => prev + 1);
  }, []);

  return { query, setQuery, suggestions, refreshNow };
};

export type UseSuggestionsReturn = ReturnType<typeof useSuggestions>;

