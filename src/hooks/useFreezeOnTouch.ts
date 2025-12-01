import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { GestureResponderEvent, GestureResponderHandlers } from 'react-native';

import { Suggestion } from '../data/mockSuggestions';

type UseFreezeOptions = {
  autoReleaseMs?: number;
};

const DEFAULT_RELEASE_MS = 1800;

export const useFreezeOnTouch = (
  liveSuggestions: Suggestion[],
  options: UseFreezeOptions = {}
): {
  displayedSuggestions: Suggestion[];
  isFrozen: boolean;
  handlers: GestureResponderHandlers;
  unfreeze: () => void;
} => {
  const autoReleaseMs = options.autoReleaseMs ?? DEFAULT_RELEASE_MS;
  const [isFrozen, setIsFrozen] = useState(false);
  const [frozenSuggestions, setFrozenSuggestions] = useState<Suggestion[] | null>(
    null
  );
  const releaseTimeout = useRef<NodeJS.Timeout | null>(null);

  const clearReleaseTimeout = useCallback(() => {
    if (releaseTimeout.current) {
      clearTimeout(releaseTimeout.current);
      releaseTimeout.current = null;
    }
  }, []);

  const scheduleRelease = useCallback(() => {
    clearReleaseTimeout();
    releaseTimeout.current = setTimeout(() => {
      setIsFrozen(false);
      setFrozenSuggestions(null);
    }, autoReleaseMs);
  }, [autoReleaseMs, clearReleaseTimeout]);

  useEffect(() => {
    return () => {
      clearReleaseTimeout();
    };
  }, [clearReleaseTimeout]);

  const freezeSuggestions = useCallback(() => {
    setFrozenSuggestions(liveSuggestions);
    setIsFrozen(true);
    scheduleRelease();
  }, [liveSuggestions, scheduleRelease]);

  const unfreeze = useCallback(() => {
    setIsFrozen(false);
    setFrozenSuggestions(null);
    clearReleaseTimeout();
  }, [clearReleaseTimeout]);

  const handleTouchStart = useCallback(
    (event: GestureResponderEvent) => {
      if (!isFrozen) {
        freezeSuggestions();
      } else {
        scheduleRelease();
      }
      return event;
    },
    [freezeSuggestions, isFrozen, scheduleRelease]
  );

  const handleTouchEnd = useCallback(
    (event: GestureResponderEvent) => {
      scheduleRelease();
      return event;
    },
    [scheduleRelease]
  );

  const handlers = useMemo<GestureResponderHandlers>(
    () => ({
      onTouchStart: handleTouchStart,
      onTouchEnd: handleTouchEnd,
      onResponderGrant: handleTouchStart,
      onResponderRelease: handleTouchEnd
    }),
    [handleTouchEnd, handleTouchStart]
  );

  const displayedSuggestions = isFrozen && frozenSuggestions
    ? frozenSuggestions
    : liveSuggestions;

  return {
    displayedSuggestions,
    isFrozen,
    handlers,
    unfreeze
  };
};

export type UseFreezeOnTouchReturn = ReturnType<typeof useFreezeOnTouch>;

