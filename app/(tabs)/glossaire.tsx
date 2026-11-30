import { useMemo, useState } from "react";
import { Text, View } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { Card } from "../../components/Card";
import { SearchBar } from "../../components/SearchBar";
import { Screen } from "../../components/Screen";
import { TERRMES } from "../../src/data/termes";
import { rechercherTermes } from "../../src/services/dictionary";
import { colors, fontSizes, spacing } from "../../src/theme";

export default function Glossaire() {
  const params = useLocalSearchParams<{ q?: string }>();
  const [query, setQuery] = useState(params.q ?? "");

  const resultats = useMemo(() => rechercherTermes(query), [query]);

  return (
    <Screen>
      <Text style={{ color: colors.text, fontSize: fontSizes.xl, fontWeight: "800", marginBottom: spacing.s }}>
        Glossaire
      </Text>
      <Text style={{ color: colors.textMuted, fontSize: fontSizes.s, marginBottom: spacing.l }}>
        {TERRMES.length} termes et abréviations CrossFit expliqués en français. Consultable hors-ligne.
      </Text>

      <SearchBar
        valeur={query}
        onChange={setQuery}
        placeholder="Rechercher : AMRAP, T2B, HSPU…"
      />

      <Text style={{ color: colors.textMuted, fontSize: fontSizes.xs, marginVertical: spacing.m }}>
        {resultats.length} résultat{resultats.length > 1 ? "s" : ""}
      </Text>

      <View style={{ gap: spacing.s }}>
        {resultats.map((t) => (
          <Card key={t.abrev} style={{ padding: spacing.m, gap: spacing.xs }}>
            <Text style={{ color: colors.accent, fontSize: fontSizes.m, fontWeight: "800" }}>
              {t.abrev}
            </Text>
            <Text style={{ color: colors.text, fontSize: fontSizes.s, lineHeight: 20 }}>
              {t.signification}
            </Text>
            {t.note ? (
              <Text style={{ color: colors.textMuted, fontSize: fontSizes.xs }}>{t.note}</Text>
            ) : null}
          </Card>
        ))}
        {resultats.length === 0 ? (
          <Text style={{ color: colors.textMuted, fontSize: fontSizes.s, textAlign: "center", marginTop: spacing.xl }}>
            Aucun terme trouvé pour « {query} ».
          </Text>
        ) : null}
      </View>
    </Screen>
  );
}
