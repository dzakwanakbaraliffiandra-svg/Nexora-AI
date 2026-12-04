require("dotenv").config();

const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const API_KEY = process.env.OPENAI_API_KEY;

app.use(express.json({ limit: "2mb" }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", (_req, res) => {
  res.json({
    status: "online",
    configured: Boolean(API_KEY),
    app: "NEXORA AI"
  });
});

app.post("/api/chat", async (req, res) => {
  try {
    const { message, mode = "Auto", history = [] } = req.body || {};
    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "Pesan tidak boleh kosong." });
    }

    if (!API_KEY) {
      return res.json({
        demo: true,
        reply: `Ini balasan DEMO NEXORA AI untuk mode ${mode}.\n\nPesan kamu: “${message}”\n\nAgar NEXORA dapat memberikan jawaban AI sungguhan, tambahkan OPENAI_API_KEY ke file .env lalu jalankan ulang server.`
      });
    }

    const modeInstructions = {
      "Auto": "Pilih pendekatan paling tepat untuk permintaan pengguna.",
      "Fast": "Jawab langsung, ringkas, dan efisien.",
      "Deep": "Berikan analisis mendalam, terstruktur, dan jelaskan asumsi.",
      "Coding": "Bertindak sebagai asisten pemrograman. Berikan kode yang dapat dijalankan dan jelaskan cara menggunakannya.",
      "Creative": "Gunakan pendekatan kreatif dan ide yang segar.",
      "Research": "Analisis secara hati-hati. Jangan mengarang fakta, sumber, atau kutipan."
    };

    const safeHistory = Array.isArray(history)
      ? history.slice(-12).filter(x =>
          x && ["user", "assistant"].includes(x.role) &&
          typeof x.content === "string"
        )
      : [];

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: process.env.CHAT_MODEL || "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: `Kamu adalah NEXORA AI, asisten AI serbaguna. Balas dalam bahasa yang digunakan pengguna. ${modeInstructions[mode] || modeInstructions.Auto} Jangan mengarang kemampuan, data, atau sumber.`
          },
          ...safeHistory,
          { role: "user", content: message }
        ],
        temperature: 0.7
      })
    });

    const data = await response.json();
    if (!response.ok) {
      return res.status(response.status).json({
        error: data?.error?.message || "Permintaan AI gagal."
      });
    }

    res.json({
      demo: false,
      reply: data.choices?.[0]?.message?.content || "Belum ada jawaban."
    });
  } catch (error) {
    console.error("Chat error:", error);
    res.status(500).json({ error: "Terjadi kesalahan pada server." });
  }
});

app.post("/api/image", async (req, res) => {
  try {
    const { prompt } = req.body || {};
    if (!prompt || typeof prompt !== "string") {
      return res.status(400).json({ error: "Deskripsi gambar wajib diisi." });
    }

    if (!API_KEY) {
      return res.json({
        demo: true,
        message: "Mode demo aktif. Tambahkan OPENAI_API_KEY ke .env untuk mengaktifkan generasi gambar."
      });
    }

    const response = await fetch("https://api.openai.com/v1/images/generations", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: process.env.IMAGE_MODEL || "gpt-image-1",
        prompt,
        size: "1024x1024"
      })
    });

    const data = await response.json();
    if (!response.ok) {
      return res.status(response.status).json({
        error: data?.error?.message || "Generasi gambar gagal."
      });
    }

    const image = data.data?.[0]?.b64_json;
    if (!image) return res.status(502).json({ error: "Hasil gambar tidak tersedia." });

    res.json({ demo: false, image: `data:image/png;base64,${image}` });
  } catch (error) {
    console.error("Image error:", error);
    res.status(500).json({ error: "Terjadi kesalahan saat membuat gambar." });
  }
});

app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`NEXORA AI berjalan di http://localhost:${PORT}`);
});
