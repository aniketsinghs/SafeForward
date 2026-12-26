# SafeForward Scam Shield

Detect scams and misinformation in forwarded messages — built for elderly and non-tech-savvy users.

Paste an SMS, email, WhatsApp forward, or social post. SafeForward uses Google Gemini to return a clear verdict, plain-language explanation, and a concrete next step.

## Features

- **Simple verdicts**: `SAFE`, `SUSPICIOUS`, or `LIKELY SCAM`
- **Plain English explanations** written for seniors and less tech-confident users
- **Red flags** and a specific safe action to take
- **Sample messages** to try the analyzer quickly
- **Larger text mode** and a short safety guide in the UI
- Works locally with Express, or on Vercel via the serverless `/api/analyze` route

## Tech stack

- React 19 + TypeScript + Vite
- Tailwind CSS + Motion
- Express (local API)
- Google Gemini (`@google/genai`)
- Vercel serverless functions for production API

## Prerequisites

- Node.js 18+
- A [Google Gemini API key](https://aistudio.google.com/apikey)

## Setup

```bash
npm install
cp .env.example .env
```

Edit `.env` and set:

```bash
GEMINI_API_KEY=your_gemini_api_key
```

`APP_URL` is optional for local development.

## Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The Express server serves the Vite app and the `POST /api/analyze` endpoint.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Express + Vite development server |
| `npm run build` | Build the frontend and bundle the server |
| `npm start` | Run the production server from `dist/` |
| `npm run preview` | Preview the Vite production build |
| `npm run lint` | Type-check with TypeScript |
| `npm run clean` | Remove build artifacts |

## API

### `POST /api/analyze`

Request body:

```json
{
  "message": "Your forwarded text here"
}
```

Example response:

```json
{
  "verdict": "LIKELY SCAM",
  "confidence": 92,
  "red_flags": ["Requests urgent money transfer", "Impersonates bank staff"],
  "plain_explanation": "This message tries to scare you into sending money quickly. Real banks do not ask for this over text.",
  "safe_action": "Do not click any links or reply. Delete the message and call your bank using the number on your card."
}
```

## Deploy on Vercel

1. Connect the repo to Vercel.
2. Set `GEMINI_API_KEY` in the project Environment Variables.
3. Deploy. The serverless handler in `api/analyze.ts` serves analysis requests.

## Project structure

```
├── api/                 # Vercel serverless analyze route
├── assets/              # Static assets
├── src/
│   ├── components/      # UI components
│   ├── data/            # Sample messages
│   ├── App.tsx
│   ├── main.tsx
│   └── types.ts
├── server.ts            # Local Express + Vite server
├── vercel.json
└── package.json
```

## Screenshots

<img width="1290" height="2229" alt="IMG_0774" src="https://github.com/user-attachments/assets/d22fcdc8-cccc-4b33-bc24-84c2fc63412e" />
<img width="1290" height="2229" alt="IMG_0775" src="https://github.com/user-attachments/assets/d99ffe60-6fe0-4d02-951c-1f88956a8aa1" />
<img width="1290" height="2253" alt="IMG_0776" src="https://github.com/user-attachments/assets/65199886-903a-4863-b7e8-6c4009358995" />
<img width="1290" height="2229" alt="IMG_0777" src="https://github.com/user-attachments/assets/609b6c6e-d8a0-43f2-adf6-5aeb36ba73ec" />


## Privacy note

Messages you submit are sent to the Gemini API for analysis. Do not paste passwords, OTPs, full card numbers, or other highly sensitive personal data.

## License

Private project — all rights reserved.
