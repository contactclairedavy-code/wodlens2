// Test direct du backend de décodage depuis le PC (sans téléphone).
// Usage : node server/test-decode.mjs <chemin-de-la-photo> [port]
// Exemple : node server/test-decode.mjs "C:\Users\claire\Bureau\tableau.jpg"
import { readFileSync, writeFileSync } from "node:fs";

const [img, port = "3000"] = process.argv.slice(2);
if (!img) {
  console.error("Usage: node server/test-decode.mjs <chemin-image> [port]");
  process.exit(1);
}

const mime = img.toLowerCase().endsWith(".png") ? "image/png" : "image/jpeg";
const base64 = readFileSync(img).toString("base64");
console.log(`POST http://127.0.0.1:${port}/decode (${(base64.length / 1024).toFixed(0)} Ko en base64, ${mime})`);

const resp = await fetch(`http://127.0.0.1:${port}/decode`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ imageBase64: base64, mimeType: mime }),
});
const data = await resp.json();
console.log("HTTP", resp.status, "| mock:", data.mock, "| cached:", data.cached);
if (data.error) {
  console.error("ERREUR:", data.error);
  process.exit(1);
}
console.log(JSON.stringify(data.wod, null, 2).slice(0, 4000));
writeFileSync("decode-result.json", JSON.stringify(data, null, 2));
console.log("\nRésultat complet écrit dans decode-result.json (ouvre-le avec le Bloc-notes)");
