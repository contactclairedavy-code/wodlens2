import { useCallback, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router, useFocusEffect, useLocalSearchParams } from "expo-router";
import { Card } from "../../../components/Card";
import { Chip, NiveauChip } from "../../../components/Chip";
import { Disclaimer } from "../../../components/Disclaimer";
import { Screen } from "../../../components/Screen";
import { Stars } from "../../../components/Stars";
import { VideoThumb } from "../../../components/VideoThumb";
import { getProfil, trouverWod } from "../../../src/services/storage";
import { colors, fontSizes, spacing } from "../../../src/theme";
import type { Niveau, WodDecode } from "../../../src/types";

function SectionTitre({ titre }: { titre: string }) {
  return (
    <Text
      style={{
        color: colors.textMuted,
        fontSize: fontSizes.xs,
        fontWeight: "700",
        textTransform: "uppercase",
        letterSpacing: 0.5,
        marginTop: spacing.xl,
        marginBottom: spacing.s,
      }}
    >
      {titre}
    </Text>
  );
}

export default function FicheExercice() {
  const { id, slug } = useLocalSearchParams<{ id: string; slug: string }>();
  const [wod, setWod] = useState<WodDecode | null>(null);
  const [niveau, setNiveau] = useState<Niveau>("débutant");

  useFocusEffect(
    useCallback(() => {
      let actif = true;
      (async () => {
        const w = await trouverWod(id);
        const p = await getProfil();
        if (actif) {
          setWod(w);
          setNiveau(p.niveau);
        }
      })();
      return () => {
        actif = false;
      };
    }, [id]),
  );

  const exercice = wod?.exercices.find(
    (e) => e.slug === slug || e.fiche?.slug === slug,
  );
  const fiche = exercice?.fiche ?? null;

  if (!wod || !exercice) {
    return (
      <Screen>
        <Text style={{ color: colors.textMuted, fontSize: fontSizes.m }}>
          Exercice introuvable dans ce WOD.
        </Text>
        <Pressable onPress={() => router.back()} style={{ marginTop: spacing.l }}>
          <Text style={{ color: colors.accent, fontWeight: "700" }}>Retour au WOD</Text>
        </Pressable>
      </Screen>
    );
  }

  if (!fiche) {
    return (
      <Screen>
        <Card style={{ gap: spacing.s }}>
          <Text style={{ color: colors.text, fontSize: fontSizes.l, fontWeight: "800" }}>
            {exercice.raw}
          </Text>
          <Text style={{ color: colors.warning, fontSize: fontSizes.s, lineHeight: 20 }}>
            Cet exercice n’est pas encore dans notre dictionnaire de fiches. Demande à ton coach
            une démonstration, ou corrige le texte extrait depuis le WOD décodé.
          </Text>
        </Card>
      </Screen>
    );
  }

  const adaptations = [...fiche.adaptations].sort((a, b) => {
    const score = (n: Niveau) => (n === niveau ? 0 : 1);
    return score(a.niveau) - score(b.niveau) || a.ordre - b.ordre;
  });

  const reps =
    exercice.reps !== undefined && exercice.reps !== null
      ? `${typeof exercice.reps === "number" ? exercice.reps : exercice.reps} reps${exercice.charge ? ` · ${exercice.charge}` : ""}`
      : null;

  return (
    <Screen>
      <Card style={{ gap: spacing.s }}>
        <Text style={{ color: colors.accent, fontSize: fontSizes.xs, fontWeight: "700" }}>
          {exercice.raw}
        </Text>
        <Text style={{ color: colors.text, fontSize: fontSizes.xl, fontWeight: "800" }}>
          {fiche.nomFr}
        </Text>
        <Text style={{ color: colors.textMuted, fontSize: fontSizes.s }}>{fiche.nomEn}</Text>
        <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.m }}>
          <Stars valeur={fiche.difficulte} taille={fontSizes.m} />
          <Text style={{ color: colors.textMuted, fontSize: fontSizes.xs }}>
            Difficulté {fiche.difficulte}/5
          </Text>
          {reps ? (
            <Text style={{ color: colors.textMuted, fontSize: fontSizes.xs }}>· {reps}</Text>
          ) : null}
        </View>
      </Card>

      <SectionTitre titre="Explication" />
      <Text style={{ color: colors.text, fontSize: fontSizes.s, lineHeight: 21 }}>
        {fiche.description}
      </Text>

      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing.xs, marginTop: spacing.m }}>
        {fiche.muscles.map((m) => (
          <Chip key={m} label={m} />
        ))}
        {fiche.equipement.map((e) => (
          <Chip key={e} label={e} />
        ))}
      </View>

      {fiche.videos.length > 0 ? (
        <>
          <SectionTitre titre={`Vidéo${fiche.videos.length > 1 ? "s" : ""} (${fiche.videos.length})`} />
          <View style={{ gap: spacing.m }}>
            {fiche.videos.map((v) => (
              <VideoThumb key={v.youtubeId} video={v} />
            ))}
          </View>
        </>
      ) : null}

      <SectionTitre titre={`Adaptations (${adaptations.length})`} />
      <View style={{ gap: spacing.s }}>
        {adaptations.map((a) => (
          <Card
            key={a.nom}
            style={{
              padding: spacing.m,
              gap: spacing.xs,
              borderColor: a.niveau === niveau ? colors.accent : colors.cardBorder,
              borderWidth: a.niveau === niveau ? 2 : 1,
            }}
          >
            <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.s }}>
              <Text style={{ color: colors.text, fontSize: fontSizes.s, fontWeight: "700", flex: 1 }}>
                {a.nom}
              </Text>
              <NiveauChip niveau={a.niveau} />
              {a.niveau === niveau ? (
                <Chip label="ton niveau" couleur={colors.accent} />
              ) : null}
            </View>
            <Text style={{ color: colors.textMuted, fontSize: fontSizes.xs, lineHeight: 17 }}>
              {a.description}
            </Text>
          </Card>
        ))}
      </View>

      <SectionTitre titre={`Erreurs courantes à éviter (${fiche.erreurs.length})`} />
      <Card style={{ padding: spacing.m, gap: spacing.s }}>
        {fiche.erreurs.map((err) => (
          <View key={err} style={{ flexDirection: "row", gap: spacing.s }}>
            <Ionicons name="close-circle" size={18} color={colors.danger} style={{ marginTop: 1 }} />
            <Text style={{ color: colors.text, fontSize: fontSizes.s, flex: 1, lineHeight: 19 }}>
              {err}
            </Text>
          </View>
        ))}
      </Card>

      {fiche.alias.length > 0 ? (
        <>
          <SectionTitre titre="Aussi écrit" />
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing.xs }}>
            {fiche.alias.map((a) => (
              <Pressable key={a} onPress={() => router.push(`/glossaire?q=${encodeURIComponent(a)}`)}>
                <Chip label={a} couleur={colors.accent} />
              </Pressable>
            ))}
          </View>
        </>
      ) : null}

      <Disclaimer />
    </Screen>
  );
}
