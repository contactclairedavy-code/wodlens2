import { Text, View } from "react-native";
import { colors, fontSizes, radius, spacing } from "../src/theme";
import type { WodFormatType } from "../src/types";

const COULEURS: Record<WodFormatType, string> = {
  AMRAP: colors.accent,
  EMOM: colors.info,
  FOR_TIME: colors.success,
  RFT: colors.info,
  TABATA: colors.danger,
  CHIPPER: colors.warning,
  LADDER: "#C084FC",
  AUTRE: colors.textMuted,
};

export function FormatBadge({ type, label }: { type: WodFormatType; label: string }) {
  const c = COULEURS[type] ?? colors.accent;
  return (
    <View
      style={{
        backgroundColor: `${c}22`,
        borderColor: c,
        borderWidth: 1,
        borderRadius: radius.pill,
        paddingHorizontal: spacing.m,
        paddingVertical: spacing.xs,
        alignSelf: "flex-start",
      }}
    >
      <Text style={{ color: c, fontSize: fontSizes.xs, fontWeight: "800", letterSpacing: 0.5 }}>
        {label}
      </Text>
    </View>
  );
}
