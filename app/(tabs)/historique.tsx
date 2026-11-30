import { useCallback, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import { Card } from "../../components/Card";
import { EmptyState } from "../../components/EmptyState";
import { FormatBadge } from "../../components/FormatBadge";
import { PrimaryButton } from "../../components/PrimaryButton";
import { Screen } from "../../components/Screen";
import { formatBadgeLabel } from "../../src/services/format";
import { listerWods } from "../../src/services/storage";
import { colors, fontSizes, spacing } from "../../src/theme";
import type { WodDecode } from "../../src/types";

function dateLisible(iso: string): string {
  const d = new Date(iso);
  return (
    d.toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" }) +
    " · " +
    d.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })
  );
}

export default function Historique() {
  const [wods, setWods] = useState<WodDecode[]>([]);

  useFocusEffect(
    useCallback(() => {
      let actif = true;
      listerWods().then((w) => {
        if (actif) setWods(w);
      });
      return () => {
        actif = false;
      };
    }, []),
  );

  return (
    <Screen>
      <Text style={{ color: colors.text, fontSize: fontSizes.xl, fontWeight: "800", marginBottom: spacing.l }}>
        Historique
      </Text>

      {wods.length === 0 ? (
        <EmptyState
          icon={<Ionicons name="time-outline" size={40} color={colors.textMuted} />}
          titre="Aucun WOD scanné"
          message="Tes WODs décodés apparaîtront ici, consultables même hors-ligne. La sauvegarde cloud avec un compte arrive en V1.1."
          action={
            <PrimaryButton title="Scanner un tableau" onPress={() => router.push("/scan")} />
          }
        />
      ) : (
        <View style={{ gap: spacing.s }}>
          {wods.map((w) => (
            <Pressable key={w.id} onPress={() => router.push(`/wod/${w.id}`)}>
              <Card style={{ padding: spacing.m, gap: spacing.xs }}>
                <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.s }}>
                  <FormatBadge type={w.format.type} label={formatBadgeLabel(w.format.type)} />
                  <Text style={{ color: colors.textMuted, fontSize: fontSizes.xs, marginLeft: "auto" }}>
                    {dateLisible(w.dateScan)}
                  </Text>
                </View>
                <Text style={{ color: colors.text, fontSize: fontSizes.s }} numberOfLines={2}>
                  {w.exercices.map((e) => e.raw).join(" · ")}
                </Text>
                <Text style={{ color: colors.textMuted, fontSize: fontSizes.xs }}>
                  {w.exercices.length} exercice{w.exercices.length > 1 ? "s" : ""}
                  {w.termes.length > 0
                    ? ` · ${w.termes.length} terme${w.termes.length > 1 ? "s" : ""} à vérifier`
                    : ""}
                </Text>
              </Card>
            </Pressable>
          ))}
        </View>
      )}
    </Screen>
  );
}
