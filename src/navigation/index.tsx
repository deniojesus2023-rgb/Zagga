import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../theme';
import { useAuth } from '../hooks/useAuth';

import SplashScreen from '../screens/SplashScreen';
import OnboardingScreen from '../screens/OnboardingScreen';
import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import PalpitesScreen from '../screens/PalpitesScreen';
import MeusBolõesScreen from '../screens/MeusBolõesScreen';
import RankingScreen from '../screens/RankingScreen';
import MinhaContaScreen from '../screens/MinhaContaScreen';
import OfertasScreen from '../screens/OfertasScreen';

export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Login: undefined;
  Main: undefined;
  Palpites: { bolaoId: string; bolaoName: string };
};

export type TabParamList = {
  Home: undefined;
  MeusBoloes: undefined;
  Ranking: undefined;
  Ofertas: undefined;
  MinhaConta: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

const TAB_ICONS: Record<string, string> = {
  Home: '⚽',
  MeusBoloes: '🏆',
  Ranking: '📊',
  Ofertas: '💰',
  MinhaConta: '👤',
};

function TabIcon({ name, focused }: { name: string; focused: boolean }) {
  return (
    <View style={styles.tabIcon}>
      <Text style={styles.tabIconText}>{TAB_ICONS[name]}</Text>
      {focused && <View style={styles.tabDot} />}
    </View>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: Colors.neonGreen,
        tabBarInactiveTintColor: Colors.textDark,
        tabBarLabelStyle: styles.tabLabel,
        tabBarIcon: ({ focused }) => <TabIcon name={route.name} focused={focused} />,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarLabel: 'Home' }} />
      <Tab.Screen name="MeusBoloes" component={MeusBolõesScreen} options={{ tabBarLabel: 'Bolões' }} />
      <Tab.Screen name="Ranking" component={RankingScreen} options={{ tabBarLabel: 'Ranking' }} />
      <Tab.Screen name="Ofertas" component={OfertasScreen} options={{ tabBarLabel: 'Ofertas' }} />
      <Tab.Screen name="MinhaConta" component={MinhaContaScreen} options={{ tabBarLabel: 'Conta' }} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const { session } = useAuth();

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {session ? (
          <>
            <Stack.Screen name="Main" component={MainTabs} />
            <Stack.Screen name="Palpites" component={PalpitesScreen} />
          </>
        ) : (
          <>
            <Stack.Screen name="Splash" component={SplashScreen} />
            <Stack.Screen name="Onboarding" component={OnboardingScreen} />
            <Stack.Screen name="Login" component={LoginScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: Colors.bgDark,
    borderTopColor: Colors.borderGray,
    borderTopWidth: 1,
    height: 70,
    paddingBottom: 10,
    paddingTop: 8,
  },
  tabLabel: { fontSize: 11, fontWeight: '600' },
  tabIcon: { alignItems: 'center' },
  tabIconText: { fontSize: 20 },
  tabDot: {
    width: 4, height: 4, borderRadius: 2,
    backgroundColor: Colors.neonGreen, marginTop: 2,
  },
});
