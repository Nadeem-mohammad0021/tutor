'use client';

import React, { createContext, useContext, useReducer } from 'react';

// Define types
export interface User {
  id: string;
  name: string;
  email: string; // Keeps for convenience, though not in public.users
  avatar: string;
  streak: number;
  dailyGoal: number;
  dailyProgress: number;
  targetLanguage: string;
  nativeLanguage: string;
  aiCompanion: string;
  speakingSpeed: 'slow' | 'normal' | 'fast';
  textSize: string;
  hapticFeedback: boolean;
  notifications: boolean;
  privacySettings: any;
  confidenceScore: number;
  pronunciationScore: number;
  fluencyScore: number;
  wordsLearned: number;
  age?: number;
  xp: number;
  level: number;
  levelName: string;
  avatarModel: 'cute' | 'cartoon';
  speakingTime: number;
  isSpeaking: boolean;
  currentVoiceModel: string;
  unlockedEmotes: string[];
  onboardingCompleted: boolean;
  learningGoal?: string;
  initialProficiencyLevel?: string;
  voicePitch: number;
  voiceRate: number;
  isKidsMode: boolean; // Added
}

export interface Notification {
  id: string;
  type: 'xp' | 'badge' | 'level' | 'info';
  title: string;
  message: string;
  xpAmount?: number;
  badgeIcon?: string;
  duration?: number;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  duration: number;
  category: string;
  completed: boolean;
  story?: string[];
  speakingPrompts?: string[];
  quiz?: {
    question: string;
    expected_answer: string;
  }[];
  encouragement?: string;
  type?: 'standard' | 'story' | 'roleplay' | 'shadowing';
  difficulty?: number;
}

interface AppState {
  user: User | null;
  lessons: Lesson[];
  currentLesson: Lesson | null;
  activeNotifications: Notification[]; // Renamed from notifications
  speakingTime: number;
  isSpeaking: boolean;
  currentVoiceModel: string;
  speakingSpeed: 'slow' | 'normal' | 'fast';
  textSize: string;
  hapticFeedback: boolean;
  notifications: boolean;
  privacySettings: any;
  aiCompanion: string;
  targetLanguage: string;
  nativeLanguage: string;
  dailySpeakingMinutes: number[];
  weeklyFocusAreas: string[];
  conversationHistory: { role: string; message: string; timestamp: Date }[];
}

type AppAction =
  | { type: 'SET_USER'; payload: User }
  | { type: 'SET_LESSONS'; payload: Lesson[] }
  | { type: 'SET_CURRENT_LESSON'; payload: Lesson }
  | { type: 'UPDATE_DAILY_PROGRESS'; payload: number }
  | { type: 'UPDATE_STREAK'; payload: number }
  | { type: 'START_SPEAKING' }
  | { type: 'STOP_SPEAKING' }
  | { type: 'RESET_APP' }
  | { type: 'SET_CURRENT_VOICE_MODEL'; payload: string }
  | { type: 'UPDATE_SPEAKING_SPEED'; payload: 'slow' | 'normal' | 'fast' }
  | { type: 'UPDATE_TEXT_SIZE'; payload: string }
  | { type: 'TOGGLE_HAPTIC_FEEDBACK' }
  | { type: 'TOGGLE_NOTIFICATIONS' }
  | { type: 'UPDATE_PRIVACY_SETTINGS'; payload: any }
  | { type: 'UPDATE_AI_COMPANION'; payload: string }
  | { type: 'UPDATE_TARGET_LANGUAGE'; payload: string }
  | { type: 'UPDATE_NATIVE_LANGUAGE'; payload: string }
  | { type: 'UPDATE_DAILY_SPEAKING_MINUTES'; payload: number[] }
  | { type: 'UPDATE_WEEKLY_FOCUS_AREAS'; payload: string[] }
  | { type: 'ADD_TO_CONVERSATION_HISTORY'; payload: { role: string; message: string; timestamp: Date } }
  | { type: 'CLEAR_CONVERSATION_HISTORY' }
  | { type: 'UPDATE_USER_CONFIDENCE'; payload: number }
  | { type: 'UPDATE_USER_PRONUNCIATION'; payload: number }
  | { type: 'UPDATE_USER_LEVEL_NAME'; payload: string }
  | { type: 'UPDATE_USER_XP'; payload: number }
  | { type: 'UPDATE_USER_LEVEL'; payload: number }
  | { type: 'UNLOCK_EMOTE'; payload: string }
  | { type: 'ADD_NOTIFICATION'; payload: Notification }
  | { type: 'REMOVE_NOTIFICATION'; payload: string };

// Initial state
const initialState: AppState = {
  user: null,
  lessons: [],
  currentLesson: null,
  activeNotifications: [], // Renamed
  speakingTime: 0,
  isSpeaking: false,
  currentVoiceModel: 'Maya',
  speakingSpeed: 'normal',
  textSize: 'default',
  hapticFeedback: true,
  notifications: true,
  privacySettings: {},
  aiCompanion: 'Leo',
  targetLanguage: 'Spanish (Latin America)',
  nativeLanguage: 'English (US)',
  dailySpeakingMinutes: [40, 65, 30, 55, 90, 70, 45],
  conversationHistory: [],
  weeklyFocusAreas: ['Rhythm', 'Past Tense', 'Intonation'],
};

// Create context
const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}>({
  state: initialState,
  dispatch: () => null,
});

// Reducer function
const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'SET_USER':
      return {
        ...state,
        user: action.payload,
        // Sync top-level state with user profile
        nativeLanguage: action.payload.nativeLanguage || state.nativeLanguage,
        targetLanguage: action.payload.targetLanguage || state.targetLanguage,
        aiCompanion: action.payload.aiCompanion || state.aiCompanion,
        speakingSpeed: action.payload.speakingSpeed || state.speakingSpeed,
        textSize: action.payload.textSize || state.textSize,
        hapticFeedback: action.payload.hapticFeedback ?? state.hapticFeedback,
        notifications: action.payload.notifications ?? state.notifications,
        privacySettings: action.payload.privacySettings || state.privacySettings,
        currentVoiceModel: action.payload.currentVoiceModel || state.currentVoiceModel,
      };
    case 'SET_LESSONS':
      return {
        ...state,
        lessons: action.payload,
      };
    case 'SET_CURRENT_LESSON':
      return {
        ...state,
        currentLesson: action.payload,
      };
    case 'UPDATE_DAILY_PROGRESS':
      if (!state.user) return state;
      return {
        ...state,
        user: {
          ...state.user,
          dailyProgress: Math.min(state.user.dailyGoal, state.user.dailyProgress + action.payload),
        },
      };
    case 'UPDATE_STREAK':
      if (!state.user) return state;
      return {
        ...state,
        user: {
          ...state.user,
          streak: action.payload,
        },
      };
    case 'START_SPEAKING':
      return {
        ...state,
        isSpeaking: true,
      };
    case 'STOP_SPEAKING':
      return {
        ...state,
        isSpeaking: false,
      };
    case 'RESET_APP':
      return initialState;
    case 'SET_CURRENT_VOICE_MODEL':
      return {
        ...state,
        currentVoiceModel: action.payload,
        user: state.user ? { ...state.user, currentVoiceModel: action.payload } : state.user
      };
    case 'UPDATE_SPEAKING_SPEED':
      return {
        ...state,
        speakingSpeed: action.payload,
        user: state.user ? { ...state.user, speakingSpeed: action.payload } : state.user
      };
    case 'UPDATE_TEXT_SIZE':
      return {
        ...state,
        textSize: action.payload,
        user: state.user ? { ...state.user, textSize: action.payload } : state.user
      };
    case 'TOGGLE_HAPTIC_FEEDBACK':
      return {
        ...state,
        hapticFeedback: !state.hapticFeedback,
        user: state.user ? { ...state.user, hapticFeedback: !state.hapticFeedback } : state.user
      };
    case 'TOGGLE_NOTIFICATIONS':
      return {
        ...state,
        notifications: !state.notifications,
        user: state.user ? { ...state.user, notifications: !state.notifications } : state.user
      };
    case 'UPDATE_PRIVACY_SETTINGS':
      return {
        ...state,
        privacySettings: action.payload,
        user: state.user ? { ...state.user, privacySettings: action.payload } : state.user
      };
    case 'UPDATE_AI_COMPANION':
      return {
        ...state,
        aiCompanion: action.payload,
        user: state.user ? { ...state.user, aiCompanion: action.payload } : state.user
      };
    case 'UPDATE_TARGET_LANGUAGE':
      return {
        ...state,
        targetLanguage: action.payload,
        user: state.user ? { ...state.user, targetLanguage: action.payload } : state.user
      };
    case 'UPDATE_NATIVE_LANGUAGE':
      return {
        ...state,
        nativeLanguage: action.payload,
        user: state.user ? { ...state.user, nativeLanguage: action.payload } : state.user
      };
    case 'UPDATE_DAILY_SPEAKING_MINUTES':
      return {
        ...state,
        dailySpeakingMinutes: action.payload,
      };
    case 'UPDATE_WEEKLY_FOCUS_AREAS':
      return {
        ...state,
        weeklyFocusAreas: action.payload,
      };
    case 'ADD_TO_CONVERSATION_HISTORY':
      return {
        ...state,
        conversationHistory: [...state.conversationHistory, action.payload],
      };
    case 'CLEAR_CONVERSATION_HISTORY':
      return {
        ...state,
        conversationHistory: [],
      };
    case 'UPDATE_USER_CONFIDENCE':
      if (!state.user) return state;
      return {
        ...state,
        user: {
          ...state.user,
          confidenceScore: action.payload,
        },
      };
    case 'UPDATE_USER_PRONUNCIATION':
      if (!state.user) return state;
      return {
        ...state,
        user: {
          ...state.user,
          pronunciationScore: action.payload,
        },
      };
    case 'UPDATE_USER_XP':
      if (!state.user) return state;
      return {
        ...state,
        user: {
          ...state.user,
          xp: action.payload,
        },
      };
    case 'UPDATE_USER_LEVEL':
      if (!state.user) return state;
      return {
        ...state,
        user: {
          ...state.user,
          level: action.payload,
        },
      };
    case 'UPDATE_USER_LEVEL_NAME':
      if (!state.user) return state;
      return {
        ...state,
        user: {
          ...state.user,
          levelName: action.payload,
        },
      };
    case 'UNLOCK_EMOTE':
      if (!state.user) return state;
      if (state.user.unlockedEmotes.includes(action.payload)) return state;
      return {
        ...state,
        user: {
          ...state.user,
          unlockedEmotes: [...state.user.unlockedEmotes, action.payload],
        },
      };
    case 'ADD_NOTIFICATION':
      return {
        ...state,
        activeNotifications: [...state.activeNotifications, action.payload],
      };
    case 'REMOVE_NOTIFICATION':
      return {
        ...state,
        activeNotifications: state.activeNotifications.filter(n => n.id !== action.payload),
      };
    default:
      return state;
  }
};

// Provider component
export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

// Custom hook to use the app context
export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
