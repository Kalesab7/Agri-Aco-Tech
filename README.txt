KISAANMITRA AI - LANGUAGE FIX

Replace these files in your existing project:
1. src/chatbot.jsx
2. server.js (the root server.js, beside package.json)

Do not replace App.jsx. It already passes the selected language to the chatbot
and sends the language code with the disease-analysis FormData.

IMPORTANT:
- Keep your existing API key in server/.env. Do not share it.
- Keep the model setting that currently works in server/.env, for example:
  GEMINI_MODEL=gemini-3.8-flash
  If your account returns a model-not-found error, use a model actually listed
  as available in Google AI Studio.
- Stop the running development server with Ctrl+C.
- Start again with: npm run dev
- Refresh the browser with Ctrl+F5.
- Test Kannada, then Hindi, then English. Ask a NEW question after changing
  language. Old chat messages are not automatically translated.
