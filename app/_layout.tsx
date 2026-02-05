import { Stack } from "expo-router";

// React Navigation
import { DarkTheme, DefaultTheme, ThemeProvider } from "@react-navigation/native";

// React Native Gesture Handler
import { GestureHandlerRootView } from "react-native-gesture-handler";

// Expo Status Bar
import { StatusBar } from "expo-status-bar";

// React Native Reanimated
import "react-native-reanimated";

// Hooks
import { useColorScheme } from "@/hooks/use-color-scheme";

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
        <Stack>
          <Stack.Screen name="index" options={{ headerShown: false }} />
          <Stack.Screen name="+not-found" />
          <Stack.Screen name="media" options={{ presentation: "modal", title: "Media" }} />
        </Stack>
        <StatusBar style="auto" />
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
