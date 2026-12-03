/**
 * NurseVerse V3 — App navigator.
 *
 * NavigationContainer + bottom tabs (dark theme) with a nested native
 * stack for detail screens. Header: #04101F background, white title,
 * #00E5FF tint.
 *
 * Screens are imported from src/screens/ where they exist. Anything not
 * yet wired falls back to the tiny inline `PlaceholderScreen` below so
 * the navigator never crashes on a missing screen. Do NOT import from
 * src/data here — screens import their own data.
 */

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { enableScreens } from 'react-native-screens';
import type { RootStackParamList, TabParamList } from './types';
import HomeScreen from '../screens/HomeScreen';
import LessonsScreen from '../screens/LessonsScreen';
import QuizzesScreen from '../screens/QuizzesScreen';
import FlashcardsScreen from '../screens/FlashcardsScreen';
import ToolsScreen from '../screens/ToolsScreen';
import LessonDetailScreen from '../screens/LessonDetailScreen';
import QuizRunnerScreen from '../screens/QuizRunnerScreen';
import FlashcardDeckScreen from '../screens/FlashcardDeckScreen';
import CalculatorScreen from '../screens/CalculatorScreen';
import DKACarePlanScreen from '../screens/DKACarePlanScreen';
import DiseasesScreen from '../screens/DiseasesScreen';
import DiseaseDetailScreen from '../screens/DiseaseDetailScreen';
import MoreScreen from '../screens/MoreScreen';
import StoreScreen from '../screens/StoreScreen';
import ForumScreen from '../screens/ForumScreen';
import SpecialtiesScreen from '../screens/SpecialtiesScreen';
import SpecialtyDetailScreen from '../screens/SpecialtyDetailScreen';

// react-native-screens safe defaults (native-stack enables screens
// itself, but calling this explicitly is harmless on all platforms).
enableScreens();

const COLORS = {
  background: '#04101F',
  surface: '#0A1E33',
  text: '#FFFFFF',
  accent: '#00E5FF',
  inactive: '#7FA8C9',
  muted: '#9DB8CF',
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

/* ------------------------------------------------------------------ */
/* Placeholder — shown for routes whose real screen does not exist     */
/* yet. Remove as screen files land.                                   */
/* ------------------------------------------------------------------ */

function makePlaceholder(title: string): React.ComponentType {
  return function PlaceholderScreen() {
    return (
      <View style={styles.placeholder}>
        <Text style={styles.placeholderTitle}>{title}</Text>
        <Text style={styles.placeholderText}>This screen is coming soon.</Text>
      </View>
    );
  };
}

/**
 * Resolve a route to its screen component. Anything not yet wired
 * falls back to the placeholder so the navigator never crashes on a
 * missing screen.
 */
function resolveScreen(route: keyof RootStackParamList | keyof TabParamList): React.ComponentType {
  switch (route) {
    case 'Home':
      return HomeScreen;
    case 'Learn':
      return LessonsScreen;
    case 'Quizzes':
      return QuizzesScreen;
    case 'Flashcards':
      return FlashcardsScreen;
    case 'Tools':
      return ToolsScreen;
    case 'More':
      return MoreScreen;
    case 'LessonDetail':
      return LessonDetailScreen;
    case 'QuizRunner':
      return QuizRunnerScreen;
    case 'FlashcardDeck':
      return FlashcardDeckScreen;
    case 'Calculator':
      return CalculatorScreen;
    case 'DiseaseDetail':
      return DiseaseDetailScreen;
    case 'DKACarePlan':
      return DKACarePlanScreen;
    case 'Diseases':
      return DiseasesScreen;
    case 'Store':
      return StoreScreen;
    case 'Forum':
      return ForumScreen;
    case 'Specialties':
      return SpecialtiesScreen;
    case 'SpecialtyDetail':
      return SpecialtyDetailScreen;
    default:
      return makePlaceholder('NurseVerse');
  }
}

function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: COLORS.background },
        headerTitleStyle: { color: COLORS.text },
        headerTintColor: COLORS.accent,
        tabBarStyle: { backgroundColor: COLORS.background },
        tabBarActiveTintColor: COLORS.accent,
        tabBarInactiveTintColor: COLORS.inactive,
      }}
    >
      <Tab.Screen name="Home" component={resolveScreen('Home')} />
      <Tab.Screen name="Learn" component={resolveScreen('Learn')} />
      <Tab.Screen name="Quizzes" component={resolveScreen('Quizzes')} />
      <Tab.Screen name="Flashcards" component={resolveScreen('Flashcards')} />
      <Tab.Screen name="Tools" component={resolveScreen('Tools')} />
      <Tab.Screen name="More" component={resolveScreen('More')} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: COLORS.background },
          headerTitleStyle: { color: COLORS.text },
          headerTintColor: COLORS.accent,
          contentStyle: { backgroundColor: COLORS.background },
        }}
      >
        <Stack.Screen
          name="Main"
          component={TabNavigator}
          options={{ headerShown: false }}
        />
        <Stack.Screen name="LessonDetail" component={resolveScreen('LessonDetail')} />
        <Stack.Screen name="QuizRunner" component={resolveScreen('QuizRunner')} />
        <Stack.Screen name="FlashcardDeck" component={resolveScreen('FlashcardDeck')} />
        <Stack.Screen name="Calculator" component={resolveScreen('Calculator')} />
        <Stack.Screen name="DiseaseDetail" component={resolveScreen('DiseaseDetail')} />
        <Stack.Screen
          name="DKACarePlan"
          component={resolveScreen('DKACarePlan')}
          options={{ title: 'DKA Care Plan' }}
        />
        <Stack.Screen name="Diseases" component={resolveScreen('Diseases')} />
        <Stack.Screen
          name="Store"
          component={resolveScreen('Store')}
          options={{ title: 'Store' }}
        />
        <Stack.Screen
          name="Forum"
          component={resolveScreen('Forum')}
          options={{ title: 'Forum' }}
        />
        <Stack.Screen
          name="Specialties"
          component={resolveScreen('Specialties')}
          options={{ title: 'Specialty Tracks' }}
        />
        <Stack.Screen
          name="SpecialtyDetail"
          component={resolveScreen('SpecialtyDetail')}
          options={{ title: 'Specialty' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  placeholder: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  placeholderTitle: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 8,
  },
  placeholderText: {
    color: COLORS.muted,
    fontSize: 15,
    textAlign: 'center',
  },
});
