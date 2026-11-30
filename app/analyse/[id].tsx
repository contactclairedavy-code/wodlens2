import { useEffect, useRef, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { PrimaryButton } from "../../components/PrimaryButton";
import { Screen } from "../../components/Screen";
import { ETAPES_ANALYSE, ErreurDecodage, runPipeline, type EtapeAnalyse } from "../../src/services/decode";
import { colors, fontSizes, radius, spacing } from "../../src/theme";

export default function Analyse() {
  const { photo } = useLocalSearchParams<{ id: string; photo?: string }>();
  const [index, setIndex] = useState(0);
  const [erreur, setErreur] = useState<string | null>(null);
  const lanceRef = useRef(false);

  const lancer = async () => {
    setErreur(null);
    setIndex(0);
    try {
      const wod = await runPipeline(photo ?? "", (_e: EtapeAnalyse, i: number) => setIndex(i + 1));
      router.replace(`/wod/${wod.id}`);
    } catch (e) {
      setErreur(
        e instanceof ErreurDecodage
          ? e.message
          : "Impossible de décoder cette photo. Réessaie avec un meilleur éclairage.",
      );
    }
  };

  useEffect(() => {
    if (lanceRef.current) return;
    lanceRef.current = true;
    void lancer();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const progression = Math.min(1, index / ETAPES_ANALYSE.length);

  return (
    <Screen>
      <View style={{ flex: 1, justifyContent: "center", gap: spacing.xl }}>
        <View style={{ gap: spacing.s }}>
          <Text style={{ color: colors.text, fontSize: fontSizes.xl, fontWeight: "800", textAlign: "center" }}>
            {erreur ? "Échec de l'analyse" : "Décodage du tableau…"}
          </Text>
          <Text style={{ color: colors.textMuted, fontSize: fontSizes.s, textAlign: "center" }}>
            {erreur ?? "Cela prend quelques secondes."}
          </Text>
        </View>

        {!erreur ? (
          <>
            <View
              style={{
                height: 8,
                borderRadius: 999,
                backgroundColor: colors.card,
                overflow: "hidden",
              }}
            >
              <View
                style={{
                  height: "100%",
                  width: `${progression * 100}%`,
                  backgroundColor: colors.accent,
                  borderRadius: 999,
                }}
              />
            </View>
            <View style={{ gap: spacing.m, marginTop: spacing.l }}>
              {ETAPES_ANALYSE.map((etape, i) => {
                const fait = index > i;
                const courant = index === i + 1 || (index === 0 && i === 0);
                return (
                  <View
                    key={etape.id}
                    style={{ flexDirection: "row", alignItems: "center", gap: spacing.m }}
                  >
                    {fait ? (
                      <Ionicons name="checkmark-circle" size={24} color={colors.success} />
                    ) : courant ? (
                      <Ionicons name="ellipse" size={24} color={colors.accent} />
                    ) : (
                      <Ionicons name="ellipse-outline" size={24} color={colors.cardBorder} />
                    )}
                    <Text
                      style={{
                        fontSize: fontSizes.m,
                        fontWeight: fait || courant ? "700" : "400",
                        color: fait || courant ? colors.text : colors.textMuted,
                      }}
                    >
                      {etape.label}
                    </Text>
                  </View>
                );
              })}
            </View>
          </>
        ) : (
          <View style={{ gap: spacing.m }}>
            <PrimaryButton title="Réessayer" onPress={() => void lancer()} />
            <Pressable
              onPress={() => router.back()}
              style={{
                alignSelf: "center",
                paddingVertical: spacing.s,
                paddingHorizontal: spacing.l,
                borderRadius: radius.l,
                borderWidth: 1,
                borderColor: colors.cardBorder,
              }}
            >
              <Text style={{ color: colors.text, fontWeight: "600" }}>Retour</Text>
            </Pressable>
          </View>
        )}
      </View>
    </Screen>
  );
}
