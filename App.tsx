import 'react-native-url-polyfill/auto';
import { StatusBar } from 'expo-status-bar';
import { View, ActivityIndicator } from 'react-native';
import { useAuth } from './src/hooks/useAuth';
import AppNavigator from './src/navigation';
import { Colors } from './src/theme';

function AppContent() {
  const { loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, backgroundColor: Colors.bgBlack, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator color={Colors.neonGreen} size="large" />
      </View>
    );
  }

  return <AppNavigator />;
}

export default function App() {
  return (
    <>
      <StatusBar style="light" />
      <AppContent />
    </>
  );
}
