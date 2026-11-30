import { useState } from "react";
import { Image, Pressable, Text, View } from "react-native";
import * as WebBrowser from "expo-web-browser";
import { Ionicons } from "@expo/vector-icons";
import { colors, fontSizes, radius, spacing } from "../src/theme";
import { dureeFormatee } from "../src/services/format";
import type { Video } from "../src/types";

export function ouvrirVideo(youtubeId: string): void {
  void WebBrowser.openBrowserAsync(`https://www.youtube.com/watch?v=${youtubeId}`);
}

export function VideoThumb({ video }: { video: Video }) {
  const [erreur, setErreur] = useState(false);
  const uri = `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`;
  return (
    <Pressable
      onPress={() => ouvrirVideo(video.youtubeId)}
      style={{
        borderRadius: radius.m,
        overflow: "hidden",
        backgroundColor: colors.bgElevated,
        borderWidth: 1,
        borderColor: colors.cardBorder,
      }}
    >
      <View style={{ aspectRatio: 16 / 9, justifyContent: "center", alignItems: "center" }}>
        {!erreur ? (
          <Image
            source={{ uri }}
            onError={() => setErreur(true)}
            style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}
            resizeMode="cover"
          />
        ) : null}
        <View
          style={{
            width: 52,
            height: 52,
            borderRadius: 26,
            backgroundColor: "rgba(255,106,26,0.92)",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Ionicons name="play" size={24} color="#0B0D12" style={{ marginLeft: 3 }} />
        </View>
      </View>
      <View style={{ padding: spacing.s, gap: 2 }}>
        <Text
          numberOfLines={2}
          style={{ color: colors.text, fontSize: fontSizes.s, fontWeight: "600" }}
        >
          {video.titre}
        </Text>
        <View style={{ flexDirection: "row", gap: spacing.s }}>
          <Text style={{ color: colors.textMuted, fontSize: fontSizes.xs }}>{video.chaine}</Text>
          <Text style={{ color: colors.textMuted, fontSize: fontSizes.xs }}>
            {dureeFormatee(video.dureeS)}
          </Text>
          <Text style={{ color: colors.textMuted, fontSize: fontSizes.xs }}>
            {video.langue === "FR" ? "FR" : "EN"}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}
