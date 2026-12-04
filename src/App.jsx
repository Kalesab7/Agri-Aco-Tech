import { useEffect, useState } from "react";
import Chatbot from "./chatbot.jsx";
import "./App.css";

const languages = [
  { code: "en", name: "English" },
  { code: "kn", name: "ಕನ್ನಡ (Kannada)" },
  { code: "hi", name: "हिन्दी (Hindi)" },
  { code: "te", name: "తెలుగు (Telugu)" },
  { code: "ta", name: "தமிழ் (Tamil)" },
  { code: "ml", name: "മലയാളം (Malayalam)" }
];

const translations = {
  en: {
    language:"Language", tagline:"Smart support for arecanut farmers",
    eyebrow:"YOUR DIGITAL FARMING COMPANION", hero1:"Better care for every", hero2:"arecanut palm.",
    intro:"Get AI-powered crop guidance, identify possible plant problems and ask farming questions in your language.",
    check:"Check your plant", connecting:"Connecting to KisaanMitra server…", connected:"AI server connected",
    noKey:"Server is running, but the Gemini API key is not configured", offline:"Cannot reach backend. Start the server using npm run dev.",
    plantHealth:"AI PLANT HEALTH", detectTitle:"Detect a plant problem",
    uploadDesc:"Upload a clear photograph of an arecanut leaf, fruit or stem.",
    choose:"Choose a plant photograph", uploadHint:"Click to upload JPG, PNG or WEBP · Maximum 5 MB",
    symptoms:"Select plant symptoms", analyze:"Detect plant problem", analyzing:"Analyzing image…",
    report:"Plant health analysis", disclaimer:"AI guidance is preliminary, not a laboratory diagnosis. Confirm serious problems with your local KVK or agriculture/horticulture officer before applying chemicals.",
    features:["Disease detection","Crop care guidance","Treatment advice"],
    featureDesc:["Review plant photographs and identify possible problems.","Understand common weather, irrigation and crop-care risks.","Get practical prevention and next-step recommendations."],
    footer:"Technology to support farmers. Always verify important crop treatments with local agricultural experts.",
    errors:{image:"Please choose a valid image file.",size:"Image must be smaller than 5 MB.",missing:"Please upload a clear arecanut plant image."}
  },
  kn: {
    language:"ಭಾಷೆ", tagline:"ಅಡಿಕೆ ರೈತರಿಗೆ ಸ್ಮಾರ್ಟ್ ಸಹಾಯ",
    eyebrow:"ನಿಮ್ಮ ಡಿಜಿಟಲ್ ಕೃಷಿ ಸಹಾಯಕ", hero1:"ಪ್ರತಿ ಅಡಿಕೆ ಮರಕ್ಕೂ", hero2:"ಉತ್ತಮ ಆರೈಕೆ.",
    intro:"ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ AI ಬೆಳೆ ಸಲಹೆ ಪಡೆಯಿರಿ, ಸಸ್ಯ ಸಮಸ್ಯೆಗಳನ್ನು ಗುರುತಿಸಿ ಮತ್ತು ಕೃಷಿ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಿ.",
    check:"ನಿಮ್ಮ ಗಿಡವನ್ನು ಪರಿಶೀಲಿಸಿ", connecting:"ಕಿಸಾನ್ ಮಿತ್ರ ಸರ್ವರ್ ಸಂಪರ್ಕಿಸಲಾಗುತ್ತಿದೆ…", connected:"AI ಸರ್ವರ್ ಸಂಪರ್ಕಗೊಂಡಿದೆ",
    noKey:"ಸರ್ವರ್ ಚಾಲನೆಯಲ್ಲಿದೆ, ಆದರೆ Gemini API ಕೀ ಹೊಂದಿಸಲಾಗಿಲ್ಲ", offline:"ಸರ್ವರ್ ಸಂಪರ್ಕವಾಗುತ್ತಿಲ್ಲ. npm run dev ಚಲಾಯಿಸಿ.",
    plantHealth:"AI ಸಸ್ಯ ಆರೋಗ್ಯ", detectTitle:"ಸಸ್ಯದ ಸಮಸ್ಯೆ ಗುರುತಿಸಿ",
    uploadDesc:"ಅಡಿಕೆ ಎಲೆ, ಕಾಯಿ ಅಥವಾ ಕಾಂಡದ ಸ್ಪಷ್ಟ ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.",
    choose:"ಸಸ್ಯದ ಚಿತ್ರ ಆಯ್ಕೆಮಾಡಿ", uploadHint:"JPG, PNG ಅಥವಾ WEBP · ಗರಿಷ್ಠ 5 MB",
    symptoms:"ಸಸ್ಯದ ಲಕ್ಷಣ ಆಯ್ಕೆಮಾಡಿ", analyze:"ಸಸ್ಯದ ಸಮಸ್ಯೆ ಪರಿಶೀಲಿಸಿ", analyzing:"ಚಿತ್ರವನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ…",
    report:"ಸಸ್ಯ ಆರೋಗ್ಯ ವರದಿ", disclaimer:"AI ಸಲಹೆ ಪ್ರಾಥಮಿಕ ಮಾತ್ರ; ಇದು ಪ್ರಯೋಗಾಲಯದ ದೃಢೀಕರಣವಲ್ಲ. ಔಷಧಿ ಬಳಸುವ ಮೊದಲು ಸ್ಥಳೀಯ ಕೃಷಿ ತಜ್ಞರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
    features:["ರೋಗ ಪತ್ತೆ","ಬೆಳೆ ಆರೈಕೆ ಸಲಹೆ","ಚಿಕಿತ್ಸೆ ಸಲಹೆ"],
    featureDesc:["ಸಸ್ಯದ ಚಿತ್ರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಸಾಧ್ಯವಾದ ಸಮಸ್ಯೆಗಳನ್ನು ಗುರುತಿಸಿ.","ಹವಾಮಾನ, ನೀರಾವರಿ ಮತ್ತು ಬೆಳೆ ಆರೈಕೆ ಅಪಾಯಗಳನ್ನು ತಿಳಿಯಿರಿ.","ತಡೆಗಟ್ಟುವಿಕೆ ಮತ್ತು ಮುಂದಿನ ಕ್ರಮಗಳ ಸಲಹೆ ಪಡೆಯಿರಿ."],
    footer:"ರೈತರ ನೆರವಿಗಾಗಿ ತಂತ್ರಜ್ಞಾನ. ಬೆಳೆ ಚಿಕಿತ್ಸೆಯನ್ನು ಸ್ಥಳೀಯ ಕೃಷಿ ತಜ್ಞರಿಂದ ದೃಢಪಡಿಸಿಕೊಳ್ಳಿ.",
    errors:{image:"ಸರಿಯಾದ ಚಿತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",size:"ಚಿತ್ರದ ಗಾತ್ರ 5 MB ಗಿಂತ ಕಡಿಮೆ ಇರಬೇಕು.",missing:"ಅಡಿಕೆ ಗಿಡದ ಸ್ಪಷ್ಟ ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ."}
  },
  hi: {
    language:"भाषा", tagline:"सुपारी किसानों के लिए स्मार्ट सहायता",
    eyebrow:"आपका डिजिटल खेती सहायक", hero1:"हर सुपारी के पेड़ की", hero2:"बेहतर देखभाल।",
    intro:"अपनी भाषा में AI फसल मार्गदर्शन पाएं, पौधों की संभावित समस्याएं पहचानें और खेती के सवाल पूछें।",
    check:"अपने पौधे की जांच करें", connecting:"किसानमित्र सर्वर से जुड़ रहा है…", connected:"AI सर्वर जुड़ा हुआ है",
    noKey:"सर्वर चल रहा है, लेकिन Gemini API कुंजी सेट नहीं है", offline:"बैकएंड से संपर्क नहीं हो रहा। npm run dev चलाएं।",
    plantHealth:"AI पौधा स्वास्थ्य", detectTitle:"पौधे की समस्या पहचानें",
    uploadDesc:"सुपारी की पत्ती, फल या तने की स्पष्ट तस्वीर अपलोड करें।",
    choose:"पौधे की तस्वीर चुनें", uploadHint:"JPG, PNG या WEBP · अधिकतम 5 MB",
    symptoms:"पौधे के लक्षण चुनें", analyze:"पौधे की समस्या जांचें", analyzing:"तस्वीर का विश्लेषण हो रहा है…",
    report:"पौधे के स्वास्थ्य की रिपोर्ट", disclaimer:"AI सलाह प्रारंभिक है, प्रयोगशाला निदान नहीं। रसायन लगाने से पहले स्थानीय कृषि विशेषज्ञ से पुष्टि करें।",
    features:["रोग पहचान","फसल देखभाल मार्गदर्शन","उपचार सलाह"],
    featureDesc:["पौधों की तस्वीरों से संभावित समस्याएं पहचानें।","मौसम, सिंचाई और फसल देखभाल के जोखिम समझें।","रोकथाम और अगले कदमों की व्यावहारिक सलाह पाएं।"],
    footer:"किसानों की सहायता के लिए तकनीक। महत्वपूर्ण उपचार स्थानीय कृषि विशेषज्ञ से सत्यापित करें।",
    errors:{image:"कृपया सही तस्वीर चुनें।",size:"तस्वीर 5 MB से छोटी होनी चाहिए।",missing:"सुपारी के पौधे की स्पष्ट तस्वीर अपलोड करें।"}
  },
  te: {
    language:"భాష", tagline:"అరెకా రైతులకు స్మార్ట్ సహాయం",
    eyebrow:"మీ డిజిటల్ వ్యవసాయ సహాయకుడు", hero1:"ప్రతి అరెకా చెట్టుకు", hero2:"మెరుగైన సంరక్షణ.",
    intro:"మీ భాషలో AI పంట సలహాలు పొందండి, మొక్కల సమస్యలను గుర్తించండి, వ్యవసాయ ప్రశ్నలు అడగండి.",
    check:"మీ మొక్కను పరిశీలించండి", connecting:"కిసాన్‌మిత్ర సర్వర్‌కు కనెక్ట్ అవుతోంది…", connected:"AI సర్వర్ కనెక్ట్ అయింది",
    noKey:"సర్వర్ నడుస్తోంది, కానీ Gemini API కీ సెట్ చేయలేదు", offline:"బ్యాకెండ్‌ను చేరలేకపోయాం. npm run dev నడపండి.",
    plantHealth:"AI మొక్క ఆరోగ్యం", detectTitle:"మొక్క సమస్యను గుర్తించండి",
    uploadDesc:"అరెకా ఆకు, కాయ లేదా కాండం యొక్క స్పష్టమైన ఫోటోను అప్‌లోడ్ చేయండి.",
    choose:"మొక్క ఫోటోను ఎంచుకోండి", uploadHint:"JPG, PNG లేదా WEBP · గరిష్టం 5 MB",
    symptoms:"మొక్క లక్షణాలను ఎంచుకోండి", analyze:"మొక్క సమస్యను గుర్తించండి", analyzing:"ఫోటోను విశ్లేషిస్తోంది…",
    report:"మొక్క ఆరోగ్య విశ్లేషణ", disclaimer:"AI సూచనలు ప్రాథమికమైనవి మాత్రమే; ప్రయోగశాల నిర్ధారణ కాదు. రసాయనాలు వాడే ముందు స్థానిక వ్యవసాయ నిపుణుడిని సంప్రదించండి.",
    features:["వ్యాధి గుర్తింపు","పంట సంరక్షణ సూచనలు","చికిత్స సలహా"],
    featureDesc:["మొక్క ఫోటోల ద్వారా సంభావ్య సమస్యలను గుర్తించండి.","వాతావరణం, నీటిపారుదల, పంట సంరక్షణ ప్రమాదాలను తెలుసుకోండి.","నివారణ మరియు తదుపరి చర్యల సూచనలు పొందండి."],
    footer:"రైతులకు సహాయపడే సాంకేతికత. ముఖ్యమైన చికిత్సలను స్థానిక వ్యవసాయ నిపుణులతో నిర్ధారించండి.",
    errors:{image:"దయచేసి సరైన ఫోటోను ఎంచుకోండి.",size:"ఫోటో 5 MB కంటే తక్కువగా ఉండాలి.",missing:"అరెకా మొక్క యొక్క స్పష్టమైన ఫోటోను అప్‌లోడ్ చేయండి."}
  },
  ta: {
    language:"மொழி", tagline:"பாக்கு விவசாயிகளுக்கான ஸ்மார்ட் உதவி",
    eyebrow:"உங்கள் டிஜிட்டல் விவசாய துணை", hero1:"ஒவ்வொரு பாக்கு மரத்திற்கும்", hero2:"சிறந்த பராமரிப்பு.",
    intro:"உங்கள் மொழியில் AI பயிர் வழிகாட்டுதலைப் பெறுங்கள், தாவரப் பிரச்சினைகளை அறிந்து விவசாயக் கேள்விகளைக் கேளுங்கள்.",
    check:"உங்கள் செடியைச் சரிபார்க்கவும்", connecting:"கிசான்மித்ரா சேவையகத்துடன் இணைகிறது…", connected:"AI சேவையகம் இணைக்கப்பட்டது",
    noKey:"சேவையகம் இயங்குகிறது, ஆனால் Gemini API விசை அமைக்கப்படவில்லை", offline:"சேவையகத்தை அணுக முடியவில்லை. npm run dev இயக்கவும்.",
    plantHealth:"AI தாவர ஆரோக்கியம்", detectTitle:"தாவரப் பிரச்சினையைக் கண்டறியவும்",
    uploadDesc:"பாக்கு இலை, காய் அல்லது தண்டின் தெளிவான படத்தைப் பதிவேற்றவும்.",
    choose:"தாவரப் படத்தைத் தேர்ந்தெடுக்கவும்", uploadHint:"JPG, PNG அல்லது WEBP · அதிகபட்சம் 5 MB",
    symptoms:"தாவர அறிகுறிகளைத் தேர்ந்தெடுக்கவும்", analyze:"தாவரப் பிரச்சினையைச் சரிபார்க்கவும்", analyzing:"படம் பகுப்பாய்வு செய்யப்படுகிறது…",
    report:"தாவர ஆரோக்கிய அறிக்கை", disclaimer:"AI ஆலோசனை ஆரம்பநிலை மட்டுமே; ஆய்வக உறுதி அல்ல. இரசாயனங்களைப் பயன்படுத்துவதற்கு முன் உள்ளூர் வேளாண் நிபுணரை அணுகவும்.",
    features:["நோய் கண்டறிதல்","பயிர் பராமரிப்பு வழிகாட்டுதல்","சிகிச்சை ஆலோசனை"],
    featureDesc:["தாவரப் படங்களை ஆய்வு செய்து சாத்தியமான பிரச்சினைகளை அறியவும்.","வானிலை, நீர்ப்பாசனம் மற்றும் பயிர் பராமரிப்பு அபாயங்களைப் புரிந்துகொள்ளவும்.","தடுப்பு மற்றும் அடுத்த நடவடிக்கைகளுக்கான ஆலோசனைகளைப் பெறவும்."],
    footer:"விவசாயிகளுக்கு உதவும் தொழில்நுட்பம். முக்கியமான பயிர் சிகிச்சைகளை உள்ளூர் நிபுணர்களிடம் உறுதிப்படுத்தவும்.",
    errors:{image:"சரியான படத்தைத் தேர்ந்தெடுக்கவும்.",size:"படம் 5 MB-க்கு குறைவாக இருக்க வேண்டும்.",missing:"தெளிவான பாக்கு செடி படத்தைப் பதிவேற்றவும்."}
  },
  ml: {
    language:"ഭാഷ", tagline:"കമുക് കർഷകർക്കുള്ള സ്മാർട്ട് സഹായം",
    eyebrow:"നിങ്ങളുടെ ഡിജിറ്റൽ കൃഷി സഹായി", hero1:"ഓരോ കമുകിനും", hero2:"മികച്ച പരിചരണം.",
    intro:"നിങ്ങളുടെ ഭാഷയിൽ AI വിള മാർഗ്ഗനിർദ്ദേശം നേടുക, ചെടികളുടെ പ്രശ്നങ്ങൾ തിരിച്ചറിയുക, കൃഷി ചോദ്യങ്ങൾ ചോദിക്കുക.",
    check:"ചെടി പരിശോധിക്കുക", connecting:"കിസാൻമിത്ര സെർവറുമായി ബന്ധിപ്പിക്കുന്നു…", connected:"AI സെർവർ ബന്ധിപ്പിച്ചു",
    noKey:"സെർവർ പ്രവർത്തിക്കുന്നു, പക്ഷേ Gemini API കീ സജ്ജമാക്കിയിട്ടില്ല", offline:"ബാക്കെൻഡുമായി ബന്ധപ്പെടാനായില്ല. npm run dev പ്രവർത്തിപ്പിക്കുക.",
    plantHealth:"AI സസ്യ ആരോഗ്യം", detectTitle:"ചെടിയുടെ പ്രശ്നം കണ്ടെത്തുക",
    uploadDesc:"കമുകിന്റെ ഇല, കായ് അല്ലെങ്കിൽ തണ്ടിന്റെ വ്യക്തമായ ചിത്രം അപ്‌ലോഡ് ചെയ്യുക.",
    choose:"ചെടിയുടെ ചിത്രം തിരഞ്ഞെടുക്കുക", uploadHint:"JPG, PNG അല്ലെങ്കിൽ WEBP · പരമാവധി 5 MB",
    symptoms:"ചെടിയുടെ ലക്ഷണങ്ങൾ തിരഞ്ഞെടുക്കുക", analyze:"ചെടിയുടെ പ്രശ്നം പരിശോധിക്കുക", analyzing:"ചിത്രം വിശകലനം ചെയ്യുന്നു…",
    report:"സസ്യ ആരോഗ്യ വിശകലനം", disclaimer:"AI നിർദ്ദേശം പ്രാഥമികം മാത്രമാണ്; ലാബ് രോഗനിർണയം അല്ല. രാസവസ്തുക്കൾ ഉപയോഗിക്കുന്നതിന് മുമ്പ് പ്രാദേശിക കൃഷി വിദഗ്ധനെ സമീപിക്കുക.",
    features:["രോഗം തിരിച്ചറിയൽ","വിള പരിപാലന മാർഗ്ഗനിർദ്ദേശം","ചികിത്സാ നിർദ്ദേശം"],
    featureDesc:["ചെടിയുടെ ചിത്രങ്ങൾ പരിശോധിച്ച് സാധ്യതയുള്ള പ്രശ്നങ്ങൾ തിരിച്ചറിയുക.","കാലാവസ്ഥ, ജലസേചനം, വിള പരിപാലന അപകടങ്ങൾ മനസ്സിലാക്കുക.","പ്രതിരോധത്തിനും തുടർനടപടികൾക്കും പ്രായോഗിക നിർദ്ദേശങ്ങൾ നേടുക."],
    footer:"കർഷകരെ സഹായിക്കുന്ന സാങ്കേതികവിദ്യ. പ്രധാന വിള ചികിത്സകൾ പ്രാദേശിക കൃഷി വിദഗ്ധരുമായി സ്ഥിരീകരിക്കുക.",
    errors:{image:"ശരിയായ ചിത്രം തിരഞ്ഞെടുക്കുക.",size:"ചിത്രം 5 MB-ൽ താഴെയായിരിക്കണം.",missing:"കമുകിന്റെ വ്യക്തമായ ചിത്രം അപ്‌ലോഡ് ചെയ്യുക."}
  }
};

const symptomOptions = [
  "Brown spots on leaves", "Yellowing of leaves", "Leaf tips drying",
  "Yellowing and wilting", "Fruit or nut drop", "Stem bleeding or trunk lesions",
  "White powder or fungal growth", "Small or damaged nuts",
  "Root or collar damage", "Other / not sure"
];

export default function App() {
  const [language, setLanguage] = useState("en");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [symptoms, setSymptoms] = useState(symptomOptions[0]);
  const [analysis, setAnalysis] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [backendStatus, setBackendStatus] = useState("checking");
  const t = translations[language] || translations.en;

  useEffect(() => {
    let active = true;
    fetch("/api/health")
      .then((response) => { if (!response.ok) throw new Error(); return response.json(); })
      .then((data) => { if (active) setBackendStatus(data.apiKeyConfigured ? "ready" : "no-key"); })
      .catch(() => { if (active) setBackendStatus("offline"); });
    return () => { active = false; };
  }, []);

  function handleImageChange(event) {
    const file = event.target.files?.[0];
    setError("");
    setAnalysis("");
    if (!file) return;
    if (!file.type.startsWith("image/")) { setError(t.errors.image); return; }
    if (file.size > 5 * 1024 * 1024) { setError(t.errors.size); return; }
    if (preview) URL.revokeObjectURL(preview);
    setImage(file);
    setPreview(URL.createObjectURL(file));
  }

  async function detectDisease(event) {
    event.preventDefault();
    setError("");
    setAnalysis("");
    if (!image) { setError(t.errors.missing); return; }

    const formData = new FormData();
    formData.append("image", image);
    formData.append("symptoms", symptoms);
    formData.append("language", language);

    setLoading(true);
    try {
      const response = await fetch("/api/analyze", { method: "POST", body: formData });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || `Request failed (${response.status})`);
      setAnalysis(data.analysis || "No analysis was returned.");
    } catch (err) {
      setError(err.message || "Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="KisaanMitra AI home">
          <span className="brand-icon">🌱</span>
          <span><strong>KisaanMitra AI</strong><small>{t.tagline}</small></span>
        </a>
        <label className="language-picker">
          <span>{t.language}</span>
          <select value={language} onChange={(e) => setLanguage(e.target.value)}>
            {languages.map((item) => <option key={item.code} value={item.code}>{item.name}</option>)}
          </select>
        </label>
      </header>

      <main id="home" className="main-content">
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow">{t.eyebrow}</span>
            <h1>{t.hero1} <span>{t.hero2}</span></h1>
            <p>{t.intro}</p>
            <a className="hero-link" href="#disease-check">{t.check} <span>↓</span></a>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="hero-circle">🌴</div>
            <span className="floating-leaf leaf-one">🍃</span>
            <span className="floating-leaf leaf-two">🌿</span>
          </div>
        </section>

        <section className="status-line" aria-live="polite">
          <span className={`status-dot ${backendStatus === "ready" ? "online" : ""}`}></span>
          {backendStatus === "checking" && t.connecting}
          {backendStatus === "ready" && t.connected}
          {backendStatus === "no-key" && t.noKey}
          {backendStatus === "offline" && t.offline}
        </section>

        <section id="disease-check" className="section-card disease-section">
          <div className="section-heading">
            <div>
              <span className="section-kicker">{t.plantHealth}</span>
              <h2>{t.detectTitle}</h2>
              <p>{t.uploadDesc}</p>
            </div>
            <span className="heading-emoji">🔎</span>
          </div>

          <form onSubmit={detectDisease}>
            <label className="upload-box">
              {preview ? <img className="image-preview" src={preview} alt="Selected arecanut plant" /> :
                <span className="upload-placeholder"><span className="upload-icon">📷</span><strong>{t.choose}</strong><span>{t.uploadHint}</span></span>}
              <input type="file" accept="image/*" onChange={handleImageChange} />
            </label>

            <label className="field-label" htmlFor="symptoms">{t.symptoms}</label>
            <select id="symptoms" className="symptom-select" value={symptoms} onChange={(e) => setSymptoms(e.target.value)}>
              {symptomOptions.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>

            <button className="primary-button detect-button" type="submit" disabled={loading}>
              {loading ? <><span className="spinner"></span> {t.analyzing}</> : `🔍  ${t.analyze}`}
            </button>
          </form>

          {error && <div className="message-box error-box" role="alert">{error}</div>}
          {analysis && (
            <article className="analysis-result">
              <div className="result-title"><span>🌿</span><h3>{t.report}</h3></div>
              <div className="result-content">{analysis}</div>
              <p className="disclaimer">{t.disclaimer}</p>
            </article>
          )}
        </section>

        <section className="feature-grid" aria-label="KisaanMitra features">
          {t.features.map((title, index) => (
            <article className="feature-card" key={title}>
              <span>{["🌱", "🌦️", "🧑‍🌾"][index]}</span><h3>{title}</h3><p>{t.featureDesc[index]}</p>
            </article>
          ))}
        </section>

        <Chatbot language={language} />

        <footer className="footer">
          <strong>🌱 KisaanMitra AI</strong>
          <span>{t.footer}</span>
        </footer>
      </main>
    </div>
  );
}
