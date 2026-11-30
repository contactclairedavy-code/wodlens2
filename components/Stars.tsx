import { Text, View } from "react-native";
import { colors, fontSizes } from "../src/theme";

export function Stars({ valeur, taille = fontSizes.s }: { valeur: number; taille?: number }) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 2 }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Text
          key={i}
          style={{
            fontSize: taille,
            color: i <= valeur ? colors.accent : colors.cardBorder,
          }}
        >
          ★
        </Text>
      ))}
    </View>
  );
}
