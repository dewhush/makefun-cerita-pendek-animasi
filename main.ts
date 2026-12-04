// Bounty: Cerita Pendek Terbaik untuk Animasi AI
// Writes one short story (max 1000 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const story = `Penjaga Bulan Terakhir

Setiap malam, Pak Tua menaiki tangga raksasa untuk mengganti baterai bulan. Bukan bulan sungguhan — itu lampu bundar sebesar rumah, digantung di langit kampung sejak kakeknya muda. Baterainya dari tawa anak-anak: ia menangkapnya dengan jaring kupu-kupu di taman bermain, menyimpannya dalam toples kaca yang berpendar.

Malam ini toplesnya kosong. Anak-anak kampung sudah pindah ke kota, taman sepi, bulan mulai berkedip. Pak Tua naik tangga dengan lutut gemetar, membawa toples terakhir berisi tawanya sendiri — tawa yang ia simpan sejak istrinya meninggal, satu-satunya yang tidak pernah ia pakai.

Ia menuang tawa itu ke bulan. Bulan menyala lebih terang dari biasanya, dan dari cahayanya turun gerimis berwarna emas. Di bawah, satu jendela rumah tua menyala. Seorang anak kecil melambai.

Pak Tua tersenyum, lututnya berhenti gemetar. Besok ia mulai mengumpulkan lagi — bukan tawa anak-anak, tapi cerita. Karena cerita, katanya, adalah tawa yang bisa disimpan lebih lama.`;

if ([...story].length > 1000) throw new Error(`story is ${[...story].length} chars, gate is 1000`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", story, "utf8");
