import React from "react";

// React Native
import { AppState } from "react-native";

// Expo Router
import { useFocusEffect } from "expo-router";

export function useCameraActive() {
  const [isScreenActive, setIsScreenActive] = React.useState(true);
  const [appState, setAppState] = React.useState(AppState.currentState);

  useFocusEffect(
    React.useCallback(() => {
      setIsScreenActive(true);
      return () => setIsScreenActive(false);
    }, []),
  );

  React.useEffect(() => {
    const sub = AppState.addEventListener("change", setAppState);
    return () => sub.remove();
  }, []);

  return isScreenActive && appState === "active";
}
