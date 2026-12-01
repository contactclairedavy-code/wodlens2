import { useCallback, useState } from "react";
import { Alert, Modal, Pressable, Text, TextInput, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useLocalSearchParams } from "expo-router";
import { Card } from "../../../components/Card";
import { Chip } from "../../../components/Chip";
import { Disclaimer } from "../../../components/Disclaimer";
import { ExerciceCard } from "../../../components/ExerciceCard";
import { FormatBadge } from "../../../components/FormatBadge";
import { Screen } from "../../../components/Screen";
import { enrichirFormat, formatBadgeLabel } from "../../../src/services/format";
import { ajouterFeedback, getProfil, mettreAJourWod, trouverWod } from "../../../src/services/storage";
import { colors, fontSizes, radius, spacing } from "../../../src/theme";
import type { Niveau, WodDecode, WodFormatType } from "../../../src/types";

const FORMATS_MANUELS: WodFormatType[] = ["AMRAP", "EMOM", "FOR_TIME", "RFT"];

export default function WodDecodeScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [wod, setWod] = useState<WodDecode | null>(null);
  const [niveau, setNiveau] = useState<Niveau>("débutant");
  const [correctionOuverte, setCorrectionOuverte] = useState(false);
  const [texte, setTexte] = useState("");
  const [typeChoisi, setTypeChoisi] = useState<WodFormatType | null>(null);
  const [duree, setDuree] = useState("");

  useFocusEffect(
    useCallback(() => {
      let actif = true;
      (async () => {
        const w = await trouverWod(id);
        const p = await getProfil();
        if (actif) {
          setWod(w);
          setNiveau(p.niveau);
          setTexte(w?.texteBrut ?? "");
        }
      })();
      return () => {
        actif = false;
      };
    }, [id]),
  );

  if (!wod) {
    return (
      <Screen>
        <Text style={{ color: colors.textMuted, fontSize: fontSizes.m }}>
          WOD introuvable. Il a peut-être été supprimé de l’historique local.
        </Text>
      </Screen>
    );
  }

  const envoyerCorrection = () => {
    void ajouterFeedback({ wodId: wod.id, texteBrut: texte, date: new Date().toISOString() });
    setCorrectionOuverte(false);
    Alert.alert("Merci !", "Ta correction nous aide à améliorer la reconnaissance.");
  };

  const confiancePct = Math.round(wod.confianceMoyenne * 100);

  const appliquerFormat = (type: WodFormatType, duration?: number) => {
    const maj: WodDecode = { ...wod, format: enrichirFormat({ type, duration }) };
    setWod(maj);
    setTypeChoisi(null);
    setDuree("");
    void mettreAJourWod(maj);
  };

  return (
    <Screen>
      <Card style={{ gap: spacing.s }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.s, flexWrap: "wrap" }}>
          <FormatBadge type={wod.format.type} label={formatBadgeLabel(wod.format.type)} />
          <Chip
            label={wod.source === "api" ? "Décodé par IA" : "Mode démo (backend IA indisponible)"}
            couleur={wod.source === "api" ? colors.success : colors.warning}
          />
          <Text style={{ color: colors.textMuted, fontSize: fontSizes.xs }}>
            Confiance {confiancePct}%
          </Text>
        </View>
        <Text style={{ color: colors.text, fontSize: fontSizes.l, fontWeight: "700", lineHeight: 30 }}>
          {wod.format.description}
        </Text>
      </Card>

      {wod.format.type === "AUTRE" ? (
        <Card style={{ marginTop: spacing.l, gap: spacing.s }}>
          <Text style={{ color: colors.warning, fontSize: fontSizes.s, fontWeight: "700" }}>
            Format non détecté sur la photo
          </Text>
          <Text style={{ color: colors.textMuted, fontSize: fontSizes.xs, lineHeight: 18 }}>
            Le tableau n’indiquait pas le format : choisis-le manuellement.
          </Text>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing.xs }}>
            {FORMATS_MANUELS.map((t) => (
              <Pressable key={t} onPress={() => setTypeChoisi(t)}>
                <Chip
                  label={formatBadgeLabel(t)}
                  couleur={typeChoisi === t ? colors.accent : undefined}
                />
              </Pressable>
            ))}
          </View>
          {typeChoisi !== null ? (
            <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.s }}>
              {typeChoisi === "AMRAP" || typeChoisi === "EMOM" ? (
                <>
                  <Text style={{ color: colors.textMuted, fontSize: fontSizes.xs }}>
                    Durée (min) :
                  </Text>
                  <TextInput
                    value={duree}
                    onChangeText={setDuree}
                    keyboardType="number-pad"
                    placeholder="40"
                    placeholderTextColor={colors.textMuted}
                    style={{
                      backgroundColor: colors.bgElevated,
                      borderColor: colors.cardBorder,
                      borderWidth: 1,
                      borderRadius: radius.s,
                      color: colors.text,
                      fontSize: fontSizes.s,
                      paddingHorizontal: spacing.m,
                      paddingVertical: spacing.xs,
                      minWidth: 70,
                    }}
                  />
                </>
              ) : null}
              <Pressable
                onPress={() =>
                  appliquerFormat(typeChoisi, duree ? Number(duree) : undefined)
                }
                style={{
                  backgroundColor: colors.accent,
                  borderRadius: radius.m,
                  paddingHorizontal: spacing.m,
                  paddingVertical: spacing.xs,
                }}
              >
                <Text style={{ color: "#0B0D12", fontWeight: "700", fontSize: fontSizes.xs }}>
                  Appliquer {formatBadgeLabel(typeChoisi)}
                  {duree ? ` ${duree} min` : ""}
                </Text>
              </Pressable>
            </View>
          ) : null}
        </Card>
      ) : null}

      {wod.termes.length > 0 ? (
        <View
          style={{
            marginTop: spacing.l,
            backgroundColor: "rgba(251,191,36,0.08)",
            borderColor: "rgba(251,191,36,0.4)",
            borderWidth: 1,
            borderRadius: radius.l,
            padding: spacing.m,
            gap: spacing.s,
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.s }}>
            <Ionicons name="alert-circle-outline" size={18} color={colors.warning} />
            <Text style={{ color: colors.warning, fontSize: fontSizes.s, fontWeight: "700" }}>
              {wod.termes.length} terme{wod.termes.length > 1 ? "s" : ""} à vérifier
            </Text>
          </View>
          {wod.termes.map((t) => (
            <Text key={t.raw} style={{ color: colors.text, fontSize: fontSizes.s }}>
              « {t.raw} » {t.signification ? `→ ${t.signification}` : "— signification inconnue"}
            </Text>
          ))}
          <Pressable onPress={() => setCorrectionOuverte(true)}>
            <Text style={{ color: colors.accent, fontSize: fontSizes.s, fontWeight: "700" }}>
              Aidez-nous à corriger →
            </Text>
          </Pressable>
        </View>
      ) : null}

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
        Exercices ({wod.exercices.length})
      </Text>

      <View style={{ gap: spacing.m }}>
        {wod.exercices.map((e) => (
          <ExerciceCard key={e.slug + e.raw} wodId={wod.id} exercice={e} niveauProfil={niveau} />
        ))}
      </View>

      {wod.confianceMoyenne < 0.8 ? (
        <View style={{ marginTop: spacing.l }}>
          <Chip label="Confiance faible : relis le tableau avant de t'entraîner" couleur={colors.warning} />
        </View>
      ) : null}

      <Disclaimer />

      <Modal
        visible={correctionOuverte}
        transparent
        animationType="slide"
        onRequestClose={() => setCorrectionOuverte(false)}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.6)",
            justifyContent: "flex-end",
          }}
        >
          <View
            style={{
              backgroundColor: colors.bgElevated,
              borderTopLeftRadius: radius.xl,
              borderTopRightRadius: radius.xl,
              padding: spacing.xl,
              gap: spacing.m,
            }}
          >
            <Text style={{ color: colors.text, fontSize: fontSizes.l, fontWeight: "800" }}>
              Corriger le texte extrait
            </Text>
            <Text style={{ color: colors.textMuted, fontSize: fontSizes.s, lineHeight: 23 }}>
              Recopie le tableau tel qu’il est écrit, pour nous aider à améliorer la lecture.
            </Text>
            <TextInput
              value={texte}
              onChangeText={setTexte}
              multiline
              style={{
                backgroundColor: colors.card,
                borderColor: colors.cardBorder,
                borderWidth: 1,
                borderRadius: radius.m,
                color: colors.text,
                fontSize: fontSizes.s,
                padding: spacing.m,
                minHeight: 140,
                textAlignVertical: "top",
              }}
            />
            <Pressable
              onPress={envoyerCorrection}
              style={{
                backgroundColor: colors.accent,
                borderRadius: radius.l,
                paddingVertical: spacing.m,
                alignItems: "center",
              }}
            >
              <Text style={{ color: "#0B0D12", fontWeight: "700", fontSize: fontSizes.m }}>
                Envoyer la correction
              </Text>
            </Pressable>
            <Pressable
              onPress={() => setCorrectionOuverte(false)}
              style={{ alignItems: "center", paddingVertical: spacing.s }}
            >
              <Text style={{ color: colors.textMuted, fontWeight: "600" }}>Annuler</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </Screen>
  );
}
