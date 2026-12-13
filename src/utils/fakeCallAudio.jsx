/**
 * Fake Call Audio & Speech Synthesis Engine
 * Provides native Web Audio API ringtone generator, custom recorded audio clip playback,
 * and Web Speech API dialogue simulator.
 */
import inspectorSharmaVoice from '../assets/inspector_sharma_voice.webm';
import momVoice from '../assets/mom_voice.webm';
import dadVoice from '../assets/dad_voice.webm';
import rachitVoice from '../assets/rachit_voice.webm';

// Ringtone oscillator controller
let audioCtx = null;
let ringInterval = null;
let activeOscillators = [];

// Active recorded voice clip & speech synthesis references
let activeAudioClip = null;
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
 * Scripted Hinglish (Indian) dialogues and Indian acoustic profiles for caller personas
 */
export const CALLER_SCRIPTS = {
  dad: {
    name: "Dad",
    number: "+91 98112 34567",
    avatarBg: "#1e3a8a",
    gender: "male",
    pitch: 0.85,
    rate: 0.92,
    langCode: "en-IN",
    audioUrl: dadVoice,
    script: "Haan beta, kahan pahunche ho? Main main road pe car leke bahar khada hoon. Apni live location bhejo aur jaldi bahar aao, main yahin se dekh raha hoon."
  },
  police: {
    name: "Inspector Sharma (Dispatch)",
    number: "112 Emergency Patrol",
    avatarBg: "#831843",
    gender: "male",
    pitch: 0.8,
    rate: 0.9,
    langCode: "en-IN",
    audioUrl: inspectorSharmaVoice,
    script: "Namaste, main local police patrol unit se Inspector Sharma bol raha hoon. Hum aapki live GPS location track kar rahe hain. Phone par bane rahen aur main road ki taraf aayen, patrol gaadi paas hi hai."
  },
  mom: {
    name: "Mom",
    number: "+91 9588750469",
    avatarBg: "#701a75",
    gender: "female",
    pitch: 1.12,
    rate: 0.94,
    langCode: "en-IN",
    audioUrl: momVoice,
    script: "Arre beta, kahan tak pahunche? Main aur tumhare bhaiya gate par hi khade hokar wait kar rahe hain. Chalte-chalte mujhse baat karte raho, hum tumhe dekh rahe hain."
  },
  friend: {
    name: "Rachit",
    number: "+91 94640 76265",
    avatarBg: "#065f46",
    gender: "male",
    pitch: 0.96,
    rate: 0.96,
    langCode: "en-IN",
    audioUrl: rachitVoice,
    script: "Arre yaar, main bilkul metro station exit ke paas hi khada hoon. Bas seedhe light ki taraf chalte aao, main yahin se wave kar raha hoon!"
  }
};

/**
 * Find the most suitable Indian voice for caller persona
 * @param {string} gender - 'male' | 'female'
 * @param {string} targetLang - BCP-47 tag (default 'en-IN')
 */
function findBestVoice(gender, targetLang = 'en-IN') {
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
  stopCallerDialogue();

  // Play recorded audio clip if caller provides one (e.g., Inspector Sharma)
  if (callerOrText && typeof callerOrText === 'object' && callerOrText.audioUrl) {
    try {
      const audio = new Audio(callerOrText.audioUrl);
      audio.volume = 1.0;
      activeAudioClip = audio;

      audio.onended = () => {
        activeAudioClip = null;
        if (onEnd) onEnd();
      };

      audio.onerror = () => {
        activeAudioClip = null;
        if (onEnd) onEnd();
      };

      audio.play()
        .then(() => {
          if (onStart) onStart();
        })
        .catch((err) => {
          console.warn('Recorded caller audio playback error:', err);
          activeAudioClip = null;
          if (onEnd) onEnd();
        });
      return;
    } catch (err) {
      console.warn('Failed to load recorded caller audio:', err);
      activeAudioClip = null;
    }
  }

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
  let targetLang = 'en-IN';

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
  if (activeAudioClip) {
    try {
      activeAudioClip.pause();
      activeAudioClip.currentTime = 0;
    } catch (_) {}
    activeAudioClip = null;
  }

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch (_) {}
  }
  activeUtterance = null;
}
