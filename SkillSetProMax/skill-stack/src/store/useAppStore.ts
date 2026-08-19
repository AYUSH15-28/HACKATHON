import { useSyncExternalStore } from "react";

export type Theme = 'light' | 'dark' | 'dim';
export type Language = 'en' | 'es' | 'fr' | 'de' | 'hi';

interface User {
  name: string;
  level: number;
  xp: number;
  maxXp: number;
  coins: number;
  streak: number;
  avatar: string;
}

interface Notification {
  id: number;
  type: string;
  title: string;
  message: string;
  unread: boolean;
}

interface AppState {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  
  user: User;
  addXp: (amount: number) => void;
  addCoins: (amount: number) => void;
  incrementStreak: () => void;
  
  notifications: Notification[];
  addNotification: (notification: Notification) => void;
  clearNotifications: () => void;
}

type StoreState = {
  theme: Theme;
  language: Language;
  user: User;
  notifications: Notification[];
};

const listeners = new Set<() => void>();

const state: StoreState = {
  theme: "light",
  language: "en",
  user: {
    name: "Alex",
    level: 12,
    xp: 450,
    maxXp: 1000,
    coins: 1250,
    streak: 14,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
  },
  notifications: [
    { id: 1, type: "placement", title: "New Role Match", message: "Frontend Dev at Stripe", unread: true },
    { id: 2, type: "tech", title: "Course Update", message: "Advanced React patterns added", unread: true },
  ],
};

const notify = () => {
  listeners.forEach((listener) => listener());
};

const patchState = (updater: Partial<StoreState> | ((current: StoreState) => Partial<StoreState>)) => {
  const nextPatch = typeof updater === "function" ? updater(state) : updater;
  Object.assign(state, nextPatch);
  notify();
};

const setTheme = (theme: Theme) => {
  document.documentElement.classList.remove("dark", "dim");
  if (theme !== "light") {
    document.documentElement.classList.add(theme);
  }
  patchState({ theme });
};

const setLanguage = (language: Language) => patchState({ language });

const addXp = (amount: number) => {
  let newXp = state.user.xp + amount;
  let newLevel = state.user.level;
  let newMaxXp = state.user.maxXp;

  if (newXp >= newMaxXp) {
    newLevel += 1;
    newXp = newXp - newMaxXp;
    newMaxXp = Math.floor(newMaxXp * 1.5);
  }

  patchState({
    user: { ...state.user, xp: newXp, level: newLevel, maxXp: newMaxXp },
  });
};

const addCoins = (amount: number) => {
  patchState({
    user: { ...state.user, coins: state.user.coins + amount },
  });
};

const incrementStreak = () => {
  patchState({
    user: { ...state.user, streak: state.user.streak + 1 },
  });
};

const addNotification = (notification: Notification) => {
  patchState({ notifications: [notification, ...state.notifications] });
};

const clearNotifications = () => patchState({ notifications: [] });

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

const getSnapshot = (): AppState => ({
  theme: state.theme,
  setTheme,
  language: state.language,
  setLanguage,
  user: state.user,
  addXp,
  addCoins,
  incrementStreak,
  notifications: state.notifications,
  addNotification,
  clearNotifications,
});

export const useAppStore = () => useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
