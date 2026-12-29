import { useEffect, useState } from 'react';
import { FlatList, Text, View } from 'react-native';
import { getClimbs } from '../data/climbRepository';
import { Climb } from '../domain/types';

export default function Home() {
  const [climbs, setClimbs] = useState<Climb[]>([]);

  useEffect(() => {
    getClimbs().then(setClimbs);
  }, []);

  return (
    <FlatList
      data={climbs}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => (
        <View>
          <Text>{item.name} ({item.grade})</Text>
        </View>
      )}
    />
  );
}