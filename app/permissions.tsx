import React from "react";

// React Native
import { Alert, StyleSheet, Switch, TouchableHighlight, View } from "react-native";

// Safe Area Context
import { useSafeAreaInsets } from "react-native-safe-area-context";

// Expo Router
import { Stack, router } from "expo-router";

// Expo Media Library
import * as ExpoMediaLibrary from "expo-media-library";

// React Native Vision Camera
import { Camera, CameraPermissionStatus } from "react-native-vision-camera";

// Vector Icons
import { Ionicons } from "@expo/vector-icons";

// Components
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

// Hooks
import { useThemeColor } from "@/hooks/use-theme-color";

const ICON_SIZE = 26;

export default function PermissionsScreen() {
  const [cameraPermissionStatus, setCameraPermissionStatus] = React.useState<CameraPermissionStatus>("not-determined");
  const [microphonePermissionStatus, setMicrophonePermissionStatus] =
    React.useState<CameraPermissionStatus>("not-determined");

  const [mediaLibraryPermission, requestMediaLibraryPermission] = ExpoMediaLibrary.usePermissions();

  const { bottom } = useSafeAreaInsets();
  const backgroundColor = useThemeColor({}, "buttonBackground");
  const color = useThemeColor({}, "text");

  async function requestCameraPermission() {
    const permissions = await Camera.requestCameraPermission();
    setCameraPermissionStatus(permissions);
  }

  async function requestMicrophonePermission() {
    const permissions = await Camera.requestMicrophonePermission();
    setMicrophonePermissionStatus(permissions);
  }

  async function requestMediaLibraryPermissions() {
    await requestMediaLibraryPermission();
  }

  async function handleContinue() {
    if (
      cameraPermissionStatus === "granted" &&
      microphonePermissionStatus === "granted" &&
      mediaLibraryPermission?.granted
    ) {
      router.replace("/");
    } else {
      Alert.alert("Please go to settings and enable permissions to continue.");
    }
  }
  return (
    <>
      <Stack.Screen options={{ headerTitle: "Permissions" }} />

      {/* Container */}
      <ThemedView style={[styles.container, { paddingBottom: bottom }]}>
        {/* Wrapper */}
        <View style={styles.wrapper}>
          {/* Title */}
          <ThemedText type="subtitle" style={styles.subtitle}>
            Obscura needs access to a few permissions in order to work properly.
          </ThemedText>

          {/* Alert */}
          <View style={styles.row}>
            <Ionicons name="lock-closed-outline" color={"orange"} size={ICON_SIZE} />
            <ThemedText style={styles.footnote}>REQUIRED</ThemedText>
          </View>

          {/* Permission: Camera */}
          <View style={[styles.permission_container, { backgroundColor }]}>
            {/* Camera Permission Content */}
            <View>
              {/* Camera Icon */}
              <Ionicons name="camera-outline" color={"gray"} size={ICON_SIZE} />
              <ThemedText type="subtitle">Camera</ThemedText>
              <ThemedText>Used for taking photos and videos</ThemedText>
            </View>
            <Switch
              trackColor={{ true: "orange" }}
              value={cameraPermissionStatus === "granted"}
              onChange={requestCameraPermission}
            />
          </View>

          {/* Permission: Microphone */}
          <View style={[styles.permission_container, { backgroundColor }]}>
            {/* Microphone Permission Content */}
            <View>
              {/* Microphone Icon */}
              <Ionicons name="mic-circle-outline" color={"gray"} size={ICON_SIZE} />
              <ThemedText type="subtitle">Microphone</ThemedText>
              <ThemedText>Used for recording video</ThemedText>
            </View>
            <Switch
              trackColor={{ true: "orange" }}
              value={microphonePermissionStatus === "granted"}
              onChange={requestMicrophonePermission}
            />
          </View>

          {/* Permission: Media Library */}
          <View style={[styles.permission_container, { backgroundColor }]}>
            {/* Media Library Permission Content */}
            <View>
              {/* Media Library Icon */}
              <Ionicons name="library-outline" color={"gray"} size={ICON_SIZE} />
              <ThemedText type="subtitle">Library</ThemedText>
              <ThemedText>Used for saving, viewing and more</ThemedText>
            </View>
            <Switch
              trackColor={{ true: "orange" }}
              value={mediaLibraryPermission?.granted}
              onChange={requestMediaLibraryPermissions}
            />
          </View>
        </View>

        <TouchableHighlight onPress={handleContinue} style={[styles.continue_button, { borderColor: color }]}>
          <View style={[styles.row, { justifyContent: "space-between", paddingHorizontal: 10 }]}>
            <ThemedText style={styles.footnote}>CONTINUE</ThemedText>
            <Ionicons name="arrow-forward-outline" color={color} size={ICON_SIZE} />
          </View>
        </TouchableHighlight>
      </ThemedView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 12,
  },
  wrapper: {
    flex: 1,
    flexGrow: 1,
    gap: 12,
    justifyContent: "flex-start",
  },
  subtitle: {
    textAlign: "center",
  },
  footnote: {
    fontSize: 12,
    fontWeight: "bold",
    letterSpacing: 2,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  permission_container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    padding: 12,
    borderRadius: 10,
  },
  continue_button: {
    padding: 10,
    borderWidth: 2,
    borderRadius: 50,
  },
});
