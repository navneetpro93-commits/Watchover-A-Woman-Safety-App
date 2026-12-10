/**
 * Fake Call Audio & Speech Synthesis Engine
 * Provides native Web Audio API ringtone generator and bulletproof Web Speech API dialogue simulator.
 * Solves Chromium / Safari voice loading, garbage collection, and pause bugs.
 */

// Ringtone oscillator controller
let audioCtx = null;
let ringInterval = null;
let activeOscillators = [];

// Speech synthesis references (persisted globally to prevent Chromium GC bug)
let activeUtterance = null;
let availableVoices = [];

// Pre-load available system voices asynchronously
function populateVoices() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    availableVoices = window.speechSynthesis.getVoices() || [];
  }
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  populateVoices();
  if (window.speechSynthesis.onvoiceschanged !== undefined) {
    window.speechSynthesis.onvoiceschanged = populateVoices;
  }
}

/**
 * Pre-unlock Web Audio and SpeechSynthesis during a user interaction gesture
 */
export function unlockAudio() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    if (!audioCtx || audioCtx.state === 'closed') {
      audioCtx = new AudioContext();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    if ('speechSynthesis' in window && window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }
  } catch (e) {
    console.warn("Audio unlock notice:", e);
  }
}

/**
 * Start simulated smartphone ringing sound using Web Audio API
 */
export function startRingtone() {
  stopRingtone();

  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;

    if (!audioCtx || audioCtx.state === 'closed') {
      audioCtx = new AudioContext();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    const playRingCycle = () => {
      if (!audioCtx || audioCtx.state === 'closed') return;

      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }

      // Dual-tone standard telephone ring (440Hz + 480Hz)
      const osc1 = audioCtx.createOscillator();
      const osc2 = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();

      osc1.type = 'sine';
      osc2.type = 'sine';
      osc1.frequency.setValueAtTime(440, audioCtx.currentTime);
      osc2.frequency.setValueAtTime(480, audioCtx.currentTime);

      // Volume envelope: smooth fade-in and burst
      gainNode.gain.setValueAtTime(0.01, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.3, audioCtx.currentTime + 0.1);
      gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime + 1.6);
      gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 1.8);

      osc1.connect(gainNode);
      osc2.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      osc1.start(audioCtx.currentTime);
      osc2.start(audioCtx.currentTime);
      osc1.stop(audioCtx.currentTime + 1.85);
      osc2.stop(audioCtx.currentTime + 1.85);

      activeOscillators = [osc1, osc2];
    };

    // First ring immediately
    playRingCycle();

    // Repeat ring cycle every 3.5 seconds
    ringInterval = setInterval(() => {
      playRingCycle();
    }, 3500);
  } catch (error) {
    console.warn("Unable to initialize ringtone audio context:", error);
  }
}

/**
 * Stop any ongoing ringing sound without destroying the unlocked audio context
 */
export function stopRingtone() {
  if (ringInterval) {
    clearInterval(ringInterval);
    ringInterval = null;
  }

  activeOscillators.forEach((osc) => {
    try {
      osc.stop();
      osc.disconnect();
    } catch (_) {}
  });
  activeOscillators = [];
}

/**
 * Supported Fake Call Voice Languages
 */
export const VOICE_LANGUAGES = [
  { id: 'hi', label: 'Hindi (हिंदी)', langCode: 'hi-IN' },
  { id: 'hinglish', label: 'Hinglish (Indian)', langCode: 'en-IN' },
  { id: 'en', label: 'Indian English', langCode: 'en-IN' },
  { id: 'pa', label: 'Punjabi (ਪੰਜਾਬੀ)', langCode: 'pa-IN' },
  { id: 'kn', label: 'Kannada (ಕನ್ನಡ)', langCode: 'kn-IN' }
];

/**
 * Scripted human-translated dialogues and Indian acoustic profiles for caller personas
 */
export const CALLER_SCRIPTS = {
  dad: {
    name: "Dad",
    number: "+91 98112 34567",
    avatarBg: "#1e3a8a",
    gender: "male",
    pitch: 0.85,
    rate: 0.92,
    scripts: {
      hi: "हाँ बेटा, कहाँ पहुँचे हो? मैं मेन रोड पर गाड़ी लेकर बाहर खड़ा हूँ। अपनी लाइव लोकेशन भेजो और जल्दी बाहर आओ, मैं यहीं से देख रहा हूँ।",
      hinglish: "Haan beta, kahan pahunche ho? Main main road pe car leke bahar khada hoon. Apni live location bhejo aur jaldi bahar aao, main yahin se dekh raha hoon.",
      en: "Beta, where have you reached? I am parked right outside on the main road with the car. Share your live location and come out quickly, I am watching the road.",
      pa: "ਹਾਂ ਬੇਟਾ, ਕਿੱਥੇ ਪਹੁੰਚੇ ਹੋ? ਮੈਂ ਮੇਨ ਰੋਡ ਉੱਤੇ ਗੱਡੀ ਲੈ ਕੇ ਬਾਹਰ ਖੜ੍ਹਾ ਹਾਂ। ਆਪਣੀ ਲਾਈਵ ਲੋਕੇਸ਼ਨ ਭੇਜੋ ਤੇ ਜਲਦੀ ਬਾਹਰ ਆਓ।",
      kn: "ಹಲೋ ಮಗು, ಎಲ್ಲಿಗೆ ಬಂದಿದ್ದೀಯಾ? ನಾನು ಮುಖ್ಯ ರಸ್ತೆಯಲ್ಲಿ ಕಾರಿನೊಂದಿಗೆ ಹೊರಗೆ ಕಾಯುತ್ತಿದ್ದೇನೆ. ನಿನ್ನ ಲೈವ್ ಲೊಕೇಶನ್ ಕಳುಹಿಸು ಮತ್ತು ಬೇಗ ಹೊರಗೆ ಬಾ."
    },
    script: "हाँ बेटा, कहाँ पहुँचे हो? मैं मेन रोड पर गाड़ी लेकर बाहर खड़ा हूँ। अपनी लाइव लोकेशन भेजो और जल्दी बाहर आओ, मैं यहीं से देख रहा हूँ।"
  },
  police: {
    name: "Inspector Sharma (Dispatch)",
    number: "112 Emergency Patrol",
    avatarBg: "#831843",
    gender: "male",
    pitch: 0.8,
    rate: 0.9,
    scripts: {
      hi: "नमस्ते, मैं लोकल पुलिस पेट्रोल यूनिट से इंस्पेक्टर शर्मा बोल रहा हूँ। हम आपकी लाइव जीपीएस लोकेशन ट्रैक कर रहे हैं। फोन पर बने रहें और रोशनी वाली मुख्य सड़क की तरफ आएं, हमारी गाड़ी पास ही है।",
      hinglish: "Namaste, main local police patrol unit se Inspector Sharma bol raha hoon. Hum aapki live GPS location track kar rahe hain. Phone par bane rahen aur main road ki taraf aayen, patrol gaadi paas hi hai.",
      en: "Hello, this is Inspector Sharma from the local police patrol unit. We are tracking your live GPS coordinates. Stay on the line and walk towards the well-lit main road, our patrol vehicle is right nearby.",
      pa: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ, ਮੈਂ ਲੋਕਲ ਪੁਲਿਸ ਪੈਟਰੋਲ ਯੂਨਿਟ ਤੋਂ ਇੰਸਪੈਕਟਰ ਸ਼ਰਮਾ ਬੋਲ ਰਿਹਾ ਹਾਂ। ਅਸੀਂ ਤੁਹਾਡੀ ਲਾਈਵ ਲੋਕੇਸ਼ਨ ਟ੍ਰੈਕ ਕਰ ਰਹੇ ਹਾਂ, ਮੇਨ ਰੋਡ ਵੱਲ ਆਓ, ਸਾਡੀ ਗੱਡੀ ਨੇੜੇ ਹੀ ਹੈ।",
      kn: "ನಮಸ್ಕಾರ, ನಾನು ಸ್ಥಳೀಯ ಪೊಲೀಸ್ ಗಸ್ತು ಪಡೆಯಿಂದ ಇನ್ಸ್‌ಪೆಕ್ಟರ್ ಶರ್ಮಾ ಮಾತನಾಡುತ್ತಿದ್ದೇನೆ. ನಾವು ನಿಮ್ಮ ಲೈವ್ ಜಿಪಿಎಸ್ ಟ್ರ್ಯಾಕ್ ಮಾಡುತ್ತಿದ್ದೇವೆ. ಬೆಳಕಿರುವ ಮುಖ್ಯ ರಸ್ತೆ ಕಡೆ ಬನ್ನಿ, ನಮ್ಮ ವಾಹನ ಹತ್ತಿರದಲ್ಲೇ ಇದೆ."
    },
    script: "नमस्ते, मैं लोकल पुलिस पेट्रोल यूनिट से इंस्पेक्टर शर्मा बोल रहा हूँ। हम आपकी लाइव जीपीएस लोकेशन ट्रैक कर रहे हैं। फोन पर बने रहें और रोशनी वाली मुख्य सड़क की तरफ आएं, हमारी गाड़ी पास ही है।"
  },
  mom: {
    name: "Mom",
    number: "+91 9588750469",
    avatarBg: "#701a75",
    gender: "female",
    pitch: 1.12,
    rate: 0.94,
    scripts: {
      hi: "अरे बेटा, कहाँ तक पहुँचे? मैं और तुम्हारे भैया गेट पर ही खड़े होकर इंतज़ार कर रहे हैं। चलते-चलते मुझसे बात करते रहो, हम तुम्हें सामने से आते हुए देख रहे हैं।",
      hinglish: "Arre beta, kahan tak pahunche? Main aur tumhare bhaiya gate par hi khade hokar wait kar rahe hain. Chalte-chalte mujhse baat karte raho, hum dekh rahe hain.",
      en: "Hello beta, where have you reached? Your brother and I are already waiting right at the gate. Keep talking to me while you walk, we can see you coming.",
      pa: "ਹਾਂਜੀ ਬੇਟਾ, ਕਿੱਥੇ ਕੁ ਪਹੁੰਚੇ? ਮੈਂ ਤੇ ਤੇਰਾ ਭਰਾ ਗੇਟ ਉੱਤੇ ਹੀ ਖੜ੍ਹੇ ਉਡੀਕ ਕਰ ਰਹੇ ਹਾਂ। ਤੁਰਦੇ-ਤੁਰਦੇ ਮੇਰੇ ਨਾਲ ਗੱਲ ਕਰਦੇ ਰਹੋ, ਅਸੀਂ ਤੈਨੂੰ ਦੇਖ ਰਹੇ ਹਾਂ।",
      kn: "ಹಲೋ ಮಗು, ಎಲ್ಲಿಯವರೆಗೆ ಬಂದಿದ್ದೀಯಾ? ನಾನು ಮತ್ತು ನಿನ್ನ ಅಣ್ಣ ಗೇಟ್ ಹತ್ತಿರವೇ ಕಾಯುತ್ತಿದ್ದೇವೆ. ನಡೆಯುತ್ತಾ ನನ್ನೊಂದಿಗೆ ಮಾತನಾಡುತ್ತಿರು, ನಾವು ನಿನ್ನನ್ನು ನೋಡುತ್ತಿದ್ದೇವೆ."
    },
    script: "अरे बेटा, कहाँ तक पहुँचे? मैं और तुम्हारे भैया गेट पर ही खड़े होकर इंतज़ार कर रहे हैं। चलते-चलते मुझसे बात करते रहो, हम तुम्हें सामने से आते हुए देख रहे हैं।"
  },
  friend: {
    name: "Rachit (Friend)",
    number: "+91 94640 76265",
    avatarBg: "#065f46",
    gender: "male",
    pitch: 0.96,
    rate: 0.96,
    scripts: {
      hi: "अरे भाई, मैं बिल्कुल मेट्रो स्टेशन के बाहर ही खड़ा हूँ। बस सीधे लाइट की तरफ चलते आओ, मैं यहीं से हाथ हिला रहा हूँ, एक मिनट में पहुँच जाओगे!",
      hinglish: "Arre yaar, main bilkul metro station exit ke paas hi khada hoon. Bas seedhe light ki taraf chalte aao, main yahin se wave kar raha hoon!",
      en: "Hey! I am standing right outside the metro station exit. Just keep walking straight towards the lights, I am waving at you right now!",
      pa: "ਓਏ ਯਾਰ, ਮੈਂ ਬਿਲਕੁਲ ਮੈਟਰੋ ਸਟੇਸ਼ਨ ਦੇ ਬਾਹਰ ਹੀ ਖੜ੍ਹਾ ਹਾਂ। ਬਸ ਸਿੱਧਾ ਲਾਈਟਾਂ ਵੱਲ ਤੁਰਿਆ ਆ, ਮੈਂ ਇੱਥੋਂ ਹੀ ਹੱਥ ਹਿਲਾ ਰਿਹਾ ਹਾਂ!",
      kn: "ಹೇ, ನಾನು ಮೆಟ್ರೋ ಸ್ಟೇಷನ್ ಎಕ್ಸಿಟ್ ಹತ್ತಿರವೇ ನಿಂತಿದ್ದೇನೆ. ನೇರವಾಗಿ ಬೆಳಕಿನ ಕಡೆ ನಡೆಯುತ್ತಾ ಬಾ, ನಾನು ಇಲ್ಲೇ ಕೈ ಬೀಸುತ್ತಿದ್ದೇನೆ!"
    },
    script: "अरे भाई, मैं बिल्कुल मेट्रो स्टेशन के बाहर ही खड़ा हूँ। बस सीधे लाइट की तरफ चलते आओ, मैं यहीं से हाथ हिला रहा हूँ, एक मिनट में पहुँच जाओगे!"
  }
};

/**
 * Find the most suitable Indian voice for caller persona and language
 * @param {string} gender - 'male' | 'female'
 * @param {string} targetLang - BCP-47 tag like 'hi-IN', 'en-IN', 'pa-IN', 'kn-IN'
 */
function findBestVoice(gender, targetLang = 'hi-IN') {
  if (!availableVoices.length && typeof window !== 'undefined' && 'speechSynthesis' in window) {
    availableVoices = window.speechSynthesis.getVoices() || [];
  }

  if (!availableVoices.length) return null;

  const normalizedGender = (gender || 'male').toLowerCase();
  const langPrefix = targetLang.split('-')[0].toLowerCase();

  // 1. Exact language match (e.g. hi-IN, en-IN, pa-IN, kn-IN)
  const exactLangVoices = availableVoices.filter(
    (v) => v.lang.toLowerCase() === targetLang.toLowerCase() || v.lang.toLowerCase().startsWith(`${langPrefix}-`)
  );

  // 2. Any Indian voice pool (Lekha, Rishi, Veena, Neerja, Prabhat, Swara, Madhur, Google हिन्दी, etc.)
  const indianVoices = availableVoices.filter(
    (v) => v.lang.toLowerCase().includes('in') || /lekha|rishi|veena|neerja|prabhat|swara|madhur|hindi|india/i.test(v.name)
  );

  const femaleRegex = /female|lekha|veena|neerja|swara|zira|samantha|karen|victoria|moira|kalpana|heera|aditi|raveena/i;
  const maleRegex = /male|rishi|prabhat|madhur|hemant|david|george|alex|daniel|arjun/i;

  const pickByGender = (pool) => {
    if (!pool.length) return null;
    if (normalizedGender === 'female') {
      return pool.find((v) => femaleRegex.test(v.name)) || pool[0];
    }
    return pool.find((v) => maleRegex.test(v.name)) || pool[0];
  };

  if (exactLangVoices.length) {
    return pickByGender(exactLangVoices);
  }

  if (indianVoices.length) {
    return pickByGender(indianVoices);
  }

  // Fallback to any English voice
  const englishVoice = availableVoices.find((v) => v.lang.startsWith('en'));
  return englishVoice || availableVoices[0] || null;
}

/**
 * Speak simulated caller dialogue using browser native SpeechSynthesis
 * Resilient against Chrome cancellation drops and voice unready states.
 * 
 * @param {Object|string} callerOrText - Caller profile object or text
 * @param {Function} onStart - Callback when audio actually starts playing
 * @param {Function} onEnd - Callback when speech finishes
 */
export function speakCallerDialogue(callerOrText, onStart, onEnd) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    if (onStart) onStart();
    if (onEnd) onEnd();
    return;
  }

  // Normalize parameters
  let text = '';
  let pitch = 1.0;
  let rate = 0.92;
  let gender = 'male';
  let targetLang = 'hi-IN';

  if (typeof callerOrText === 'string') {
    text = callerOrText;
  } else if (callerOrText && typeof callerOrText === 'object') {
    text = callerOrText.script || '';
    pitch = callerOrText.pitch || 1.0;
    rate = callerOrText.rate || 0.92;
    gender = callerOrText.gender || 'male';
    targetLang = callerOrText.langCode || 'hi-IN';
  }

  if (!text) {
    if (onEnd) onEnd();
    return;
  }

  // Cancel prior speech & unpause synthesis engine
  try {
    window.speechSynthesis.cancel();
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }
  } catch (_) {}

  // A slight delay prevents Chrome from aborting immediately after cancel()
  setTimeout(() => {
    try {
      // Resume in case browser suspended audio
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.text = text;
      utterance.rate = rate;
      utterance.pitch = pitch;
      utterance.volume = 1.0; // Full volume
      utterance.lang = targetLang;

      // Assign matching Indian voice
      const bestVoice = findBestVoice(gender, targetLang);
      if (bestVoice) {
        utterance.voice = bestVoice;
        utterance.lang = bestVoice.lang || targetLang;
      }

      utterance.onstart = () => {
        if (onStart) onStart();
      };

      utterance.onend = () => {
        activeUtterance = null;
        if (onEnd) onEnd();
      };

      utterance.onerror = (e) => {
        console.warn("SpeechSynthesis error:", e);
        activeUtterance = null;
        if (onEnd) onEnd();
      };

      // Keep reference on module scope to prevent Chromium garbage collection bug
      activeUtterance = utterance;

      window.speechSynthesis.speak(utterance);

      // Chrome bug workaround: if paused or stuck, force resume after 150ms
      setTimeout(() => {
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }
      }, 150);
    } catch (err) {
      console.error("Speech synthesis invocation failed:", err);
      if (onEnd) onEnd();
    }
  }, 80);
}

/**
 * Stop any active caller dialogue
 */
export function stopCallerDialogue() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch (_) {}
  }
  activeUtterance = null;
}
