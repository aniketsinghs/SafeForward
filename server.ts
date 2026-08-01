import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "1mb" }));

  let genAIClient: GoogleGenAI | null = null;

  function getGenAI(): GoogleGenAI {
    const apiKey = process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is required.");
    }
    if (!genAIClient) {
      genAIClient = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
    return genAIClient;
  }

  // API endpoint to analyze message
  app.post("/api/analyze", async (req, res) => {
    try {
      const { message } = req.body;
      if (!message || typeof message !== "string" || !message.trim()) {
        return res.status(400).json({ error: "Please enter or paste a message to analyze." });
      }

      const ai = getGenAI();

      const systemInstruction = `You are SafeForward, an expert digital scam and misinformation detector designed specifically to keep senior citizens, grandparents, and non-tech-savvy users safe online.

Analyze the user's forwarded text message, SMS, email, or social media post.
Return structured JSON with the following fields:
1. "verdict": Exactly one of "SAFE", "SUSPICIOUS", or "LIKELY SCAM".
   - "LIKELY SCAM": Clear indicators of fraud, impersonation, phishing, fake lottery, fake bank/police alerts, demanding urgent payment or gift cards, asking for OTPs/passwords, or fake emergency family help.
   - "SUSPICIOUS": Unverified claims, viral health/news misinformation, suspicious shortened links, high urgency with unclear origin, or unverified offers.
   - "SAFE": Normal personal communication, genuine greetings, verified standard transactional updates with no manipulative tactics.
2. "confidence": Integer percentage between 0 and 100.
3. "red_flags": Array of strings detailing specific warning signs found (e.g. "Requests urgent money transfer", "Uses suspicious link shortener", "Unverified health claim", "Fake authority pressure"). If SAFE, return empty array [].
4. "plain_explanation": 2-3 sentences written in very simple, gentle, clear, non-jargon English for elderly users.
5. "safe_action": Very specific, clear, immediate step the user should take right now.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: message.trim(),
        config: {
          systemInstruction,
          temperature: 0.1,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              verdict: {
                type: Type.STRING,
                description: "SAFE, SUSPICIOUS, or LIKELY SCAM",
              },
              confidence: {
                type: Type.INTEGER,
                description: "Confidence score 0-100",
              },
              red_flags: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "List of warning signs",
              },
              plain_explanation: {
                type: Type.STRING,
                description: "2-3 simple sentences explanation",
              },
              safe_action: {
                type: Type.STRING,
                description: "What the user should do next",
              },
            },
            required: ["verdict", "confidence", "red_flags", "plain_explanation", "safe_action"],
          },
        },
      });

      const rawText = response.text?.trim() || "";
      let data;
      try {
        data = JSON.parse(rawText);
      } catch (parseErr) {
        console.error("JSON parse error from Gemini output:", rawText, parseErr);
        return res.status(500).json({
          error: "Received an unexpected response format from AI. Please try checking again.",
        });
      }

      return res.json(data);
    } catch (err: any) {
      console.error("Error in /api/analyze:", err);
      return res.status(500).json({
        error: err.message || "Failed to analyze message. Please check your network or try again.",
      });
    }
  });

  // Health check
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  // Vite middleware in development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
