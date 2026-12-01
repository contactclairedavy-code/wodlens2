import { useCallback, useState } from "react";
import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { router, useFocusEffect } from "expo-router";
import { Card } from "../../components/Card";
import { Disclaimer } from "../../components/Disclaimer";
import { EmptyState } from "../../components/EmptyState";
import { FormatBadge } from "../../components/FormatBadge";
import { PrimaryButton } from "../../components/PrimaryButton";
import { Screen } from "../../components/Screen";
import { MOCK_WOD_JSON } from "../../src/data/mockWod";
import { enrichirWod, nouveauSessionId } from "../../src/services/decode";
import { formatBadgeLabel } from "../../src/services/format";
import { estSeed, listerWods, marquerSeed, sauvegarderWod } from "../../src/services/storage";
import { colors, fontSizes, spacing } from "../../src/theme";
import type { WodDecode } from "../../src/types";

function dateLisible(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("fr-FR", { day: "numeric", month: "short" }) +
    " · " +
    d.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
}

export default function Accueil() {
  const [recents, setRecents] = useState<WodDecode[]>([]);

  useFocusEffect(
    useCallback(() => {
      let actif = true;
      (async () => {
        if (!(await estSeed())) {
          const exemple = enrichirWod(MOCK_WOD_JSON, {
            id: "exemple",
            dateScan: new Date().toISOString(),
            photoUri: null,
            source: "mock",
          });
          await marquerSeed();
          await sauvegarderWod(exemple);
        }
        const wods = await listerWods();
        if (actif) setRecents(wods.slice(0, 3));
      })();
      return () => {
        actif = false;
      };
    }, []),
  );

  const importerGalerie = async () => {
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      quality: 0.8,
    });
    if (!res.canceled && res.assets[0]) {
      const sessionId = nouveauSessionId();
      router.push({
        pathname: "/analyse/[id]",
        params: { id: sessionId, photo: res.assets[0].uri },
      });
    }
  };

  return (
    <Screen>
      <View style={{ gap: spacing.xs, marginBottom: spacing.xl }}>
        <Text style={{ color: colors.accent, fontSize: fontSizes.s, fontWeight: "800", letterSpacing: 1 }}>
          WODLENS
        </Text>
        <Text style={{ color: colors.text, fontSize: fontSizes.xxl, fontWeight: "800", lineHeight: 44 }}>
          Décode le tableau{"\n"}du WOD.
        </Text>
        <Text style={{ color: colors.textMuted, fontSize: fontSizes.m, lineHeight: 25, marginTop: spacing.s }}>
          Photographie le tableau de ta box : on t’explique le format, chaque exercice, avec des
          vidéos et des adaptations à ton niveau.
        </Text>
      </View>

      <PrimaryButton
        title="Photographier le tableau"
        icon={<Ionicons name="camera" size={20} color="#0B0D12" />}
        onPress={() => router.push("/scan")}
      />
      <PrimaryButton
        title="Importer depuis la galerie"
        variant="secondary"
        icon={<Ionicons name="images" size={20} color={colors.text} />}
        onPress={importerGalerie}
        style={{ marginTop: spacing.m }}
      />

      <Text
        style={{
          color: colors.textMuted,
          fontSize: fontSizes.xs,
          fontWeight: "700",
          textTransform: "uppercase",
          letterSpacing: 0.5,
          marginTop: spacing.xxl,
          marginBottom: spacing.s,
        }}
      >
        Récents
      </Text>

      {recents.length === 0 ? (
        <EmptyState
          icon={<Ionicons name="scan-outline" size={40} color={colors.textMuted} />}
          titre="Aucun scan pour l'instant"
          message="Prends une photo du tableau du WOD pour commencer. Le décodage prend moins de 10 secondes."
        />
      ) : (
        <View style={{ gap: spacing.s }}>
          {recents.map((w) => (
            <Card
              key={w.id}
              style={{ padding: spacing.m, gap: spacing.xs }}
            >
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: spacing.s }}
              >
                <FormatBadge type={w.format.type} label={formatBadgeLabel(w.format.type)} />
                <Text style={{ color: colors.textMuted, fontSize: fontSizes.xs, marginLeft: "auto" }}>
                  {dateLisible(w.dateScan)}
                </Text>
              </View>
              <Text
                style={{ color: colors.text, fontSize: fontSizes.s, fontWeight: "600" }}
                onPress={() => router.push(`/wod/${w.id}`)}
              >
                {w.exercices.map((e) => e.raw).join(" · ")}
              </Text>
              <Text
                style={{ color: colors.accent, fontSize: fontSizes.xs, fontWeight: "700" }}
                onPress={() => router.push(`/wod/${w.id}`)}
              >
                Voir le WOD décodé →
              </Text>
            </Card>
          ))}
        </View>
      )}

      <Disclaimer />
    </Screen>
  );
}
