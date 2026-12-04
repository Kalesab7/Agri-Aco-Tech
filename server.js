import express from "express";
import cors from "cors";
import multer from "multer";
import dotenv from "dotenv";
import path from "path";
import { existsSync } from "fs";
import { GoogleGenAI } from "@google/genai";

const serverEnv = path.resolve(process.cwd(), "server", ".env");
const rootEnv = path.resolve(process.cwd(), ".env");
dotenv.config({ path: existsSync(serverEnv) ? serverEnv : rootEnv });

const app = express();
const PORT = Number(process.env.PORT || 5000);
// Keep your working model in server/.env as GEMINI_MODEL=...
const MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

app.use(cors());
app.use(express.json({ limit: "2mb" }));

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (!file.mimetype?.startsWith("image/")) {
      return cb(new Error("Please upload an image file."));
    }
    cb(null, true);
  }
});

const LANGUAGE_NAMES = {
  en: "English", English: "English",
  kn: "Kannada", Kannada: "Kannada",
  hi: "Hindi", Hindi: "Hindi",
  te: "Telugu", Telugu: "Telugu",
  ta: "Tamil", Tamil: "Tamil",
  ml: "Malayalam", Malayalam: "Malayalam"
};

const LANGUAGE_RULES = {
  English: "Reply entirely in English.",
  Kannada: "ನಿಮ್ಮ ಸಂಪೂರ್ಣ ಉತ್ತರವನ್ನು ಸರಳ ಕನ್ನಡ ಭಾಷೆಯಲ್ಲಿ ಮಾತ್ರ ನೀಡಿ. ಇಂಗ್ಲಿಷ್ ಬಳಸಬೇಡಿ.",
  Hindi: "अपना पूरा जवाब सरल हिंदी में ही दें। अंग्रेज़ी का उपयोग न करें।",
  Telugu: "మీ సమాధానాన్ని పూర్తిగా సరళమైన తెలుగులో మాత్రమే ఇవ్వండి. ఆంగ్లం ఉపయోగించవద్దు.",
  Tamil: "உங்கள் பதிலை முழுவதும் எளிய தமிழில் மட்டும் வழங்கவும். ஆங்கிலத்தைப் பயன்படுத்த வேண்டாம்.",
  Malayalam: "നിങ്ങളുടെ മറുപടി മുഴുവനും ലളിതമായ മലയാളത്തിൽ മാത്രം നൽകുക. ഇംഗ്ലീഷ് ഉപയോഗിക്കരുത്."
};

function getLanguage(value) {
  return LANGUAGE_NAMES[String(value || "en")] || "English";
}

function getAI() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey.includes("PASTE_YOUR")) {
    const error = new Error("Gemini API key is missing. Add GEMINI_API_KEY to server/.env.");
    error.status = 503;
    throw error;
  }
  return new GoogleGenAI({ apiKey });
}

function responseText(result) {
  const value = typeof result?.text === "function" ? result.text() : result?.text;
  return String(value || "").trim();
}

function makeLanguageInstruction(language) {
  return `
MANDATORY RESPONSE LANGUAGE:
${LANGUAGE_RULES[language]}
The only language for the complete response is ${language}.
Write headings, explanations, steps, warnings and the conclusion in ${language}.
Do not answer in English unless English is selected.
Use simple words that farmers can understand. Keep scientific disease names in brackets only when necessary, and explain them in ${language}.
`;
}

function makeSystemInstruction(language) {
  return `You are KisaanMitra AI, a careful agricultural assistant specializing in arecanut farming in Karnataka, India.
${makeLanguageInstruction(language)}
Give practical, farmer-friendly guidance about arecanut cultivation, disease and pest symptoms, irrigation, drainage, soil health, nutrients, flowering, nut drop, harvesting and prevention.
Clearly separate possible causes from confirmed diagnoses. A photograph or text description alone may not confirm a disease.
Never invent pesticide or fungicide names, doses, mixing ratios, application intervals or waiting periods. For chemical treatment, advise the farmer to follow the locally approved product label and consult a KVK or agriculture/horticulture officer. Never guarantee a cure or yield.
When useful, organize the answer as: possible issue; what to inspect; immediate safe steps; prevention; when to contact an agricultural expert.
If key details are missing, ask for palm age, location, affected part and symptom duration.`;
}

async function generateWithRetry(ai, request) {
  let lastError;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      return await ai.models.generateContent(request);
    } catch (error) {
      lastError = error;
      const message = String(error?.message || "");
      const status = Number(error?.status || error?.code || 0);
      const temporary = status === 429 || status === 503 ||
        /overload|high demand|temporarily unavailable|resource exhausted|try again later/i.test(message);
      if (!temporary || attempt === 2) break;
      await new Promise((resolve) => setTimeout(resolve, 1200 * (attempt + 1)));
    }
  }
  throw lastError;
}

app.get("/api/health", (_req, res) => {
  res.json({
    success: true,
    message: "KisaanMitra AI backend is running.",
    apiKeyConfigured: Boolean(process.env.GEMINI_API_KEY && !process.env.GEMINI_API_KEY.includes("PASTE_YOUR")),
    modelConfigured: MODEL
  });
});

// CHATBOT: accepts language codes (kn, hi, te, ta, ml) or full language names.
app.post("/api/chat", async (req, res, next) => {
  try {
    const { message, language = "en", history = [] } = req.body || {};
    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({ success: false, error: "Please enter a farming question." });
    }

    const selectedLanguage = getLanguage(language);
    const safeHistory = Array.isArray(history) ? history.slice(-8) : [];
    const contents = safeHistory
      .filter((item) =>
        item &&
        ["user", "model", "assistant"].includes(item.role) &&
        typeof item.text === "string" &&
        item.text.trim()
      )
      .map((item) => ({
        role: item.role === "assistant" ? "model" : item.role,
        parts: [{ text: item.text.slice(0, 2500) }]
      }));

    contents.push({
      role: "user",
      parts: [{ text: message.trim().slice(0, 4000) }]
    });

    const ai = getAI();
    const result = await generateWithRetry(ai, {
      model: MODEL,
      contents,
      config: {
        systemInstruction: makeSystemInstruction(selectedLanguage),
        temperature: 0.3
      }
    });

    const reply = responseText(result);
    if (!reply) {
      return res.status(502).json({ success: false, error: "The AI returned an empty response. Please try again." });
    }

    return res.json({ success: true, reply, language: selectedLanguage });
  } catch (error) {
    next(error);
  }
});

// IMAGE REPORT: language is sent by App.jsx in FormData as en/kn/hi/te/ta/ml.
app.post("/api/analyze", upload.single("image"), async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, error: "Please select a plant image first." });
    }

    const symptoms = String(req.body.symptoms || "Not specified").slice(0, 1000);
    const selectedLanguage = getLanguage(req.body.language || "en");

    const prompt = `Analyze the attached arecanut plant photograph.
Farmer-selected symptoms: ${symptoms}.
${makeLanguageInstruction(selectedLanguage)}
Write the entire report in ${selectedLanguage}. Use headings and explanations in ${selectedLanguage} for:
1. Visible observations in the photograph
2. Possible problem (not confirmed)
3. Confidence and limitations
4. Possible causes
5. Immediate safe actions
6. Prevention and follow-up
7. When to contact a local agricultural expert

Do not invent symptoms that are not visible. Clearly say when the image is insufficient for diagnosis.
Do not prescribe pesticide/fungicide doses, mixing instructions or guaranteed cures.
Recommend consulting the local KVK/agriculture or horticulture officer and following registered product labels before chemical treatment.
Ask for palm age, location and symptom duration if those details are needed.`;

    const ai = getAI();
    const result = await generateWithRetry(ai, {
      model: MODEL,
      contents: [{
        role: "user",
        parts: [
          { inlineData: { mimeType: req.file.mimetype, data: req.file.buffer.toString("base64") } },
          { text: prompt }
        ]
      }],
      config: {
        systemInstruction: makeSystemInstruction(selectedLanguage),
        temperature: 0.2
      }
    });

    const analysis = responseText(result);
    if (!analysis) {
      return res.status(502).json({ success: false, error: "The AI could not analyze this image. Try a clear photograph." });
    }

    return res.json({ success: true, analysis, language: selectedLanguage });
  } catch (error) {
    next(error);
  }
});

app.use((error, _req, res, _next) => {
  console.error("KisaanMitra API error:", error);

  if (error instanceof multer.MulterError && error.code === "LIMIT_FILE_SIZE") {
    return res.status(400).json({ success: false, error: "Image is too large. Maximum size is 5 MB." });
  }

  const raw = String(error?.message || "Unknown server error");
  const statusCode = Number(error?.status || error?.statusCode || 0);

  if (/API key not valid|invalid api key|api_key_invalid|unauthorized/i.test(raw) || statusCode === 401) {
    return res.status(401).json({ success: false, error: "Gemini API key was rejected. Check GEMINI_API_KEY in server/.env." });
  }
  if (/not found|is not supported for generatecontent|model.*not.*found/i.test(raw) || statusCode === 404) {
    return res.status(404).json({ success: false, error: `Gemini model "${MODEL}" is unavailable for this API key. Set GEMINI_MODEL in server/.env to a model available in your Google AI Studio account.` });
  }
  if (statusCode === 429 || /quota|resource exhausted/i.test(raw)) {
    return res.status(429).json({ success: false, error: "Gemini API quota or rate limit reached. Check Google AI Studio usage and try again later." });
  }
  if (statusCode === 503 || /overload|high demand|temporarily unavailable/i.test(raw)) {
    return res.status(503).json({ success: false, error: "Gemini is temporarily busy. Please try again in a few minutes." });
  }

  return res.status(500).json({ success: false, error: raw.slice(0, 500) });
});

app.listen(PORT, "127.0.0.1", () => {
  console.log(`KisaanMitra AI backend running at http://127.0.0.1:${PORT}`);
  console.log(`Health check: http://127.0.0.1:${PORT}/api/health`);
  console.log(`Gemini model configured: ${MODEL}`);
  console.log(`Gemini API key configured: ${Boolean(process.env.GEMINI_API_KEY)}`);
});
