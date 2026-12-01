import { useRef, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { CameraView, useCameraPermissions } from "expo-camera";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { nouveauSessionId } from "../src/services/decode";
import { colors, fontSizes, spacing } from "../src/theme";

export default function Scan() {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);
  const [facing, setFacing] = useState<"back" | "front">("back");
  const [enCours, setEnCours] = useState(false);
  const insets = useSafeAreaInsets();

  const allerAnalyse = (photo: string) => {
    const sessionId = nouveauSessionId();
    router.push({
      pathname: "/analyse/[id]",
      params: { id: sessionId, photo },
    });
  };

  const prendrePhoto = async () => {
    if (enCours) return;
    setEnCours(true);
    try {
      const photo = await cameraRef.current?.takePictureAsync({ quality: 0.7 });
      if (photo?.uri) allerAnalyse(photo.uri);
    } finally {
      setEnCours(false);
    }
  };

  const importerGalerie = async () => {
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      quality: 0.8,
    });
    if (!res.canceled && res.assets[0]) allerAnalyse(res.assets[0].uri);
  };

  if (!permission) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.bg, justifyContent: "center", padding: spacing.xl }}>
        <Text style={{ color: colors.textMuted }}>Chargement de la caméra…</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: colors.bg,
          justifyContent: "center",
          alignItems: "center",
          gap: spacing.l,
          padding: spacing.xl,
        }}
      >
        <Ionicons name="camera-outline" size={56} color={colors.accent} />
        <Text style={{ color: colors.text, fontSize: fontSizes.l, fontWeight: "700", textAlign: "center" }}>
          Accorde l’accès à la caméra
        </Text>
        <Text style={{ color: colors.textMuted, fontSize: fontSizes.s, textAlign: "center", lineHeight: 23 }}>
          WODLens a besoin de la caméra pour photographier le tableau du WOD. Tu peux aussi
          importer une photo depuis la galerie.
        </Text>
        <Pressable
          onPress={requestPermission}
          style={{
            backgroundColor: colors.accent,
            borderRadius: 16,
            paddingVertical: spacing.m,
            paddingHorizontal: spacing.xl,
          }}
        >
          <Text style={{ color: "#0B0D12", fontWeight: "700", fontSize: fontSizes.m }}>
            Autoriser la caméra
          </Text>
        </Pressable>
        <Pressable onPress={importerGalerie}>
          <Text style={{ color: colors.accent, fontWeight: "700" }}>Importer depuis la galerie</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#000" }}>
      <CameraView ref={cameraRef} style={{ flex: 1 }} facing={facing}>
        <View
          style={{
            position: "absolute",
            top: insets.top + spacing.l,
            left: 0,
            right: 0,
            alignItems: "center",
          }}
        >
          <View
            style={{
              backgroundColor: "rgba(11,13,18,0.7)",
              borderRadius: 999,
              paddingHorizontal: spacing.l,
              paddingVertical: spacing.s,
            }}
          >
            <Text style={{ color: colors.text, fontSize: fontSizes.s, fontWeight: "600" }}>
              Cadre le tableau du WOD en entier
            </Text>
          </View>
        </View>

        <View
          style={{
            position: "absolute",
            bottom: insets.bottom + spacing.xl,
            left: 0,
            right: 0,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-around",
          }}
        >
          <Pressable
            onPress={importerGalerie}
            style={{
              width: 52,
              height: 52,
              borderRadius: 26,
              backgroundColor: "rgba(255,255,255,0.15)",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Ionicons name="images" size={24} color="#fff" />
          </Pressable>

          <Pressable
            onPress={prendrePhoto}
            disabled={enCours}
            style={{
              width: 76,
              height: 76,
              borderRadius: 38,
              borderWidth: 5,
              borderColor: "#fff",
              backgroundColor: enCours ? colors.textMuted : colors.accent,
            }}
          />

          <Pressable
            onPress={() => setFacing((f) => (f === "back" ? "front" : "back"))}
            style={{
              width: 52,
              height: 52,
              borderRadius: 26,
              backgroundColor: "rgba(255,255,255,0.15)",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Ionicons name="camera-reverse" size={24} color="#fff" />
          </Pressable>
        </View>
      </CameraView>
    </View>
  );
}
