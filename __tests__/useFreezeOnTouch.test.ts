import { act, renderHook } from '@testing-library/react-hooks';
import { GestureResponderEvent } from 'react-native';

import { Suggestion } from '../src/data/mockSuggestions';
import { useFreezeOnTouch } from '../src/hooks/useFreezeOnTouch';

jest.useFakeTimers();

const baseSuggestions: Suggestion[] = [
  { id: '1', label: 'Alpha', source: 'live' },
  { id: '2', label: 'Beta', source: 'history' }
];

const nextSuggestions: Suggestion[] = [
  { id: '3', label: 'Gamma', source: 'live' },
  { id: '4', label: 'Delta', source: 'history' }
];

const mockEvent = {} as GestureResponderEvent;

describe('useFreezeOnTouch', () => {
  it('freezes list on touch start and keeps frozen data during updates', () => {
    const { result, rerender } = renderHook(
      ({ data }) => useFreezeOnTouch(data, { autoReleaseMs: 5000 }),
      { initialProps: { data: baseSuggestions } }
    );

    act(() => {
      result.current.handlers.onTouchStart?.(mockEvent);
    });

    expect(result.current.isFrozen).toBe(true);
    expect(result.current.displayedSuggestions).toEqual(baseSuggestions);

    rerender({ data: nextSuggestions });
    expect(result.current.displayedSuggestions).toEqual(baseSuggestions);
  });

  it('auto releases after timeout', () => {
    const { result } = renderHook(() =>
      useFreezeOnTouch(baseSuggestions, { autoReleaseMs: 500 })
    );

    act(() => {
      result.current.handlers.onTouchStart?.(mockEvent);
    });

    expect(result.current.isFrozen).toBe(true);

    act(() => {
      jest.advanceTimersByTime(600);
    });

    expect(result.current.isFrozen).toBe(false);
  });

  it('manual unfreeze overrides timer', () => {
    const { result } = renderHook(() =>
      useFreezeOnTouch(baseSuggestions, { autoReleaseMs: 5000 })
    );

    act(() => {
      result.current.handlers.onTouchStart?.(mockEvent);
    });

    act(() => {
      result.current.unfreeze();
    });

    expect(result.current.isFrozen).toBe(false);
  });
});

