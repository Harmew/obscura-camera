import React from "react";

// React Native
import { Alert, StyleSheet, TouchableHighlight, View } from "react-native";

// Expo Blur
import { BlurView } from "expo-blur";

// Expo Icons
import { FontAwesome6 } from "@expo/vector-icons";

// Expo Router
import { Redirect, useRouter } from "expo-router";

// React Native Gesture Handler
import { Gesture, GestureDetector } from "react-native-gesture-handler";

// React Native Worklets
import { runOnJS } from "react-native-worklets";

// Hooks
import { useCameraActive } from "@/hooks/use-camera-active";
import { useCameraControls } from "@/hooks/use-camera-controls";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useVideoRecording } from "@/hooks/use-video-recording";

// Expo Image Picker
import * as ImagePicker from "expo-image-picker";

//  Reanimated
import Animated from "react-native-reanimated";

// Safe Area Context
import { useSafeAreaInsets } from "react-native-safe-area-context";

// React Native Vision Camera
import { Camera, useCameraDevice, useCameraPermission } from "react-native-vision-camera";

// Components
import ExposureControls from "@/components/exposure-controls";
import ObscuraButton from "@/components/obscura-button";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import ZoomControls from "@/components/zoom-controls";

/** Picker function for react compiler */
async function pickMedia(onSuccess: (asset: ImagePicker.ImagePickerAsset) => void, onError: (e: unknown) => void) {
  const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (status !== "granted") throw new Error("Permission denied");

  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ["images", "videos"],
    shouldDownloadFromNetwork: true,
  });

  if (result.canceled) {
    onError("User cancelled image picker");
    return;
  }

  onSuccess(result.assets[0]);
}

export default function HomeScreen() {
  const { hasPermission } = useCameraPermission();
  const microphonePermission = Camera.getMicrophonePermissionStatus();

  const { top: paddingTop, bottom: paddingBottom } = useSafeAreaInsets();

  const camera = React.useRef<Camera>(null);
  const scheme = useColorScheme();
  const isDark = scheme === "dark";

  const [takingPicture, setTakingPicture] = React.useState<boolean>(false);
  const [isPickingMedia, setIsPickingMedia] = React.useState<boolean>(false);

  const [showZoomControls, setShowZoomControls] = React.useState<boolean>(false);
  const [showExposureControls, setShowExposureControls] = React.useState<boolean>(false);

  const redirectToPermissions = !hasPermission || microphonePermission === "not-determined";

  const isCameraActive = useCameraActive();

  const {
    cameraPosition,
    flash,
    torch,
    zoom,
    exposure,
    setZoom,
    setExposure,
    toggleCameraPosition,
    toggleFlash,
    toggleTorch,
    getFlashIcon,
  } = useCameraControls();
  const device = useCameraDevice(cameraPosition);

  const { isRecording, recordingTime, startRecording, stopRecording, formatTime } = useVideoRecording({
    camera,
    flash,
    isCameraActive,
    onFinish: (videoPath) => {
      router.push({
        pathname: "/media",
        params: { media: videoPath, type: "video" },
      });
    },
  });

  const router = useRouter();

  const doubleTapGesture = Gesture.Tap()
    .numberOfTaps(2)
    .maxDelay(250)
    .onEnd(() => {
      runOnJS(toggleCameraPosition)();
    });

  async function takePicture() {
    try {
      if (camera.current === null) {
        Alert.alert("Some error occurred", "Camera reference is null.");
        return;
      }

      setTakingPicture(true);

      const photo = await camera.current.takePhoto({
        flash: flash,
        enableAutoRedEyeReduction: true,
        enableShutterSound: false,
      });

      router.push({
        pathname: "/media",
        params: { media: photo.path, type: "photo" },
      });

      setTakingPicture(false);
    } catch (error: any) {
      setTakingPicture(false);
      Alert.alert("Some error occurred", error.message ?? "Unknown error");
    }
  }

  const pickImage = async () => {
    try {
      setTimeout(() => setIsPickingMedia(true), 300);
      await pickMedia(
        (asset) => {
          router.push({ pathname: "/media", params: { media: asset.uri, type: asset.type } });
          setIsPickingMedia(false);
        },
        () => {
          setIsPickingMedia(false);
        },
      );
    } catch (e) {
      Alert.alert("Erro", String(e));
    }
  };

  React.useEffect(() => {
    if (!isCameraActive && isRecording) {
      stopRecording();
    }
  }, [isCameraActive, isRecording, stopRecording]);

  if (redirectToPermissions) return <Redirect href={"/permissions"} />;
  if (!device) return <></>;

  return (
    <>
      <ThemedView style={[styles.container, { paddingTop, paddingBottom }]}>
        {/* Camera Preview */}
        <View style={styles.camera_container}>
          <GestureDetector gesture={doubleTapGesture}>
            <Animated.View style={{ flex: 1 }}>
              <Camera
                ref={camera}
                device={device}
                isActive={isCameraActive && !isPickingMedia}
                photo
                video
                audio
                photoQualityBalance="quality"
                zoom={zoom}
                exposure={exposure}
                torch={torch}
                style={{ flex: 1 }}
                resizeMode="cover"
              />
            </Animated.View>
          </GestureDetector>

          {isRecording && (
            <View style={styles.recording_indicator}>
              <View style={styles.red_dot} />
              <ThemedText style={styles.recording_text}>{formatTime(recordingTime)}</ThemedText>
            </View>
          )}
          {__DEV__ && (
            <View style={styles.camera_blur_wrapper}>
              <BlurView intensity={90} tint={isDark ? "systemThickMaterialDark" : "light"} style={styles.camera_blur}>
                <ThemedText style={styles.camera_fps}>FPS: {device.formats[0].maxFps}</ThemedText>
              </BlurView>
            </View>
          )}
        </View>

        {/* Controls */}
        {showZoomControls ? (
          <ZoomControls setZoom={setZoom} setShowZoomControls={setShowZoomControls} zoom={zoom ?? 1} />
        ) : showExposureControls ? (
          <ExposureControls
            setExposure={setExposure}
            setShowExposureControls={setShowExposureControls}
            exposure={exposure}
          />
        ) : (
          <>
            {/* Buttons Section */}
            <View style={styles.buttons_container}>
              <View style={styles.buttons_row}>
                <ObscuraButton
                  accessibilityLabel="Flashlight Button"
                  accessibilityHint="Toggles the device flashlight"
                  iconName={torch === "on" ? "flashlight" : "flashlight-outline"}
                  onPress={toggleTorch}
                />
                <ObscuraButton
                  accessibilityLabel="Flash Button"
                  accessibilityHint="Toggles the camera flash mode"
                  iconName={getFlashIcon()}
                  onPress={toggleFlash}
                />
                <ObscuraButton
                  accessibilityLabel="Camera Switch Button"
                  accessibilityHint="Switches between front and back camera"
                  iconName="camera-reverse-outline"
                  onPress={toggleCameraPosition}
                />
                <ObscuraButton iconName="image-outline" onPress={pickImage} />
                <ObscuraButton iconName="settings-outline" onPress={() => router.push("/_sitemap")} />
              </View>
            </View>
            {/* Actions Section */}
            <View style={styles.actions_container}>
              {/* Left – 40% */}
              <View style={styles.action_left}>
                <ObscuraButton
                  containerStyle={{ alignSelf: "center", borderRadius: 50, padding: 12, aspectRatio: 1 }}
                  iconSize={40}
                  title="+/-"
                  onPress={() => setShowExposureControls((v) => !v)}
                />
              </View>
              {/* Center – 20% */}
              <View style={styles.action_center}>
                <TouchableHighlight
                  onPress={takePicture}
                  onLongPress={startRecording}
                  onPressOut={stopRecording}
                  disabled={takingPicture}
                  underlayColor="transparent"
                >
                  <FontAwesome6
                    name="dot-circle"
                    size={55}
                    color={isRecording ? "red" : takingPicture ? "gray" : isDark ? "white" : "black"}
                  />
                </TouchableHighlight>
              </View>
              {/* Right – 40% */}
              <View style={styles.action_right}>
                <ObscuraButton
                  containerStyle={{ alignSelf: "center", borderRadius: 50, padding: 12, aspectRatio: 1 }}
                  iconSize={40}
                  title={`${zoom}x`}
                  onPress={() => setShowZoomControls((v) => !v)}
                />
              </View>
            </View>
          </>
        )}
      </ThemedView>
      {isPickingMedia && (
        <View style={styles.loading_overlay}>
          <BlurView intensity={80} tint={isDark ? "dark" : "light"} style={StyleSheet.absoluteFill} />
          <View style={styles.loading_content}>
            <FontAwesome6 name="cloud-arrow-down" size={32} color="white" />
            <ThemedText style={{ marginTop: 12, color: "white" }}>Loading Media...</ThemedText>
          </View>
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 12,
    paddingHorizontal: 10,
  },
  camera_container: {
    flex: 3,
    borderRadius: 20,
    overflow: "hidden",
  },
  camera_blur_wrapper: {
    position: "absolute",
    bottom: 0,
    right: 0,
    overflow: "hidden",
    borderTopLeftRadius: 10,
  },
  camera_blur: {
    paddingVertical: 4,
    paddingHorizontal: 12,
  },
  camera_fps: {
    fontSize: 12,
    fontWeight: "bold",
    letterSpacing: 2,
    pointerEvents: "none",
    color: "white",
  },
  buttons_container: {
    paddingVertical: 8,
  },
  buttons_row: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-evenly",
  },
  actions_container: {
    flexDirection: "row",
    alignItems: "center",
  },
  action_left: {
    flex: 4,
    alignItems: "center",
    justifyContent: "center",
  },
  action_center: {
    flex: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  action_right: {
    flex: 4,
    alignItems: "center",
    justifyContent: "center",
  },
  recording_indicator: {
    position: "absolute",
    top: 16,
    left: 16,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.6)",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  red_dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "red",
    marginRight: 8,
  },
  recording_text: {
    color: "white",
    fontWeight: "600",
    fontSize: 14,
  },
  loading_overlay: {
    ...StyleSheet.absoluteFill,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999,
  },
  loading_content: {
    alignItems: "center",
    padding: 24,
    borderRadius: 16,
  },
});
