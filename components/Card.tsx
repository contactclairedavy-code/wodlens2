import type { ReactNode } from "react";
import { View, type StyleProp, type ViewStyle } from "react-native";
import { colors, radius, spacing } from "../src/theme";

export function Card({
  children,
  style,
  padding = spacing.l,
}: {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  padding?: number;
}) {
  return (
    <View
      style={[
        {
          backgroundColor: colors.card,
          borderColor: colors.cardBorder,
          borderWidth: 1,
          borderRadius: radius.l,
          padding,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}
