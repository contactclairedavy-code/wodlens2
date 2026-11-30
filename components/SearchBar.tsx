import { Ionicons } from "@expo/vector-icons";
import { TextInput, View } from "react-native";
import { colors, fontSizes, radius, spacing } from "../src/theme";

export function SearchBar({
  valeur,
  onChange,
  placeholder,
}: {
  valeur: string;
  onChange: (v: string) => void;
  placeholder: string;
}) {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.s,
        backgroundColor: colors.card,
        borderColor: colors.cardBorder,
        borderWidth: 1,
        borderRadius: radius.l,
        paddingHorizontal: spacing.m,
      }}
    >
      <Ionicons name="search" size={18} color={colors.textMuted} />
      <TextInput
        value={valeur}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        style={{ flex: 1, color: colors.text, fontSize: fontSizes.m, paddingVertical: spacing.m }}
        autoCapitalize="none"
        autoCorrect={false}
      />
      {valeur.length > 0 ? (
        <Ionicons
          name="close-circle"
          size={18}
          color={colors.textMuted}
          onPress={() => onChange("")}
        />
      ) : null}
    </View>
  );
}
