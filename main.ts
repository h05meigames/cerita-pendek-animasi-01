// Entry: "Cerita Pendek Terbaik untuk Animasi AI" — u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6
// Menulis SATU cerita pendek orisinal (judul: "Lampu Terakhir di Ujung Tanjung")
// ke /output/entry.txt (gate: UTF-8, 1-1000 karakter).
// Node 22 stdlib-only, tanpa dependensi.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TITLE = "Lampu Terakhir di Ujung Tanjung";

const ENTRY =
  "Setiap senja, Ayah memanjat 187 anak tangga mercusuar di ujung tanjung, dan Nara menghitung detik sampai cahayanya menyapu jendela kamarnya — satu, dua, tiga, pulang. Suatu malam badai, lampu itu padam. Nara berlari menembus hujan, mendaki tangga yang licin dengan tangan gemetar menggenggam lentera, dan menemukan Ayah tergeletak di bawah lampu yang dingin. 'Jangan biarkan gelap menang,' bisiknya, lalu matanya terpejam untuk selamanya. Sejak malam itu, Nara yang menyalakan lampu. Setiap senja ia memanjat, menyalakan, dan menunggu sapuan cahaya itu kembali ke jendelanya. Kapal-kapal pulang dengan selamat, dan Nara tahu: Ayah tidak pernah benar-benar pergi — ia hanya pindah ke dalam cahaya.";

// --- Validasi gate (sesuai deskripsi bounty: satu cerita, maks 1000 karakter) ---
const chars = [...ENTRY].length; // hitung code point, bukan UTF-16 unit
if (chars < 1 || chars > 1000) {
  throw new Error(`Gate gagal: entry ${chars} karakter (batas 1-1000).`);
}
if (!ENTRY.trim()) {
  throw new Error("Gate gagal: entry hanya whitespace.");
}
if (ENTRY.includes("\n\n") || ENTRY.includes("\r")) {
  throw new Error("Gate gagal: entry harus satu cerita tunggal (tanpa paragraf ganda).");
}

// --- Tulis output ---
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
let targetDir = outDir;
try {
  mkdirSync(targetDir, { recursive: true });
} catch {
  targetDir = join(process.cwd(), "output");
  mkdirSync(targetDir, { recursive: true });
}
const target = join(targetDir, "entry.txt");
writeFileSync(target, `${TITLE}\n\n${ENTRY}\n`, "utf8");
console.log(`OK: judul "${TITLE}" — cerita ${chars} karakter -> ${target}`);
console.log(ENTRY);
