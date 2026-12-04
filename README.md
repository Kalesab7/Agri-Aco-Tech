# KisaanMitra AI

React + Vite frontend and Express + Gemini backend for an arecanut farming assistant.

## Project structure

```text
kisaanmitra-ai/
├── public/
├── server/
│   └── .env.example
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── chatbot.jsx
│   ├── chatbot.css
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── server.js
└── vite.config.js
```

## 1. Install dependencies

Open the VS Code terminal in the project root (the folder containing package.json):

```powershell
npm install
```

## 2. Add your Gemini API key

Open `server/.env.example`, copy its contents into a new file named `server/.env`, and replace the placeholder:

```env
GEMINI_API_KEY=your_real_gemini_api_key
GEMINI_MODEL=gemini-2.5-flash
PORT=5000
```

Do not put the key in `src`, `App.jsx`, `chatbot.jsx`, or any Vite `VITE_` variable. Do not share it or commit `server/.env`.

## 3. Start frontend and backend together

From the project root:

```powershell
npm run dev
```

Open:

```text
http://localhost:5176
```

The backend runs at `http://localhost:5000`. Check it at `http://localhost:5000/api/health`.

## 4. If you see "Failed to fetch"

- Make sure the terminal is in the project root, not inside `src` or `server`.
- Confirm `server/.env` exists and contains a valid Gemini API key.
- Stop old servers with `Ctrl + C`.
- Run `npm run dev` again.
- Open `http://localhost:5176/api/health`. It should show JSON with `success: true`.
- If the health endpoint works but AI requests fail, read the backend terminal error and check the API key/quota.

## API endpoints

- `GET /api/health`
- `POST /api/chat` with JSON `{ "message": "...", "language": "en", "history": [] }`
- `POST /api/analyze` with multipart form fields `image`, `symptoms`, and `language`

Image upload limit: 5 MB. AI output is preliminary guidance, not a substitute for local agricultural diagnosis.
