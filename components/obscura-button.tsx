import React from "react";

// React Native
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  type StyleProp,
  type TouchableOpacityProps,
  type ViewStyle,
} from "react-native";

// Hooks
import { useThemeColor } from "@/hooks/use-theme-color";

// Libraries
import { Ionicons } from "@expo/vector-icons";

interface ObscuraButtonProps extends TouchableOpacityProps {
  onPress: () => void;
  title?: string;
  iconName?: React.ComponentProps<typeof Ionicons>["name"];
  containerStyle?: StyleProp<ViewStyle>;
  iconSize?: number;
  iconPosition?: "left" | "right";
  lightColor?: string;
  darkColor?: string;
}

export default function ObscuraButton({
  onPress,
  iconName,
  title,
  lightColor,
  darkColor,
  containerStyle,
  iconSize,
  iconPosition = "left",
}: ObscuraButtonProps) {
  const backgroundColor = useThemeColor({ light: lightColor, dark: darkColor }, "buttonBackground");
  const color = useThemeColor({ light: lightColor, dark: darkColor }, "text");

  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.container,
        { backgroundColor, borderRadius: title ? 6 : 40, alignSelf: "flex-start" },
        containerStyle,
      ]}
    >
      {iconName && iconPosition === "left" && <Ionicons name={iconName} size={iconSize ?? 28} color={color} />}
      {title ? <Text style={[styles.title, { color }]}>{title}</Text> : null}
      {iconName && iconPosition === "right" && <Ionicons name={iconName} size={iconSize ?? 28} color={color} />}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 7,
    borderRadius: 40,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
  },
});
