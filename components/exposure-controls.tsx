import React from "react";

// React Native
import { Platform, View, useWindowDimensions } from "react-native";

// Hooks
import { useColorScheme } from "@/hooks/use-color-scheme";

// Safe Area Context
import { useSafeAreaInsets } from "react-native-safe-area-context";

// Reanimated
import Animated, { BounceIn } from "react-native-reanimated";
import ObscuraButton from "./obscura-button";

// Constants
const exposureOptionsAndroid = [-10, -5, 0, 5, 10];
const exposureOptionsIOS = [-2, -1, 0, 1, 2];
const exposureOptions = Platform.OS === "ios" ? exposureOptionsIOS : exposureOptionsAndroid;

type ExposureControlsProps = {
  setExposure: (exposure: number) => void;
  setShowExposureControls: (show: boolean) => void;
  exposure: number;
};

export default function ExposureControls({ setExposure, setShowExposureControls, exposure }: ExposureControlsProps) {
  const { width, height } = useWindowDimensions();
  const { top, bottom } = useSafeAreaInsets();

  const scheme = useColorScheme();
  const isDark = scheme === "dark";

  const usableHeight = height - top - bottom;
  const radius = Math.min(width, usableHeight - 100) * 0.35;

  const handleExposurePress = (exposureValue: number) => {
    setExposure(exposureValue);
  };

  return (
    <View style={{ flex: 1 }}>
      {exposureOptions.map((option, index) => {
        const angle = (index / exposureOptions.length / 3) * 2 * Math.PI - Math.PI / 2;

        const x = 20 + Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius + height / 4;

        return (
          <Animated.View
            key={option}
            entering={BounceIn.delay(index * 100)}
            style={{ position: "absolute", left: x - 10, top: y - bottom - 40 }}
          >
            <ObscuraButton
              onPress={() => handleExposurePress(option)}
              containerStyle={{
                width: 50,
                height: 50,
                borderRadius: 25,
                backgroundColor: exposure === option ? "#858585" : isDark ? "#00000080" : "#00000010",
                justifyContent: "center",
                alignItems: "center",
              }}
              title={`${option}x`}
            />
          </Animated.View>
        );
      })}

      <ObscuraButton
        onPress={() => setShowExposureControls(false)}
        containerStyle={{
          width: 50,
          height: 50,
          borderRadius: 25,
          justifyContent: "center",
          alignItems: "center",
          position: "absolute",
          left: 30,
          bottom: 0 - bottom + 55,
        }}
        title="X"
      />
    </View>
  );
}
