import React from "react";

// React Native Vision Camera
import type { CameraPosition } from "react-native-vision-camera";

type Flash = "on" | "off";

export function useCameraControls() {
  const [cameraPosition, setCameraPosition] = React.useState<CameraPosition>("back");
  const [flash, setFlash] = React.useState<Flash>("off");
  const [torch, setTorch] = React.useState<"on" | "off">("off");
  const [zoom, setZoom] = React.useState(1);
  const [exposure, setExposure] = React.useState(0);

  const toggleCameraPosition = React.useCallback(() => {
    setCameraPosition((p) => (p === "back" ? "front" : "back"));
  }, []);

  const toggleFlash = React.useCallback(() => {
    setFlash((f) => (f === "off" ? "on" : "off"));
  }, []);

  const toggleTorch = React.useCallback(() => {
    setTorch((t) => (t === "off" ? "on" : "off"));
  }, []);

  const getFlashIcon = () => (flash === "on" ? "flash" : "flash-off");

  return {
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
  };
}
