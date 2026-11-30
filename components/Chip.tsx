import type { ReactNode } from "react";
import { Text, View } from "react-native";
import { colors, fontSizes, radius, spacing } from "../src/theme";
import type { Niveau } from "../src/types";

const COULEURS_NIVEAU: Record<Niveau, string> = {
  débutant: colors.success,
  intermédiaire: colors.warning,
  confirmé: colors.danger,
};

export function Chip({ label, couleur }: { label: string; couleur?: string }) {
  return (
    <View
      style={{
        backgroundColor: colors.bgElevated,
        borderColor: colors.cardBorder,
        borderWidth: 1,
        borderRadius: radius.pill,
        paddingHorizontal: spacing.m,
        paddingVertical: spacing.xs + 1,
      }}
    >
      <Text style={{ color: couleur ?? colors.textMuted, fontSize: fontSizes.xs, fontWeight: "600" }}>
        {label}
      </Text>
    </View>
  );
}

export function NiveauChip({ niveau }: { niveau: Niveau }) {
  return <Chip label={niveau} couleur={COULEURS_NIVEAU[niveau]} />;
}

export function BadgeIcon({ icon, label }: { icon: ReactNode; label: string }) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.xs }}>
      {icon}
      <Text style={{ color: colors.textMuted, fontSize: fontSizes.xs }}>{label}</Text>
    </View>
  );
}
