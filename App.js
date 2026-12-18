import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

// Evaluates src/entry.js, which imports (but never uses) three modules.
import './src/entry';

export default function App() {
  const evaluated = globalThis.__evaluated ?? [];
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Evaluated without being used:</Text>
      <Text testID="evaluated">{evaluated.length ? evaluated.join('\n') : '(none)'}</Text>
      <Text style={styles.hint}>Expected "(none)": useAll() is never called.</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', gap: 12, padding: 24 },
  title: { fontWeight: 'bold' },
  hint: { color: '#666', textAlign: 'center' },
});
