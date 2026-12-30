import { useState } from 'react';
import { Modal, FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Climb } from '../domain/types';
import { useClimbSearch } from '../hooks/useClimbSearch';
import { useDebounce } from '../hooks/useDebounce';
import { colors } from '../styles/theme';
import { Ionicons } from '@expo/vector-icons';
import { Slider } from '@miblanchard/react-native-slider';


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
        <Text style={styles.meta}>Setter: {climb.setter}</Text>
      </View>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{climb.grade}</Text>
      </View>
    </Pressable>
  );
}

export default function Home() {
  const [range, setRange] = useState<number[]>([0, 9]);
  const grades = Array.from({ length: range[1] - range[0] + 1 }, (_, i) => `V${range[0] + i}`);
  console.log(grades)
  const [text, setText] = useState('');
  const query = useDebounce(text, 250);
  const { climbs, loading } = useClimbSearch(query, grades);
  const [filtersOpen, setFiltersOpen] = useState(false);
  
  

  return (
    <View style={styles.container}>
      <Modal
        visible={filtersOpen}
        animationType="slide"
        transparent
        statusBarTranslucent
        onRequestClose={() => setFiltersOpen(false)}
      >
        <View style={styles.backdrop}>
          <Pressable
            style={StyleSheet.absoluteFill}
            onPress={() => setFiltersOpen(false)}
          />
          <View style={styles.sheet}>
            <View style={styles.sheetHeader}>
              <Text style={styles.sheetTitle}>Filters</Text>
              <Pressable onPress={() => setFiltersOpen(false)} hitSlop={12}>
                <Text style={styles.close}>✕</Text>
              </Pressable>
            </View>
            <View style={styles.slider}>
              <Slider
                value={range}
                minimumValue={0}
                maximumValue={9}
                step={1}
                onValueChange={(v) => setRange(v as number[])}
                renderAboveThumbComponent={(_index: number, value: number) => (
                  <Text style={styles.thumbLabel}>V{value}</Text>
                )}
              />
            </View>
            
          </View>
        </View>
      </Modal>
      <View style={styles.searchBar}>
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
        <Pressable style={styles.filterButton} onPress={() => setFiltersOpen(true)} hitSlop={12}>
              <Ionicons name="menu" size={24} color={colors.text} />
            </Pressable>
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
  searchBar: {
    flexDirection: 'row',
    margin: 16,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    flex:1,
  },
  filterButton: {
    alignItems: 'center',
    paddingHorizontal: 14,
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    marginLeft: 8,
    justifyContent: 'center',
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
backdrop: {
  flex: 1,
  justifyContent: 'flex-end',
  backgroundColor: 'rgba(0, 0, 0, 0.5)',
},
sheet: {
  backgroundColor: colors.surface,
  borderTopLeftRadius: 20,
  borderTopRightRadius: 20,
  padding: 20,
  minHeight: 300,
},
sheetHeader: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: 16,
},
sheetTitle: { fontSize: 20, fontWeight: '700', color: colors.text },
close: { fontSize: 18, color: colors.textMuted },
thumbLabel: {
  marginLeft: -4,
  marginBottom: 4,
  textAlign: 'center',
  fontSize: 12,
  fontWeight: '700',
  color: colors.text,
},
mark: {
  width: 2,
  height: 10,
  borderRadius: 1,
  backgroundColor: colors.textMuted,
},
slider: {
  marginTop: 20,
}
});