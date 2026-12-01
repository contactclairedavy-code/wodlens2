import { Ionicons } from "@expo/vector-icons";
import { Text, View } from "react-native";
import { colors, fontSizes, radius, spacing } from "../src/theme";

export function Disclaimer() {
  return (
    <View
      style={{
        flexDirection: "row",
        gap: spacing.s,
        backgroundColor: "rgba(251,191,36,0.08)",
        borderColor: "rgba(251,191,36,0.35)",
        borderWidth: 1,
        borderRadius: radius.m,
        padding: spacing.m,
        marginTop: spacing.l,
      }}
    >
      <Ionicons name="warning-outline" size={18} color={colors.warning} />
      <Text
        style={{
          flex: 1,
          color: colors.textMuted,
          fontSize: fontSizes.xs,
          lineHeight: 20,
        }}
      >
        WODLens ne remplace pas un coach. Les adaptations sont des suggestions : valide-les
        avec ton coach. En cas de douleur, arrête immédiatement.
      </Text>
    </View>
  );
}
