const ALLOWED_ORIGIN = "https://ayraahdanissa-design.github.io";
const MODEL = "@cf/google/gemma-4-26b-a4b-it";

function cors(origin) {
  const allowed = origin === ALLOWED_ORIGIN ? origin : ALLOWED_ORIGIN;
  return {
    "Access-Control-Allow-Origin": allowed,
    "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin"
  };
}

function json(data, status = 200, origin = "") {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...cors(origin) }
  });
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: cors(origin) });
    }

    const url = new URL(request.url);
    if (request.method === "GET" && url.pathname === "/health") {
      return json({ ok: true, service: "Lagu AI Studio Lyrics API", model: MODEL }, 200, origin);
    }
    if (request.method !== "POST" || url.pathname !== "/api/lyrics") {
      return json({ ok: false, error: "Endpoint tidak ditemukan." }, 404, origin);
    }
    if (origin && origin !== ALLOWED_ORIGIN) {
      return json({ ok: false, error: "Origin tidak diizinkan." }, 403, origin);
    }

    try {
      const body = await request.json();
      const title = String(body.title || "").slice(0, 120);
      const theme = String(body.theme || "").slice(0, 500);
      const story = String(body.story || "").slice(0, 1800);
      const message = String(body.message || "").slice(0, 800);
      const genre = String(body.genre || "Pop Ballad").slice(0, 80);
      const mood = String(body.mood || "Menyentuh").slice(0, 100);
      const style = String(body.style || "Puitis, natural, dan kuat").slice(0, 120);

      if (!theme.trim() || !story.trim()) {
        return json({ ok: false, error: "Tema dan cerita lagu wajib diisi." }, 400, origin);
      }

      const prompt = `Anda adalah penulis lagu profesional berbahasa Indonesia.
Tulis lirik lagu ORISINAL berdasarkan brief berikut.
Judul: ${title || "Buat judul yang kuat"}
Tema: ${theme}
Cerita: ${story}
Pesan utama: ${message || "Sampaikan makna yang paling sesuai dengan cerita."}
Genre: ${genre}
Suasana: ${mood}
Gaya bahasa: ${style}

Standar:
- Bahasa Indonesia alami, puitis secukupnya, emosional, tidak kaku.
- Cerita berkembang dari bait pertama hingga akhir.
- Chorus memiliki hook yang kuat dan mudah diingat.
- Rima harus alami, jangan mengorbankan makna demi rima.
- Hindari klise, pengulangan kosong, dan meniru lagu atau musisi tertentu.
- Buat lirik yang nyaman dinyanyikan.
- Berikan hanya judul dan lirik lengkap dengan struktur [Verse 1], [Pre-Chorus], [Chorus], [Verse 2], [Bridge], [Final Chorus], [Outro].
- Jangan menampilkan analisis atau penjelasan sebelum/sesudah lirik.`;

      const result = await env.AI.run(MODEL, {
        messages: [
          { role: "system", content: "Anda adalah penulis lagu Indonesia yang teliti dan kreatif." },
          { role: "user", content: prompt }
        ],
        max_tokens: 1800,
        temperature: 0.85,
        chat_template_kwargs: { enable_thinking: false }
      });

      // Support direct strings and OpenAI-compatible chat completion responses.
      const lyrics = typeof result === "string" ? result :
        (result && (result.response || result.result ||
          result.choices?.[0]?.message?.content));
      if (!lyrics || typeof lyrics !== "string") {
        return json({ ok: false, error: "Model tidak mengembalikan teks lirik." }, 502, origin);
      }
      return json({ ok: true, lyrics: lyrics.trim(), model: MODEL }, 200, origin);
    } catch (error) {
      return json({ ok: false, error: "Generator lirik gagal memproses permintaan. Periksa kuota atau konfigurasi layanan." }, 502, origin);
    }
  }
};
