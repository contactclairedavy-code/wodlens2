import { useCallback, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "expo-router";
import { Card } from "../../components/Card";
import { Disclaimer } from "../../components/Disclaimer";
import { Screen } from "../../components/Screen";
import { getProfil, setProfil } from "../../src/services/storage";
import { useTextSize } from "../../src/textSize";
import { colors, fontSizes, radius, spacing } from "../../src/theme";
import type { Niveau, TailleTexte } from "../../src/types";

const NIVEAUX: { valeur: Niveau; desc: string }[] = [
  { valeur: "débutant", desc: "0-6 mois de pratique. Adaptations les plus accessibles affichées en premier." },
  { valeur: "intermédiaire", desc: "6-24 mois. Adaptations intermédiaires privilégiées." },
  { valeur: "confirmé", desc: "24 mois et +. Toutes les adaptations, versions avancées en premier." },
];

const TAILLES: { valeur: TailleTexte; label: string; desc: string }[] = [
  { valeur: "petit", label: "Petit", desc: "Texte compact (-12%)." },
  { valeur: "normal", label: "Normal", desc: "Taille standard de l'app." },
  { valeur: "grand", label: "Grand", desc: "Texte agrandi (+18%) pour plus de confort de lecture." },
];

export default function Profil() {
  const [niveau, setNiveau] = useState<Niveau>("débutant");
  const { taille, setTaille } = useTextSize();

  useFocusEffect(
    useCallback(() => {
      getProfil().then((p) => setNiveau(p.niveau));
    }, []),
  );

  const choisir = (n: Niveau) => {
    setNiveau(n);
    void setProfil({ niveau: n, tailleTexte: taille });
  };

  return (
    <Screen>
      <Text style={{ color: colors.text, fontSize: fontSizes.xl, fontWeight: "800", marginBottom: spacing.l }}>
        Profil
      </Text>

      <Text
        style={{
          color: colors.textMuted,
          fontSize: fontSizes.xs,
          fontWeight: "700",
          textTransform: "uppercase",
          letterSpacing: 0.5,
          marginBottom: spacing.s,
        }}
      >
        Mon niveau
      </Text>
      <View style={{ gap: spacing.s, marginBottom: spacing.xl }}>
        {NIVEAUX.map((n) => (
          <Pressable key={n.valeur} onPress={() => choisir(n.valeur)}>
            <Card
              style={{
                padding: spacing.m,
                borderColor: niveau === n.valeur ? colors.accent : colors.cardBorder,
                borderWidth: niveau === n.valeur ? 2 : 1,
                flexDirection: "row",
                alignItems: "center",
                gap: spacing.m,
              }}
            >
              <Ionicons
                name={niveau === n.valeur ? "radio-button-on" : "radio-button-off"}
                size={22}
                color={niveau === n.valeur ? colors.accent : colors.textMuted}
              />
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={{ color: colors.text, fontSize: fontSizes.m, fontWeight: "700", textTransform: "capitalize" }}>
                  {n.valeur}
                </Text>
                <Text style={{ color: colors.textMuted, fontSize: fontSizes.xs, lineHeight: 18 }}>
                  {n.desc}
                </Text>
              </View>
            </Card>
          </Pressable>
        ))}
      </View>

      <Text
        style={{
          color: colors.textMuted,
          fontSize: fontSizes.xs,
          fontWeight: "700",
          textTransform: "uppercase",
          letterSpacing: 0.5,
          marginBottom: spacing.s,
        }}
      >
        Taille du texte
      </Text>
      <View style={{ gap: spacing.s, marginBottom: spacing.xl }}>
        {TAILLES.map((t) => (
          <Pressable key={t.valeur} onPress={() => setTaille(t.valeur)}>
            <Card
              style={{
                padding: spacing.m,
                borderColor: taille === t.valeur ? colors.accent : colors.cardBorder,
                borderWidth: taille === t.valeur ? 2 : 1,
                flexDirection: "row",
                alignItems: "center",
                gap: spacing.m,
              }}
            >
              <Ionicons
                name={taille === t.valeur ? "radio-button-on" : "radio-button-off"}
                size={22}
                color={taille === t.valeur ? colors.accent : colors.textMuted}
              />
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={{ color: colors.text, fontSize: fontSizes.m, fontWeight: "700" }}>
                  {t.label}
                </Text>
                <Text style={{ color: colors.textMuted, fontSize: fontSizes.xs, lineHeight: 18 }}>
                  {t.desc}
                </Text>
              </View>
              <Text style={{ color: colors.textMuted, fontSize: fontSizes.l, fontWeight: "800" }}>
                Aa
              </Text>
            </Card>
          </Pressable>
        ))}
      </View>

      <Text
        style={{
          color: colors.textMuted,
          fontSize: fontSizes.xs,
          fontWeight: "700",
          textTransform: "uppercase",
          letterSpacing: 0.5,
          marginBottom: spacing.s,
        }}
      >
        Compte
      </Text>
      <Card style={{ padding: spacing.m, flexDirection: "row", gap: spacing.m, alignItems: "center", marginBottom: spacing.xl }}>
        <Ionicons name="cloud-offline-outline" size={22} color={colors.textMuted} />
        <Text style={{ color: colors.textMuted, fontSize: fontSizes.s, flex: 1, lineHeight: 22 }}>
          Aucun compte requis pour décoder. La création de compte (historique cloud, favoris)
          arrive en V1.1.
        </Text>
      </Card>

      <Text
        style={{
          color: colors.textMuted,
          fontSize: fontSizes.xs,
          fontWeight: "700",
          textTransform: "uppercase",
          letterSpacing: 0.5,
          marginBottom: spacing.s,
        }}
      >
        Hors-ligne
      </Text>
      <Card style={{ padding: spacing.m, flexDirection: "row", gap: spacing.m, alignItems: "center", borderRadius: radius.m }}>
        <Ionicons name="checkmark-circle" size={22} color={colors.success} />
        <Text style={{ color: colors.textMuted, fontSize: fontSizes.s, flex: 1, lineHeight: 22 }}>
          Le glossaire (150+ termes) et les fiches exercices sont embarqués dans l’app et
          consultables sans réseau.
        </Text>
      </Card>

      <Disclaimer />
      <Text style={{ color: colors.textMuted, fontSize: fontSizes.xs, textAlign: "center", marginTop: spacing.l }}>
        WODLens v1.0.0 — Novembre 2026
      </Text>
    </Screen>
  );
}
