import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// List of official PermataBank contacts for verification
const OFFICIAL_CONTACTS = [
  { type: "call_center", value: "1500111", name: "PermataTel Call Center Resmi", notes: "Layanan 24 Jam Bebas Pulsa / Pulsa Lokal" },
  { type: "call_center", value: "+62211500111", name: "PermataTel dari Luar Negeri", notes: "Nomor resmi internasional PermataBank" },
  { type: "whatsapp", value: "+6281299990111", name: "WhatsApp Resmi PermataBank", notes: "Akun Bisnis Terverifikasi (Centang Hijau/Biru)" },
  { type: "website", value: "permatabank.com", name: "Website Resmi PermataBank", notes: "Selalu pastikan HTTPS & domain permatabank.com" },
  { type: "email", value: "care@permatabank.co.id", name: "Email Customer Care Resmi", notes: "Domain resmi @permatabank.co.id" },
  { type: "instagram", value: "@permatabank", name: "Instagram Resmi", notes: "Terverifikasi Centang Biru" },
  { type: "twitter", value: "@permatabank", name: "X (Twitter) Resmi", notes: "Terverifikasi Centang Biru" }
];

// List of known scam patterns or reported numbers
const KNOWN_SCAM_PATTERNS = [
  "+6283150537117",
  "083150537117",
  "83150537117"
];

// Endpoint to verify contact number or handle
app.post("/api/verify-contact", (req, res) => {
  const { query } = req.body;
  if (!query || typeof query !== "string") {
    return res.status(400).json({ error: "Query kontak tidak valid." });
  }

  const cleanQuery = query.trim().replace(/[\s\-\(\)]/g, "").toLowerCase();

  // Check if it matches known scam
  const isKnownScam = KNOWN_SCAM_PATTERNS.some(scam => cleanQuery.includes(scam.replace(/[\s\-\(\)]/g, "")));

  if (isKnownScam) {
    return res.json({
      status: "SCAM",
      query,
      message: "⚠️ BAHAYA! Nomor ini (+6283150537117) TERKONFIRMASI PENIPUAN / SCAM AKUN PALSU!",
      details: "Nomor seluler biasa seperti +62831... yang mengaku Call Center PermataTel via WhatsApp adalah modus penipuan pancingan (phishing) untuk mencuri OTP, PIN, dan Password PermataMobile X Anda.",
      action: "JANGAN hubungi nomor ini. Jangan pernah memberikan OTP, PIN, CVV, atau Password kepada siapapun!"
    });
  }

  // Check if it starts with unofficial mobile operator formats claiming to be official bank
  const isMobileNumber = /^(\+?62|0)8[1-9][0-9]{7,11}$/.test(cleanQuery);
  const isOfficialWhatsApp = cleanQuery.includes("81299990111") || cleanQuery.includes("081299990111");

  if (isOfficialWhatsApp) {
    return res.json({
      status: "OFFICIAL",
      query,
      message: "✅ TERVERIFIKASI RESMI: WhatsApp PermataBank (+6281299990111)",
      details: "Ini adalah akun WhatsApp resmi PermataBank (Verified Business Account).",
      action: "Pastikan selalu ada lencana centang verifikasi di profil WhatsApp."
    });
  }

  if (isMobileNumber) {
    return res.json({
      status: "SUSPICIOUS",
      query,
      message: "🚨 WASPADA! Nomor Seluler / WhatsApp Tidak Resmi",
      details: "Call Center Resmi PermataTel adalah 1500111. PermataBank TIDAK PERNAH menggunakan nomor HP perorangan atau WhatsApp biasa (+628...) untuk melayani gangguan mobile banking.",
      action: "Hindari menghubungi nomor ini. Gunakan PermataTel 1500111 atau aplikasi PermataMobile X resmi."
    });
  }

  // Check official contacts match
  const officialMatch = OFFICIAL_CONTACTS.find(c =>
    cleanQuery.includes(c.value.toLowerCase().replace(/[\s\-\(\)]/g, ""))
  );

  if (officialMatch) {
    return res.json({
      status: "OFFICIAL",
      query,
      message: `✅ TERVERIFIKASI RESMI: ${officialMatch.name}`,
      details: officialMatch.notes,
      action: "Aman untuk dihubungi."
    });
  }

  return res.json({
    status: "UNKNOWN",
    query,
    message: "ℹ️ Nomor / Kontak Tidak Dikenal dalam Daftar Resmi",
    details: "Untuk keamanan Anda, anggap kontak ini tidak resmi kecuali terkonfirmasi di situs resmi permatabank.com.",
    action: "Hubungi PermataTel di 1500111 untuk konfirmasi."
  });
});

// Gemini AI Chat Assistance Route
app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Pesan tidak boleh kosong." });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({
        error: "GEMINI_API_KEY belum dikonfigurasi di environment.",
        reply: "Asisten AI membutuhkan GEMINI_API_KEY. Mohon periksa panduan solusi manual yang tersedia di bawah."
      });
    }

    const ai = new GoogleGenAI({ apiKey });
    const prompt = `Anda adalah Asisten Pakar Keamanan & Diagnostik PermataMobile X dari PermataBank.
Tugas Anda:
1. Membantu pengguna memahami penyebab kenapa aplikasi PermataMobile X / mobile banking PermataTel tidak bisa dibuka atau kendala teknis (seperti Opsi Pengembang/Developer Options aktif, USB Debugging, Pemeliharaan Sistem/Maintenance, App Outdated, Cache penuh, Masalah Koneksi, atau Akun Terkunci).
2. Sangat tegas memperingatkan pengguna tentang PENIPUAN Call Center Palsu WhatsApp (seperti +6283150537117 atau nomor seluler lainnya).
3. Mengingatkan bahwa Call Center Resmi PermataTel adalah 1500111 dan BANK TIDAK PERNAH MEMINTA OTP / PIN / PASSWORD.
4. Berikan jawaban dalam bahasa Indonesia yang ringkas, ramah, profesional, mudah dipahami, dan terstruktur.

Pertanyaan Pengguna: "${message}"`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    const reply = response.text || "Maaf, terjadi kendala saat memproses jawaban. Silakan periksa panduan diagnostik di bawah.";
    res.json({ reply });
  } catch (err: any) {
    console.error("Gemini API Error:", err);
    res.status(500).json({
      error: err.message || "Gagal menghubungi AI Server",
      reply: "Terjadi kesalahan koneksi AI. Silakan gunakan modul diagnostik manual di aplikasi ini."
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
