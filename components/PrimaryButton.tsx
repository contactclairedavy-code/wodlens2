import type { ReactNode } from "react";
import { Pressable, Text, type StyleProp, type ViewStyle } from "react-native";
import { colors, fontSizes, radius, spacing } from "../src/theme";

export function PrimaryButton({
  title,
  onPress,
  icon,
  variant = "primary",
  style,
  disabled,
}: {
  title: string;
  onPress: () => void;
  icon?: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
}) {
  const bg =
    variant === "primary"
      ? colors.accent
      : variant === "secondary"
        ? colors.card
        : "transparent";
  const border = variant === "secondary" ? colors.cardBorder : "transparent";
  const fg = variant === "primary" ? "#0B0D12" : colors.text;
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={[
        {
          backgroundColor: bg,
          borderColor: border,
          borderWidth: variant === "secondary" ? 1 : 0,
          borderRadius: radius.l,
          paddingVertical: spacing.m + 2,
          paddingHorizontal: spacing.xl,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: spacing.s,
          opacity: disabled ? 0.5 : 1,
        },
        style,
      ]}
    >
      {icon}
      <Text
        style={{
          color: fg,
          fontSize: fontSizes.m,
          fontWeight: "700",
        }}
      >
        {title}
      </Text>
    </Pressable>
  );
}
