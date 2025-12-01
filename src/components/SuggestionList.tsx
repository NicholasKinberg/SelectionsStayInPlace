import React from 'react';
import {
  FlatList,
  GestureResponderHandlers,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

import { Suggestion } from '../data/mockSuggestions';

type Props = {
  suggestions: Suggestion[];
  isFrozen: boolean;
  handlers: GestureResponderHandlers;
  onSelect: (suggestion: Suggestion) => void;
};

const SuggestionList: React.FC<Props> = ({
  suggestions,
  isFrozen,
  handlers,
  onSelect
}) => {
  return (
    <View style={styles.container} {...handlers}>
      {isFrozen ? (
        <View style={styles.freezeBanner}>
          <Text style={styles.freezeText}>Holding list steady</Text>
        </View>
      ) : null}
      <FlatList
        data={suggestions}
        keyExtractor={(item) => item.id}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.item}
            activeOpacity={0.7}
            onPress={() => onSelect(item)}
          >
            <Text style={styles.itemLabel}>{item.label}</Text>
            <Text style={styles.itemMeta}>{item.source}</Text>
          </TouchableOpacity>
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 8,
    paddingHorizontal: 16
  },
  freezeBanner: {
    backgroundColor: '#ffefd5',
    borderColor: '#ffc04d',
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
    marginBottom: 8,
    paddingHorizontal: 12,
    paddingVertical: 8
  },
  freezeText: {
    color: '#a66300',
    fontSize: 13,
    fontWeight: '600'
  },
  listContent: {
    paddingBottom: 32
  },
  item: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 14,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1
  },
  itemLabel: {
    color: '#111',
    fontSize: 16,
    fontWeight: '500'
  },
  itemMeta: {
    color: '#666',
    fontSize: 13,
    marginTop: 4,
    textTransform: 'uppercase'
  },
  separator: {
    height: 12
  }
});

export default SuggestionList;

