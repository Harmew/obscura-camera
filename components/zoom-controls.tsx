import React from "react";

// React Native
import { View, useWindowDimensions } from "react-native";

// Hooks
import { useColorScheme } from "@/hooks/use-color-scheme";

// Safe Area Context
import { useSafeAreaInsets } from "react-native-safe-area-context";

// Reanimated
import Animated, { BounceIn } from "react-native-reanimated";
import ObscuraButton from "./obscura-button";

// Constants
const MIN_ZOOM = 1;
const MAX_ZOOM = 128;
const NEUTRAL_ZOOM = 1;
const zoomOptions = [1, 2, 3, 4, 5];

type ZoomControlsProps = {
  setZoom: (zoom: number) => void;
  setShowZoomControls: (show: boolean) => void;
  zoom: number;
};

export default function ZoomControls({ setZoom, setShowZoomControls, zoom }: ZoomControlsProps) {
  const { width, height } = useWindowDimensions();
  const { top, bottom } = useSafeAreaInsets();

  const scheme = useColorScheme();
  const isDark = scheme === "dark";

  const usableHeight = height - top - bottom;
  const radius = Math.min(width, usableHeight - 100) * 0.35;

  const handleZoomPress = (zoomLevel: number) => {
    if (zoomLevel === -1) {
      setZoom(NEUTRAL_ZOOM);
    } else {
      const newZoom = Math.min(Math.max(zoomLevel, MIN_ZOOM), MAX_ZOOM);
      setZoom(newZoom);
    }
  };

  return (
    <View style={{ flex: 1 }}>
      {zoomOptions.map((option, index) => {
        const angle = (index / zoomOptions.length / 3) * 2 * Math.PI - Math.PI / 2;

        const x = width - 70 - Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius + height / 4;

        return (
          <Animated.View
            key={option}
            entering={BounceIn.delay(index * 100)}
            style={{ position: "absolute", left: x - 10, top: y - bottom - 40 }}
          >
            <ObscuraButton
              onPress={() => handleZoomPress(option)}
              containerStyle={{
                width: 50,
                height: 50,
                borderRadius: 25,
                backgroundColor: zoom === option ? "#858585" : isDark ? "#00000080" : "#00000010",
                justifyContent: "center",
                alignItems: "center",
              }}
              title={`${option}x`}
            />
          </Animated.View>
        );
      })}

      <ObscuraButton
        onPress={() => setShowZoomControls(false)}
        containerStyle={{
          width: 50,
          height: 50,
          borderRadius: 25,
          justifyContent: "center",
          alignItems: "center",
          position: "absolute",
          right: 30,
          bottom: 0 - bottom + 55,
        }}
        title="X"
      />
    </View>
  );
}
