export type Suggestion = {
  id: string;
  label: string;
  source: string;
};

const BASE_SUGGESTIONS: Suggestion[] = [
  { id: '1', label: 'Seattle coffee shops', source: 'trending' },
  { id: '2', label: 'Seattle hiking trails', source: 'history' },
  { id: '3', label: 'Seahawks schedule', source: 'live' },
  { id: '4', label: 'Seattle weather radar', source: 'live' },
  { id: '5', label: 'Seattle restaurants open late', source: 'trending' },
  { id: '6', label: 'Seattle traffic cameras', source: 'live' },
  { id: '7', label: 'Seattle bookstores', source: 'history' },
  { id: '8', label: 'Seattle art exhibits', source: 'trending' },
  { id: '9', label: 'Seattle ferry times', source: 'live' },
  { id: '10', label: 'Seattle day trips', source: 'history' }
];

const randomSuffixes = ['now', 'best', 'near me', '2025', 'open'];

export const mockSuggestionSource = (query: string, tick: number): Suggestion[] => {
  const normalized = query.trim().toLowerCase();
  const base = normalized.length
    ? BASE_SUGGESTIONS.filter((item) =>
        item.label.toLowerCase().includes(normalized)
      )
    : BASE_SUGGESTIONS;

  return base.slice(0, 5).map((item, index) => {
    const suffix = randomSuffixes[(tick + index) % randomSuffixes.length];
    return {
      ...item,
      id: `${item.id}-${tick}`,
      label: `${item.label} ${suffix}`
    };
  });
};

