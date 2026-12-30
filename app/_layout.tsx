import { useEffect, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { Stack } from 'expo-router';
import { initDatabase } from '../data/init';
import { colors } from '../styles/theme';

export default function RootLayout() {
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    initDatabase()
      .then(() => setReady(true))
      .catch((e) => setError(e));
  }, []);

  if (error) return <Text>Database failed to load: {error.message}</Text>;
  if (!ready) return <ActivityIndicator />;

  return <Stack
  screenOptions={{
    headerStyle: { backgroundColor: colors.background },
    headerTintColor: colors.text,
    headerShadowVisible: false,
    contentStyle: { backgroundColor: colors.background },
  }}
>
  <Stack.Screen name="index" options={{ title: 'Climbs' }} />
</Stack>;
}