import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Card } from "./Card";
import { Stars } from "./Stars";
import { Chip, NiveauChip } from "./Chip";
import { VideoThumb } from "./VideoThumb";
import { colors, fontSizes, spacing } from "../src/theme";
import type { ExerciceDecode, Niveau } from "../src/types";

function repsLabel(ex: ExerciceDecode): string {
  if (ex.reps === undefined || ex.reps === null) return "";
  const r = typeof ex.reps === "number" ? `${ex.reps}` : ex.reps;
  const c = ex.charge ? ` · ${ex.charge}` : "";
  return `${r} reps${c}`;
}

export function ExerciceCard({
  wodId,
  exercice,
  niveauProfil,
}: {
  wodId: string;
  exercice: ExerciceDecode;
  niveauProfil: Niveau;
}) {
  const [ouvert, setOuvert] = useState(false);
  const fiche = exercice.fiche;

  const adaptationsTriees = fiche
    ? [...fiche.adaptations].sort((a, b) => {
        const score = (n: Niveau) => (n === niveauProfil ? 0 : 1);
        return score(a.niveau) - score(b.niveau) || a.ordre - b.ordre;
      })
    : [];

  return (
    <Card style={{ padding: spacing.l }}>
      <Pressable
        onPress={() => setOuvert((o) => !o)}
        style={{ flexDirection: "row", alignItems: "center", gap: spacing.m }}
      >
        <View style={{ flex: 1, gap: spacing.xs }}>
          <Text style={{ color: colors.accent, fontSize: fontSizes.xs, fontWeight: "700" }}>
            {exercice.raw}
          </Text>
          <Text style={{ color: colors.text, fontSize: fontSizes.m, fontWeight: "700" }}>
            {fiche ? fiche.nomFr : exercice.slug}
            {fiche ? (
              <Text style={{ color: colors.textMuted, fontWeight: "400" }}>
                {" "}
                · {fiche.nomEn}
              </Text>
            ) : null}
          </Text>
          <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.m }}>
            {repsLabel(exercice) ? (
              <Text style={{ color: colors.textMuted, fontSize: fontSizes.xs }}>
                {repsLabel(exercice)}
              </Text>
            ) : null}
            {fiche ? <Stars valeur={fiche.difficulte} /> : null}
            {exercice.confiance < 0.8 ? (
              <Chip label="à vérifier" couleur={colors.warning} />
            ) : null}
          </View>
        </View>
        <Ionicons
          name={ouvert ? "chevron-up" : "chevron-down"}
          size={20}
          color={colors.textMuted}
        />
      </Pressable>

      {ouvert ? (
        <View style={{ marginTop: spacing.l, gap: spacing.m }}>
          {fiche ? (
            <>
              <Text style={{ color: colors.text, fontSize: fontSizes.s, lineHeight: 23 }}>
                {fiche.description}
              </Text>
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing.xs }}>
                {fiche.muscles.map((m) => (
                  <Chip key={m} label={m} />
                ))}
                {fiche.equipement.map((e) => (
                  <Chip key={e} label={e} />
                ))}
              </View>
              {fiche.videos[0] ? <VideoThumb video={fiche.videos[0]} /> : null}
              <View style={{ gap: spacing.xs }}>
                <Text
                  style={{
                    color: colors.textMuted,
                    fontSize: fontSizes.xs,
                    fontWeight: "700",
                    textTransform: "uppercase",
                    letterSpacing: 0.5,
                  }}
                >
                  Adaptations ({adaptationsTriees.length})
                </Text>
                {adaptationsTriees.slice(0, 2).map((a) => (
                  <View
                    key={a.nom}
                    style={{
                      backgroundColor: colors.bgElevated,
                      borderRadius: 8,
                      padding: spacing.s,
                      gap: 2,
                    }}
                  >
                    <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.s }}>
                      <Text style={{ color: colors.text, fontSize: fontSizes.s, fontWeight: "600", flex: 1 }}>
                        {a.nom}
                      </Text>
                      <NiveauChip niveau={a.niveau} />
                    </View>
                    <Text style={{ color: colors.textMuted, fontSize: fontSizes.xs, lineHeight: 18 }}>
                      {a.description}
                    </Text>
                  </View>
                ))}
              </View>
              <Pressable
                onPress={() =>
                  router.push(`/wod/${wodId}/${fiche.slug}` as never)
                }
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: spacing.xs,
                  paddingVertical: spacing.s,
                }}
              >
                <Text style={{ color: colors.accent, fontSize: fontSizes.s, fontWeight: "700" }}>
                  Fiche complète (vidéo, adaptations, erreurs)
                </Text>
                <Ionicons name="arrow-forward" size={16} color={colors.accent} />
              </Pressable>
            </>
          ) : (
            <Text style={{ color: colors.warning, fontSize: fontSizes.s }}>
              Exercice non reconnu : « {exercice.raw} ». Vérifie le texte sur le tableau et
              dis-le à ton coach.
            </Text>
          )}
        </View>
      ) : null}
    </Card>
  );
}
