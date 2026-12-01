import type { ReactNode } from "react";
import { Text, View } from "react-native";
import { colors, fontSizes, spacing } from "../src/theme";

export function EmptyState({
  icon,
  titre,
  message,
  action,
}: {
  icon: ReactNode;
  titre: string;
  message: string;
  action?: ReactNode;
}) {
  return (
    <View style={{ alignItems: "center", paddingVertical: spacing.xxl, gap: spacing.s }}>
      {icon}
      <Text style={{ color: colors.text, fontSize: fontSizes.l, fontWeight: "700" }}>{titre}</Text>
      <Text
        style={{
          color: colors.textMuted,
          fontSize: fontSizes.s,
          textAlign: "center",
          lineHeight: 23,
          paddingHorizontal: spacing.l,
        }}
      >
        {message}
      </Text>
      {action ? <View style={{ marginTop: spacing.s }}>{action}</View> : null}
    </View>
  );
}
