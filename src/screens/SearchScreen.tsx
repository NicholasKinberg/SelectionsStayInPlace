import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import SearchBar from '../components/SearchBar';
import SuggestionList from '../components/SuggestionList';
import { Suggestion } from '../data/mockSuggestions';
import { useFreezeOnTouch } from '../hooks/useFreezeOnTouch';
import { useSuggestions } from '../hooks/useSuggestions';

const SearchScreen: React.FC = () => {
  const { query, setQuery, suggestions } = useSuggestions();
  const { displayedSuggestions, handlers, isFrozen, unfreeze } =
    useFreezeOnTouch(suggestions);
  const [selection, setSelection] = useState<Suggestion | null>(null);

  const handleSelect = (item: Suggestion) => {
    setSelection(item);
    unfreeze();
  };

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Selections stay put.</Text>
      <Text style={styles.subtitle}>
        Search normally, but the results freeze the moment your finger touches
        the list.
      </Text>
      <SearchBar value={query} onChangeText={setQuery} />
      {selection ? (
        <View style={styles.selectionPill}>
          <Text style={styles.selectionLabel}>Selected:</Text>
          <Text numberOfLines={1} style={styles.selectionValue}>
            {selection.label}
          </Text>
        </View>
      ) : null}
      <SuggestionList
        suggestions={displayedSuggestions}
        handlers={handlers}
        isFrozen={isFrozen}
        onSelect={handleSelect}
      />
      {isFrozen ? (
        <Pressable style={styles.unfreezeButton} onPress={unfreeze}>
          <Text style={styles.unfreezeText}>Release list</Text>
        </Pressable>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f2f4f7',
    paddingTop: 24
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    paddingHorizontal: 16
  },
  subtitle: {
    fontSize: 14,
    color: '#555',
    paddingHorizontal: 16,
    marginTop: 6
  },
  selectionPill: {
    backgroundColor: '#e1f5fe',
    borderColor: '#81d4fa',
    borderRadius: 999,
    borderWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    marginHorizontal: 16,
    marginTop: 12,
    paddingHorizontal: 16,
    paddingVertical: 8
  },
  selectionLabel: {
    color: '#0277bd',
    fontWeight: '600',
    marginRight: 8
  },
  selectionValue: {
    color: '#01579b',
    flex: 1
  },
  unfreezeButton: {
    backgroundColor: '#111',
    borderRadius: 24,
    margin: 16,
    paddingVertical: 12
  },
  unfreezeText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center'
  }
});

export default SearchScreen;

