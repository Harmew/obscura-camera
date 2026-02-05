import React from "react";

// React Native
import { Alert } from "react-native";

// React Vision Camera
import type { Camera, TakePhotoOptions } from "react-native-vision-camera";

type Params = {
  camera: React.RefObject<Camera | null>;
  flash: TakePhotoOptions["flash"];
  isCameraActive: boolean;
  onFinish: (videoPath: string) => void;
};

export function useVideoRecording({ camera, flash, isCameraActive, onFinish }: Params) {
  const [isRecording, setIsRecording] = React.useState(false);
  const [recordingTime, setRecordingTime] = React.useState(0);

  const recordingInterval = React.useRef<NodeJS.Timeout | null>(null);
  const recordingStart = React.useRef<number>(0);

  const clearTimer = React.useCallback(() => {
    if (recordingInterval.current) {
      clearInterval(recordingInterval.current);
      recordingInterval.current = null;
    }
  }, []);

  const startTimer = React.useCallback(() => {
    recordingStart.current = Date.now();
    recordingInterval.current = setInterval(() => {
      const elapsed = Math.floor((Date.now() - recordingStart.current) / 1000);
      setRecordingTime(elapsed);
    }, 1000);
  }, []);

  const startRecording = React.useCallback(() => {
    if (!camera.current || isRecording) return;

    setIsRecording(true);
    setRecordingTime(0);
    startTimer();

    const cam = camera.current;
    const flashStatus = flash === "on" ? "on" : "off";

    try {
      cam.startRecording({
        flash: flashStatus,
        onRecordingFinished: (video) => {
          clearTimer();
          setIsRecording(false);
          onFinish(video.path);
        },
        onRecordingError: (error) => {
          clearTimer();
          setIsRecording(false);
          Alert.alert("Erro ao gravar vídeo", error.message);
        },
      });
    } catch (error: any) {
      clearTimer();
      setIsRecording(false);
      Alert.alert("Erro ao iniciar gravação", error.message ?? "Erro desconhecido");
    }
  }, [camera, flash, isRecording, onFinish, startTimer, clearTimer]);

  const stopRecording = React.useCallback(async () => {
    if (!camera.current || !isRecording) return;

    try {
      await camera.current.stopRecording();
    } catch {
      // evita crash se stop for chamado em estado inválido
    }
  }, [camera, isRecording]);

  React.useEffect(() => {
    if (!isCameraActive && isRecording) {
      stopRecording();
    }
  }, [isCameraActive, isRecording, stopRecording]);

  React.useEffect(() => {
    return () => {
      clearTimer();
    };
  }, [clearTimer]);

  const formatTime = React.useCallback((seconds: number) => {
    const m = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  }, []);

  return {
    isRecording,
    recordingTime,
    startRecording,
    stopRecording,
    formatTime,
  };
}
