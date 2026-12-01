import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { TextSizeProvider } from "../src/textSize";
import { colors } from "../src/theme";

export default function RootLayout() {
  return (
    <TextSizeProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.bg },
          headerTintColor: colors.text,
          headerTitleStyle: { fontWeight: "700" },
          contentStyle: { backgroundColor: colors.bg },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="scan"
          options={{ title: "Scanner le tableau", presentation: "modal" }}
        />
        <Stack.Screen
          name="analyse/[id]"
          options={{ title: "Analyse en cours", headerBackVisible: false, presentation: "card" }}
        />
        <Stack.Screen
          name="wod/[id]/index"
          options={{ title: "WOD décodé", presentation: "card" }}
        />
        <Stack.Screen name="wod/[id]/[slug]" options={{ title: "Exercice" }} />
      </Stack>
    </TextSizeProvider>
  );
}
