import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import defaultDate from '../date/defaultDate';

const STORAGE_KEY = 'microCourageState';

const DEFAULT_STATE = {
  scenarios: [],
  events: [],
  hasSeenOnboarding: false,
  currentStreak: 0,
  totalChallenges: 0,
  completedChallenges: [],
  todayChallenge: defaultDate[0],
};

const AppContext = createContext(undefined);

export function AppProvider({ children }) {
  const [state, setState] = useState(DEFAULT_STATE);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const loadState = async () => {
      try {
        const savedState = await AsyncStorage.getItem(STORAGE_KEY);

        if (savedState && isMounted) {
          const parsedState = JSON.parse(savedState);
          setState((prevState) => ({
            ...prevState,
            ...parsedState,
            scenarios: Array.isArray(parsedState?.scenarios)
              ? parsedState.scenarios
              : prevState.scenarios,
            events: Array.isArray(parsedState?.events)
              ? parsedState.events
              : prevState.events,
            completedChallenges: Array.isArray(parsedState?.completedChallenges)
              ? parsedState.completedChallenges
              : prevState.completedChallenges,
            todayChallenge: parsedState?.todayChallenge || prevState.todayChallenge,
          }));
        }
      } catch (error) {
        console.warn('Failed to load app state', error);
      } finally {
        if (isMounted) {
          setIsHydrated(true);
        }
      }
    };

    loadState();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    const persistState = async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (error) {
        console.warn('Failed to save app state', error);
      }
    };

    persistState();
  }, [isHydrated, state]);

  const setHasSeenOnboarding = useCallback((value) => {
    setState((prevState) => ({
      ...prevState,
      hasSeenOnboarding: Boolean(value),
    }));
  }, []);

  const setScenarios = useCallback((updater) => {
    setState((prevState) => ({
      ...prevState,
      scenarios:
        typeof updater === 'function'
          ? updater(prevState.scenarios)
          : Array.isArray(updater)
            ? updater
            : prevState.scenarios,
    }));
  }, []);

  const setEvents = useCallback((updater) => {
    setState((prevState) => ({
      ...prevState,
      events:
        typeof updater === 'function'
          ? updater(prevState.events)
          : Array.isArray(updater)
            ? updater
            : prevState.events,
    }));
  }, []);

  const addScenario = useCallback((scenario) => {
    if (!scenario || typeof scenario !== 'object') {
      return;
    }

    const nextScenario = {
      id: scenario.id || Date.now().toString(),
      ...scenario,
    };

    setState((prevState) => ({
      ...prevState,
      scenarios: [nextScenario, ...prevState.scenarios],
    }));
  }, []);

  const updateScenario = useCallback((scenarioId, updates) => {
    setState((prevState) => ({
      ...prevState,
      scenarios: prevState.scenarios.map((scenario) =>
        scenario.id === scenarioId ? { ...scenario, ...updates } : scenario,
      ),
    }));
  }, []);

  const removeScenario = useCallback((scenarioId) => {
    setState((prevState) => ({
      ...prevState,
      scenarios: prevState.scenarios.filter((scenario) => scenario.id !== scenarioId),
      events: prevState.events.filter(
        (event) => event.scenarioId !== scenarioId && event.id !== scenarioId,
      ),
    }));
  }, []);

  const addEvent = useCallback((event) => {
    if (!event || typeof event !== 'object') {
      return;
    }

    const nextEvent = {
      id: event.id || `${Date.now()}`,
      ...event,
    };

    setState((prevState) => ({
      ...prevState,
      events: [nextEvent, ...prevState.events],
    }));
  }, []);

  const removeEvent = useCallback((eventId) => {
    setState((prevState) => ({
      ...prevState,
      events: prevState.events.filter((event) => event.id !== eventId),
    }));
  }, []);

  const getNewChallenge = useCallback(() => {
    setState((prevState) => {
      const currentId = prevState.todayChallenge?.id;
      const availableChallenges = defaultDate.filter(
        (challenge) => challenge.id !== currentId,
      );
      const challengePool =
        availableChallenges.length > 0 ? availableChallenges : defaultDate;
      const randomIndex = Math.floor(Math.random() * challengePool.length);

      return {
        ...prevState,
        todayChallenge: challengePool[randomIndex],
      };
    });
  }, []);

  const completeChallenge = useCallback((reflection, mood) => {
    setState((prevState) => {
      const challengeToComplete = prevState.todayChallenge || defaultDate[0];

      const completedChallenge = {
        ...challengeToComplete,
        completedAt: new Date().toISOString(),
        reflection,
        mood,
      };

      return {
        ...prevState,
        currentStreak: prevState.currentStreak + 1,
        totalChallenges: prevState.totalChallenges + 1,
        completedChallenges: [completedChallenge, ...prevState.completedChallenges],
      };
    });
  }, []);

  const clearAllData = useCallback(async () => {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.warn('Failed to clear app state', error);
    }

    setState(DEFAULT_STATE);
    setIsHydrated(true);
  }, []);

  const value = useMemo(
    () => ({
      ...state,
      isHydrated,
      setHasSeenOnboarding,
      setScenarios,
      setEvents,
      addScenario,
      updateScenario,
      removeScenario,
      addEvent,
      removeEvent,
      challenges: defaultDate,
      getNewChallenge,
      completeChallenge,
      clearAllData,
    }),
    [
      addEvent,
      addScenario,
      clearAllData,
      completeChallenge,
      getNewChallenge,
      isHydrated,
      removeEvent,
      removeScenario,
      setEvents,
      setHasSeenOnboarding,
      setScenarios,
      state,
      updateScenario,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }

  return context;
}
