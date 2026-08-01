import { GoogleGenAI, Type } from "@google/genai";

export default async function handler(req: any, res: any) {
  // CORS headers for Vercel deployment
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    let body = req.body;
    if (typeof body === 'string') {
      try {
        body = JSON.parse(body);
      } catch (e) {
        // ignore string parse failure
      }
    }

    const message = body?.message;
    if (!message || typeof message !== 'string' || !message.trim()) {
      return res.status(400).json({ error: 'Please enter or paste a message to analyze.' });
    }

    const apiKey = process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({
        error: 'GEMINI_API_KEY environment variable is missing. Please add GEMINI_API_KEY in your Vercel Environment Variables settings and redeploy.',
      });
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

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
      model: 'gemini-3.6-flash',
      contents: message.trim(),
      config: {
        systemInstruction,
        temperature: 0.1,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            verdict: {
              type: Type.STRING,
              description: 'SAFE, SUSPICIOUS, or LIKELY SCAM',
            },
            confidence: {
              type: Type.INTEGER,
              description: 'Confidence score 0-100',
            },
            red_flags: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'List of warning signs',
            },
            plain_explanation: {
              type: Type.STRING,
              description: '2-3 simple sentences explanation',
            },
            safe_action: {
              type: Type.STRING,
              description: 'What the user should do next',
            },
          },
          required: ['verdict', 'confidence', 'red_flags', 'plain_explanation', 'safe_action'],
        },
      },
    });

    const rawText = response.text?.trim() || '';
    const data = JSON.parse(rawText);
    return res.status(200).json(data);
  } catch (err: any) {
    console.error('Vercel API analyze error:', err);
    return res.status(500).json({
      error: err.message || 'Failed to analyze message. Please try again.',
    });
  }
}
