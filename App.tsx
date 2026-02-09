import React, { useEffect, useState, useContext } from 'react';
import { ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AppProvider, AppContext } from '@/context/AppContext';
import { HomeScreen } from '@/screens/HomeScreen';
import { HistoryScreen } from '@/screens/HistoryScreen';
import { StatsScreen } from '@/screens/StatsScreen';
import { SettingsScreen } from '@/screens/SettingsScreen';
import { EntryScreen } from '@/screens/EntryScreen';
import { OnboardingScreen } from '@/screens/OnboardingScreen';
import { STORAGE_KEYS } from '@/constants/storageKeys';
import { authenticate } from '@/services/biometricService';
import { WeightEntry } from '@/types/entry';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const Tabs = () => (
  <Tab.Navigator screenOptions={{ headerShown: false }}>
    <Tab.Screen name="Home" component={HomeScreenWrapper} />
    <Tab.Screen name="History" component={HistoryScreenWrapper} />
    <Tab.Screen name="Stats" component={StatsScreen} />
    <Tab.Screen name="Settings" component={SettingsScreen} />
  </Tab.Navigator>
);

const HomeScreenWrapper = ({ navigation }: any) => (
  <HomeScreen onAddEntry={() => navigation.navigate('Entry')} />
);

const HistoryScreenWrapper = ({ navigation }: any) => (
  <HistoryScreen onEdit={(entry) => navigation.navigate('Entry', { entry })} />
);

const EntryScreenWrapper = ({ navigation, route }: any) => {
  const entry = route.params?.entry as WeightEntry | undefined;
  return <EntryScreen entry={entry} onDone={() => navigation.goBack()} />;
};

const RootNavigator = () => {
  const { settings } = useContext(AppContext);
  const [loading, setLoading] = useState(true);
  const [onboarded, setOnboarded] = useState(false);

  useEffect(() => {
    const check = async () => {
      const value = await AsyncStorage.getItem(STORAGE_KEYS.onboarding);
      setOnboarded(Boolean(value));
      setLoading(false);
    };
    void check();
  }, []);

  useEffect(() => {
    const unlock = async () => {
      if (settings.biometricLockEnabled) {
        const success = await authenticate();
        if (!success) {
          setOnboarded(false);
        }
      }
    };
    void unlock();
  }, [settings.biometricLockEnabled]);

  if (loading) {
    return <ActivityIndicator />;
  }

  if (!onboarded) {
    return <OnboardingScreen onComplete={() => setOnboarded(true)} />;
  }

  return (
    <Stack.Navigator>
      <Stack.Screen name="Main" component={Tabs} options={{ headerShown: false }} />
      <Stack.Screen name="Entry" component={EntryScreenWrapper} options={{ presentation: 'modal' }} />
    </Stack.Navigator>
  );
};

export default function App() {
  return (
    <AppProvider>
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </AppProvider>
  );
}
