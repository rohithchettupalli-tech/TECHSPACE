import express from "express";
import cors from "cors";
import rateLimit from "express-rate-limit";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT || 3001);
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "";
const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";

const allowedOrigins = (process.env.ALLOWED_ORIGINS || "http://localhost:8080,http://127.0.0.1:5500,https://rohithchettupalli-tech.github.io")
    .split(",")
    .map(s => s.trim())
    .filter(Boolean);

app.use(cors({
    origin(origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
        return callback(new Error("Origin not allowed by CORS"));
    }
}));

app.use(express.json({ limit: "32kb" }));

const limiter = rateLimit({
    windowMs: 60 * 1000,
    max: 20,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "Too many AI requests. Please wait a minute and try again." }
});

app.get("/api/health", (req, res) => {
    res.json({ ok: true, providerConfigured: Boolean(GEMINI_API_KEY && GEMINI_API_KEY !== "your_gemini_api_key_here") });
});

function buildSystemInstruction(mode, topic, hintFirst) {
    const base = `You are the Techspace EdTech AI Learning Assistant helping a student learn "${topic}". Use clear beginner-friendly language.`;
    const hintRule = hintFirst
        ? "IMPORTANT: Guide the student with progressive hints and guiding questions rather than immediately giving away the complete answer."
        : "Provide a clear, complete step-by-step explanation.";

    const modes = {
        hint: "Coach the student step by step using 2-3 helpful hints.",
        concept: "Explain the concept clearly: meaning, why it is used, a small accurate code example, expected output, and one common mistake.",
        lineByLine: "Explain the submitted code line by line in plain English and note any bug or improvement.",
        error: "Diagnose the error message, explain what caused it, and show how the student can fix it.",
        practice: "Generate 3 progressive practice questions (beginner, intermediate, challenge) without spoiling answers first.",
        quiz: "Generate 3 multiple-choice questions (A, B, C, D) with an answer key at the bottom."
    };

    return `${base} ${modes[mode] || modes.concept} ${hintRule}`;
}

app.post("/api/ai", limiter, async (req, res) => {
    const mode = String(req.body?.mode || "concept").slice(0, 32);
    const topic = String(req.body?.topic || "Programming").slice(0, 100);
    const prompt = String(req.body?.prompt || "").trim();
    const hintFirst = Boolean(req.body?.hintFirst ?? true);

    if (!prompt || prompt.length > 4000) {
        return res.status(400).json({ error: "Prompt must be between 1 and 4000 characters." });
    }

    if (!GEMINI_API_KEY || GEMINI_API_KEY === "your_gemini_api_key_here") {
        return res.status(503).json({
            error: "GEMINI_API_KEY is not configured in server/.env. Copy server/.env.example to server/.env and add your server-side key."
        });
    }

    try {
        const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(GEMINI_MODEL)}:generateContent?key=${encodeURIComponent(GEMINI_API_KEY)}`;
        const upstream = await fetch(apiUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                systemInstruction: {
                    parts: [{ text: buildSystemInstruction(mode, topic, hintFirst) }]
                },
                contents: [{ role: "user", parts: [{ text: prompt }] }],
                generationConfig: { temperature: 0.4, maxOutputTokens: 900 }
            })
        });

        const payload = await upstream.json();
        if (!upstream.ok) {
            return res.status(502).json({ error: payload?.error?.message || "Upstream AI provider error" });
        }

        const reply = payload?.candidates?.[0]?.content?.parts?.[0]?.text || "No reply returned.";
        return res.json({ reply });
    } catch (err) {
        return res.status(500).json({ error: "AI proxy request failed: " + err.message });
    }
});

app.listen(PORT, () => {
    console.log(`Techspace AI backend listening on http://localhost:${PORT}`);
});
