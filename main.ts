import { mkdirSync, writeFileSync } from "node:fs";

// Kenapa baris ini lucu:
// 1. Eskalasi absurd — printer utama macet, lalu printer cadangan ikut macet,
//    dua kegagalan beruntun yang makin mustahil.
// 2. Penyerahan total — alih-alih mencari solusi ketiga, si pembuat alasan
//    langsung menyimpulkan alam semesta sedang mengirim pesan, seolah-olah
//    menunda pekerjaan adalah takdir kosmik, bukan pilihannya sendiri.
// Satu kalimat, 119 karakter, tanpa embel-embel.
const LINE =
  "I missed the deadline because my printer jammed, my backup printer jammed, and I took that as a sign from the universe.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = `${outDir}/entry.txt`;

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE + "\n", "utf8");
