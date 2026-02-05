import React from "react";

// Expo Router
import { router, useLocalSearchParams } from "expo-router";

// React Native
import { Alert, StyleSheet, TouchableOpacity, View } from "react-native";

// Safe Area Context
import { useSafeAreaInsets } from "react-native-safe-area-context";

// Expo Images
import { Image } from "expo-image";

// Expo Video
import { useVideoPlayer, VideoView } from "expo-video";

// Expo Media Library
import { saveToLibraryAsync } from "expo-media-library";

// Components
import ObscuraButton from "@/components/obscura-button";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

type Params = {
  media: string;
  type: "photo" | "video";
};

export default function MediaScreen() {
  const { media, type } = useLocalSearchParams<Params>();

  const { bottom: paddingBottom } = useSafeAreaInsets();
  const isVideo = type === "video";

  async function handleSaveToLibrary() {
    try {
      await saveToLibraryAsync(media);
      Alert.alert("Saved!", "The media has been saved to your library.", [
        { text: "OK", onPress: () => router.back() },
      ]);
    } catch (error) {
      console.error("Error saving to library:", error);
    }
  }

  async function handleDelete() {
    router.back();
  }

  const player = useVideoPlayer(isVideo ? { uri: `file://${media}` } : null, (player) => {
    player.loop = true;
  });

  React.useEffect(() => {
    if (!player) return;

    if (isVideo && player?.status === "readyToPlay") {
      player.play();
    }
  }, [player, isVideo]);

  return (
    <ThemedView style={[styles.container, { paddingBottom }]}>
      <View style={styles.image_container}>
        {isVideo ? (
          <VideoView style={styles.media} player={player} contentFit="cover" />
        ) : (
          <Image source={{ uri: `file://${media}` }} style={styles.media} contentFit="cover" />
        )}
      </View>

      <View style={styles.buttons_container}>
        <ObscuraButton
          title="Save to Library"
          onPress={handleSaveToLibrary}
          containerStyle={styles.button}
          iconName="download-outline"
          iconSize={20}
          iconPosition="right"
        />
        <TouchableOpacity onPress={handleDelete}>
          <ThemedText type="link">Discard</ThemedText>
        </TouchableOpacity>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 12,
    padding: 10,
  },
  image_container: {
    flex: 1,
    borderRadius: 20,
    overflow: "hidden",
  },
  buttons_container: {
    gap: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  button: {
    padding: 12,
    alignSelf: "center",
  },
  media: {
    height: "100%",
    width: "100%",
  },
});
