import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Climb } from '../domain/types';
import { useClimbSearch } from '../hooks/useClimbSearch';
import { useDebounce } from '../hooks/useDebounce';
import { colors } from '../styles/theme';

function holdCount(climb: Climb): number {
  return climb.start.length + climb.hands.length + climb.feet.length + climb.finish.length;
}

function ClimbRow({ climb }: { climb: Climb }) {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={() => {
        // TODO: navigate to the climb detail screen
      }}
    >
      <View style={styles.cardText}>
        <Text style={styles.name}>{climb.name}</Text>
        <Text style={styles.meta}>{holdCount(climb)} holds</Text>
      </View>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{climb.grade}</Text>
      </View>
    </Pressable>
  );
}

export default function Home() {
  const [text, setText] = useState('');
  const query = useDebounce(text, 250);
  const { climbs, loading } = useClimbSearch(query);

  return (
    <View style={styles.container}>
      <View style={styles.searchBox}>
        <TextInput
          style={styles.searchInput}
          value={text}
          onChangeText={setText}
          placeholder="Search climbs"
          placeholderTextColor={colors.textMuted}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="search"
        />
        {text.length > 0 && (
          <Pressable onPress={() => setText('')} hitSlop={12}>
            <Text style={styles.clear}>✕</Text>
          </Pressable>
        )}
      </View>

      <FlatList
        data={climbs}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <ClimbRow climb={item} />}
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        ListEmptyComponent={
          loading ? undefined : <Text style={styles.empty}>No climbs match “{query}”</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 16,
    paddingHorizontal: 14,
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchInput: { flex: 1, paddingVertical: 12, fontSize: 16, color: colors.text },
  clear: { color: colors.textMuted, fontSize: 16, paddingLeft: 8 },
  list: { paddingHorizontal: 16, paddingBottom: 24 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardPressed: { opacity: 0.7 },
  cardText: { flex: 1, marginRight: 12 },
  name: { fontSize: 17, fontWeight: '600', color: colors.text },
  meta: { fontSize: 13, color: colors.textMuted, marginTop: 2 },
  badge: {
  paddingHorizontal: 12,
  paddingVertical: 6,
  borderRadius: 999,
  backgroundColor: colors.surfaceRaised,
},
badgeText: { fontSize: 14, fontWeight: '700', color: colors.text },
  empty: { textAlign: 'center', color: colors.textMuted, marginTop: 40 },
});