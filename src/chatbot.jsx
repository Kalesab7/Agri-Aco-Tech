import { useEffect, useRef, useState } from "react";
import "./chatbot.css";

const ui = {
  en: {
    kicker: "ASK KISAANMITRA", title: "AI Farmer Assistant",
    desc: "Ask about arecanut diseases, crop care, irrigation, soil and farming.",
    reply: "Reply language: English", welcome: "How can I help your farm today?",
    prompt: "Select a common question or type your own question below.",
    placeholder: "Type your farming question here...", send: "Send ➤",
    sending: "Sending...", typing: "KisaanMitra is preparing your answer...",
    clear: "Clear chat", note: "AI guidance is preliminary. Verify important treatments with a local agriculture expert.",
    error: "Could not get an answer. Please try again.",
    suggestions: ["Why are my arecanut leaves turning yellow?", "How can I prevent fruit rot disease?", "Why are young arecanut nuts falling?", "How can I improve soil health?", "What should I check if palms are wilting?"]
  },
  kn: {
    kicker: "ಕಿಸಾನ್ ಮಿತ್ರನನ್ನು ಕೇಳಿ", title: "AI ರೈತ ಸಹಾಯಕ",
    desc: "ಅಡಿಕೆ ರೋಗ, ಬೆಳೆ ಆರೈಕೆ, ನೀರಾವರಿ, ಮಣ್ಣು ಮತ್ತು ಕೃಷಿ ಬಗ್ಗೆ ಕೇಳಿ.",
    reply: "ಉತ್ತರದ ಭಾಷೆ: ಕನ್ನಡ", welcome: "ನಿಮ್ಮ ತೋಟಕ್ಕೆ ಇಂದು ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?",
    prompt: "ಒಂದು ಪ್ರಶ್ನೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಟೈಪ್ ಮಾಡಿ.",
    placeholder: "ನಿಮ್ಮ ಕೃಷಿ ಪ್ರಶ್ನೆಯನ್ನು ಇಲ್ಲಿ ಬರೆಯಿರಿ...", send: "ಕಳುಹಿಸಿ ➤",
    sending: "ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ...", typing: "ಕಿಸಾನ್ ಮಿತ್ರ ಉತ್ತರ ಸಿದ್ಧಪಡಿಸುತ್ತಿದೆ...",
    clear: "ಚಾಟ್ ಅಳಿಸಿ", note: "AI ಸಲಹೆ ಪ್ರಾಥಮಿಕ ಮಾತ್ರ. ಮುಖ್ಯ ಚಿಕಿತ್ಸೆಯನ್ನು ಕೃಷಿ ತಜ್ಞರಿಂದ ದೃಢಪಡಿಸಿಕೊಳ್ಳಿ.",
    error: "ಉತ್ತರ ಪಡೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    suggestions: ["ಅಡಿಕೆ ಎಲೆಗಳು ಏಕೆ ಹಳದಿಯಾಗುತ್ತಿವೆ?", "ಕಾಯಿ ಕೊಳೆ ರೋಗವನ್ನು ಹೇಗೆ ತಡೆಯುವುದು?", "ಎಳೆಯ ಅಡಿಕೆ ಕಾಯಿಗಳು ಏಕೆ ಉದುರುತ್ತವೆ?", "ಮಣ್ಣಿನ ಆರೋಗ್ಯವನ್ನು ಹೇಗೆ ಸುಧಾರಿಸುವುದು?", "ಅಡಿಕೆ ಮರ ಬಾಡುತ್ತಿದ್ದರೆ ಏನು ಪರಿಶೀಲಿಸಬೇಕು?"]
  },
  hi: {
    kicker: "किसानमित्र से पूछें", title: "AI किसान सहायक",
    desc: "सुपारी के रोग, फसल देखभाल, सिंचाई, मिट्टी और खेती के बारे में पूछें।",
    reply: "उत्तर की भाषा: हिन्दी", welcome: "आज मैं आपके खेत में कैसे मदद कर सकता हूं?",
    prompt: "कोई सामान्य सवाल चुनें या अपना सवाल लिखें।",
    placeholder: "अपना खेती का सवाल यहां लिखें...", send: "भेजें ➤",
    sending: "भेज रहे हैं...", typing: "किसानमित्र जवाब तैयार कर रहा है...",
    clear: "चैट साफ करें", note: "AI सलाह प्रारंभिक है। महत्वपूर्ण उपचार स्थानीय कृषि विशेषज्ञ से सत्यापित करें।",
    error: "जवाब नहीं मिल सका। कृपया फिर से कोशिश करें।",
    suggestions: ["सुपारी की पत्तियां पीली क्यों हो रही हैं?", "फल सड़न रोग को कैसे रोकें?", "कच्चे सुपारी फल क्यों गिरते हैं?", "मिट्टी की सेहत कैसे सुधारें?", "पेड़ मुरझा रहे हों तो क्या जांचें?"]
  },
  te: {
    kicker: "కిసాన్‌మిత్రను అడగండి", title: "AI రైతు సహాయకుడు",
    desc: "అరెకా వ్యాధులు, పంట సంరక్షణ, నీటిపారుదల, నేల గురించి అడగండి.",
    reply: "సమాధాన భాష: తెలుగు", welcome: "ఈ రోజు మీ పొలానికి నేను ఎలా సహాయపడగలను?",
    prompt: "సాధారణ ప్రశ్నను ఎంచుకోండి లేదా మీ ప్రశ్నను టైప్ చేయండి.",
    placeholder: "మీ వ్యవసాయ ప్రశ్నను ఇక్కడ టైప్ చేయండి...", send: "పంపండి ➤",
    sending: "పంపుతోంది...", typing: "కిసాన్‌మిత్ర సమాధానం సిద్ధం చేస్తోంది...",
    clear: "చాట్ తొలగించండి", note: "AI సూచనలు ప్రాథమికమైనవి. ముఖ్యమైన చికిత్సలను వ్యవసాయ నిపుణుడితో నిర్ధారించండి.",
    error: "సమాధానం పొందలేకపోయాం. దయచేసి మళ్లీ ప్రయత్నించండి.",
    suggestions: ["అరెకా ఆకులు ఎందుకు పసుపు రంగులోకి మారుతున్నాయి?", "కాయ కుళ్ళు వ్యాధిని ఎలా నివారించాలి?", "చిన్న అరెకా కాయలు ఎందుకు రాలుతున్నాయి?", "నేల ఆరోగ్యాన్ని ఎలా మెరుగుపరచాలి?", "చెట్లు వాడిపోతుంటే ఏమి పరిశీలించాలి?"]
  },
  ta: {
    kicker: "கிசான்மித்ராவிடம் கேளுங்கள்", title: "AI விவசாய உதவியாளர்",
    desc: "பாக்கு நோய்கள், பயிர் பராமரிப்பு, நீர்ப்பாசனம் மற்றும் மண் பற்றி கேளுங்கள்.",
    reply: "பதில் மொழி: தமிழ்", welcome: "இன்று உங்கள் பண்ணைக்கு நான் எப்படி உதவலாம்?",
    prompt: "ஒரு பொதுவான கேள்வியைத் தேர்ந்தெடுக்கவும் அல்லது உங்கள் கேள்வியை எழுதவும்.",
    placeholder: "உங்கள் விவசாயக் கேள்வியை இங்கே எழுதுங்கள்...", send: "அனுப்பு ➤",
    sending: "அனுப்புகிறது...", typing: "கிசான்மித்ரா பதிலைத் தயாரிக்கிறது...",
    clear: "அரட்டையை அழிக்கவும்", note: "AI ஆலோசனை ஆரம்பநிலை மட்டுமே. முக்கிய சிகிச்சைகளை உள்ளூர் வேளாண் நிபுணரிடம் உறுதிப்படுத்தவும்.",
    error: "பதிலைப் பெற முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",
    suggestions: ["பாக்கு இலைகள் ஏன் மஞ்சளாகின்றன?", "காய் அழுகல் நோயை எவ்வாறு தடுப்பது?", "இளம் பாக்குக் காய்கள் ஏன் உதிர்கின்றன?", "மண் ஆரோக்கியத்தை எவ்வாறு மேம்படுத்துவது?", "மரங்கள் வாடினால் என்ன பார்க்க வேண்டும்?"]
  },
  ml: {
    kicker: "കിസാൻമിത്രയോട് ചോദിക്കൂ", title: "AI കർഷക സഹായി",
    desc: "കമുക് രോഗങ്ങൾ, വിള പരിപാലനം, ജലസേചനം, മണ്ണ് എന്നിവയെക്കുറിച്ച് ചോദിക്കൂ.",
    reply: "മറുപടി ഭാഷ: മലയാളം", welcome: "ഇന്ന് നിങ്ങളുടെ കൃഷിയിടത്തെ എങ്ങനെ സഹായിക്കാം?",
    prompt: "ഒരു സാധാരണ ചോദ്യം തിരഞ്ഞെടുക്കുക അല്ലെങ്കിൽ നിങ്ങളുടെ ചോദ്യം ടൈപ്പ് ചെയ്യുക.",
    placeholder: "നിങ്ങളുടെ കൃഷി ചോദ്യം ഇവിടെ എഴുതുക...", send: "അയയ്ക്കുക ➤",
    sending: "അയയ്ക്കുന്നു...", typing: "കിസാൻമിത്ര മറുപടി തയ്യാറാക്കുന്നു...",
    clear: "ചാറ്റ് മായ്ക്കുക", note: "AI നിർദ്ദേശം പ്രാഥമികം മാത്രമാണ്. പ്രധാന ചികിത്സകൾ പ്രാദേശിക കൃഷി വിദഗ്ധനുമായി സ്ഥിരീകരിക്കുക.",
    error: "മറുപടി ലഭിച്ചില്ല. ദയവായി വീണ്ടും ശ്രമിക്കുക.",
    suggestions: ["കമുകിന്റെ ഇലകൾ മഞ്ഞയാകുന്നത് എന്തുകൊണ്ട്?", "കായ് ചീയൽ രോഗം എങ്ങനെ തടയാം?", "ഇളം കമുകിൻ കായ്കൾ കൊഴിയുന്നത് എന്തുകൊണ്ട്?", "മണ്ണിന്റെ ആരോഗ്യം എങ്ങനെ മെച്ചപ്പെടുത്താം?", "മരങ്ങൾ വാടിയാൽ എന്ത് പരിശോധിക്കണം?"]
  }
};

const LANGUAGE_NAMES = {
  en: "English", kn: "Kannada", hi: "Hindi",
  te: "Telugu", ta: "Tamil", ml: "Malayalam"
};

export default function Chatbot({ language = "en" }) {
  const code = LANGUAGE_NAMES[language] ? language : "en";
  const t = ui[code];
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function sendMessage(text = input) {
    const question = String(text || "").trim();
    if (!question || loading) return;

    const history = messages.slice(-8).map((item) => ({
      role: item.role,
      text: item.text
    }));

    setMessages((current) => [...current, { role: "user", text: question }]);
    setInput("");
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: question,
          language: code,
          languageName: LANGUAGE_NAMES[code],
          history
        })
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data.error || data.reply || `Server error (${response.status})`);
      }

      const reply = data.reply || data.answer;
      if (typeof reply !== "string" || !reply.trim()) {
        throw new Error(t.error);
      }

      setMessages((current) => [...current, { role: "assistant", text: reply }]);
    } catch (err) {
      console.error("KisaanMitra chat error:", err);
      setError(err.message || t.error);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    sendMessage();
  }

  function clearChat() {
    setMessages([]);
    setInput("");
    setError("");
  }

  return (
    <section className="chat-section" id="chatbot">
      <div className="chat-header">
        <div>
          <span className="chat-kicker">{t.kicker}</span>
          <h2>{t.title}</h2>
          <p>{t.desc}</p>
          <span className="chat-language-label">{t.reply}</span>
        </div>
        <span className="bot-avatar">🌱</span>
      </div>

      <div className="chat-window" aria-live="polite">
        {messages.length === 0 ? (
          <div className="chat-welcome">
            <span>🧑‍🌾</span>
            <h3>{t.welcome}</h3>
            <p>{t.prompt}</p>
            <div className="suggestion-list">
              {t.suggestions.map((item) => (
                <button key={item} type="button" onClick={() => sendMessage(item)} disabled={loading}>
                  {item}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="message-list">
            {messages.map((message, index) => (
              <div className={`chat-message ${message.role}`} key={`${message.role}-${index}`}>
                <span className="message-avatar">{message.role === "user" ? "👨‍🌾" : "🌱"}</span>
                <div className="message-bubble">{message.text}</div>
              </div>
            ))}
            {loading && <div className="typing-indicator">🌱 {t.typing}</div>}
            <div ref={bottomRef} />
          </div>
        )}
      </div>

      {error && <div className="chat-error" role="alert">{error}</div>}

      <form className="chat-form" onSubmit={handleSubmit}>
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder={t.placeholder}
          aria-label={t.placeholder}
          disabled={loading}
        />
        <button type="submit" disabled={loading || !input.trim()}>
          {loading ? t.sending : t.send}
        </button>
      </form>

      <div className="chat-footer">
        <span>{t.note}</span>
        <button type="button" onClick={clearChat}>{t.clear}</button>
      </div>
    </section>
  );
}
