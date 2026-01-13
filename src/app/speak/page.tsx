'use client';

import { useState, useRef, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAppContext } from '@/context/AppContext';
import AudioVisualizer from '@/components/AudioVisualizer';
import WeeklyReportModal from '@/components/WeeklyReportModal';

// Language Config
const LANGUAGES = [
  { id: 'english-us', name: 'English (US)', code: 'us', locale: 'en-US', flag: 'us' },
  { id: 'english-uk', name: 'English (UK)', code: 'gb', locale: 'en-GB', flag: 'gb' },
  { id: 'hindi', name: 'Hindi', code: 'in', locale: 'hi-IN', flag: 'in' },
  { id: 'telugu', name: 'Telugu', code: 'in', locale: 'te-IN', flag: 'in' },
  { id: 'tamil', name: 'Tamil', code: 'in', locale: 'ta-IN', flag: 'in' },
  { id: 'kannada', name: 'Kannada', code: 'in', locale: 'kn-IN', flag: 'in' },
  { id: 'malayalam', name: 'Malayalam', code: 'in', locale: 'ml-IN', flag: 'in' },
  { id: 'marathi', name: 'Marathi', code: 'in', locale: 'mr-IN', flag: 'in' },
  { id: 'bengali', name: 'Bengali', code: 'in', locale: 'bn-IN', flag: 'in' },
  { id: 'gujarati', name: 'Gujarati', code: 'in', locale: 'gu-IN', flag: 'in' },
  { id: 'punjabi', name: 'Punjabi', code: 'in', locale: 'pa-IN', flag: 'in' },
  { id: 'spanish-es', name: 'Spanish (Spain)', code: 'es', locale: 'es-ES', flag: 'es' },
  { id: 'spanish-mx', name: 'Spanish (Mexico)', code: 'mx', locale: 'es-MX', flag: 'mx' },
  { id: 'french', name: 'French', code: 'fr', locale: 'fr-FR', flag: 'fr' },
  { id: 'german', name: 'German', code: 'de', locale: 'de-DE', flag: 'de' },
  { id: 'italian', name: 'Italian', code: 'it', locale: 'it-IT', flag: 'it' },
  { id: 'japanese', name: 'Japanese', code: 'jp', locale: 'ja-JP', flag: 'jp' },
  { id: 'chinese', name: 'Chinese', code: 'cn', locale: 'zh-CN', flag: 'cn' },
  { id: 'portuguese-br', name: 'Portuguese (Brazil)', code: 'br', locale: 'pt-BR', flag: 'br' },
  { id: 'russian', name: 'Russian', code: 'ru', locale: 'ru-RU', flag: 'ru' },
  { id: 'arabic', name: 'Arabic', code: 'sa', locale: 'ar-SA', flag: 'sa' },
];

// Types
interface Message {
  id: number;
  sender: 'ai' | 'user';
  text: string;
  translation?: string;
}

// Speech Recognition Types
interface SpeechRecognitionEvent {
  results: {
    [index: number]: {
      [index: number]: {
        transcript: string;
      };
      isFinal: boolean;
    };
    length: number;
  } & Iterable<any>;
}

interface SpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  onresult: (event: SpeechRecognitionEvent) => void;
  onerror: (event: any) => void;
  onend: () => void;
}

// Inner component that uses search params
const SpeakContent = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { state, dispatch } = useAppContext();

  // Context from Params
  const levelTopic = searchParams.get('topic');
  const levelDifficulty = searchParams.get('difficulty');
  const levelId = searchParams.get('levelId');

  // AI Persona - Always prefer global state, fallback to param or default
  const companionName = state.user?.aiCompanion || 'Maya';

  // State
  const [messages, setMessages] = useState<Message[]>([]);
  const [isRecording, setIsRecording] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showVisualizer, setShowVisualizer] = useState(false);
  const [isAiSpeaking, setIsAiSpeaking] = useState(false);
  const [inputMode, setInputMode] = useState<'voice' | 'keyboard'>('voice');
  const [textInput, setTextInput] = useState('');

  // New Features State
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);
  const [showTranslations, setShowTranslations] = useState(false);
  const [showReport, setShowReport] = useState(false);
  const [sessionMinutes, setSessionMinutes] = useState(0);
  const [rewardEmote, setRewardEmote] = useState<{ name: string; icon: string } | null>(null);
  const [currentPromptIndex, setCurrentPromptIndex] = useState(0);
  const [activeLesson, setActiveLesson] = useState<any>(null);

  // Persistence Key
  const STORAGE_KEY = 'stitch_speak_session';

  const handleFinishSession = () => {
    const { decideNextLesson } = require('@/lib/ai');

    // Mock performance metrics for demo (replace with real DB metrics in prod)
    const mockMetrics = {
      score: Math.floor(Math.random() * 30) + 70, // 70-100
      attempts: 1,
      pronunciation_score: Math.floor(Math.random() * 20) + 75 // 75-95
    };

    const decision = decideNextLesson(mockMetrics);

    // Show notification based on AI decision
    dispatch({
      type: 'ADD_NOTIFICATION',
      payload: {
        id: 'adaptive-feedback',
        type: decision.difficultyAdjustment > 0 ? 'level' : 'info',
        title: decision.difficultyAdjustment > 0 ? "Level Up Attempt!" : "Great Practice!",
        message: decision.message,
        duration: 5000
      }
    });

    // Original Reward Logic (Simplified)
    if (mockMetrics.score > 85 && state.user) {
      const unlocked = state.user.unlockedEmotes || ['none', 'idle'];
      const locked = ALL_EMOTES.filter(e => !unlocked.includes(e.id));
      if (locked.length > 0) {
        const picked = locked[Math.floor(Math.random() * locked.length)];
        setRewardEmote(picked);
        dispatch({ type: 'UNLOCK_EMOTE', payload: picked.id });
      }
    }
    setShowReport(true);
    // Clear session on finish
    localStorage.removeItem(STORAGE_KEY);
  };

  const handleRetry = () => {
    setMessages([]);
    setCurrentPromptIndex(0);
    setShowReport(false);
    hasInitialized.current = false;
    localStorage.removeItem(STORAGE_KEY);
    // trigger initSession again
    window.location.reload(); // Simple way to reset everything for this level
  };

  const ALL_EMOTES = [
    { id: 'walking', name: 'Walking', icon: 'directions_walk' },
    { id: 'slow_orc_walk', name: 'Slow Walk', icon: 'pest_control' },
    { id: 'running', name: 'Running', icon: 'directions_run' },
    { id: 'run_03', name: 'Sprint', icon: 'speed' },
    { id: 'alert', name: 'Alert', icon: 'priority_high' },
    { id: 'agree_gesture', name: 'Agree', icon: 'thumb_up' },
    { id: 'boxing_practice', name: 'Boxing', icon: 'sports_martial_arts' },
    { id: 'triple_combo', name: 'Triple Combo', icon: 'swords' },
    { id: 'skill_01', name: 'Skill 01', icon: 'auto_fix_high' },
    { id: 'skill_03', name: 'Skill 03', icon: 'flash_on' },
    { id: 'arise', name: 'Arise', icon: 'unfold_more' },
    { id: 'dead', name: 'Zombie', icon: 'skull' },
    { id: 'unsteady_walk', name: 'Drunk Walk', icon: 'cyclone' },
  ];

  // Refs
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const sessionTimerRef = useRef<NodeJS.Timeout | null>(null);
  const hasInitialized = useRef(false);

  // Helper: Get Current Language Object
  const langParam = searchParams.get('lang');
  const targetLangSetting = state.user?.targetLanguage || 'English (US)';

  // Find the language object based on param or user setting
  const currentLang = LANGUAGES.find(l =>
    l.id.toLowerCase() === langParam?.toLowerCase() ||
    l.name.toLowerCase() === targetLangSetting.toLowerCase() ||
    l.id.toLowerCase() === targetLangSetting.toLowerCase() ||
    l.code.toLowerCase() === langParam?.toLowerCase()
  ) || LANGUAGES[0];

  // Teaching Language (My Language)
  const nativeLang = state.nativeLanguage || 'English (US)';

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
      if (recognitionRef.current) {
        try { recognitionRef.current.stop(); } catch (e) { }
      }
    };
  }, []);

  // Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Save State to LocalStorage
  useEffect(() => {
    if (messages.length > 0) {
      const sessionData = {
        messages,
        activeLesson,
        currentPromptIndex,
        topic: levelTopic,
        timestamp: Date.now()
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sessionData));
    }
  }, [messages, activeLesson, currentPromptIndex, levelTopic]);

  // Initial Session Generation
  useEffect(() => {
    let ignore = false;

    const initSession = async () => {
      // Check for saved session FIRST
      const savedSession = localStorage.getItem(STORAGE_KEY);
      if (savedSession) {
        try {
          const parsed = JSON.parse(savedSession);
          // Only restore if it's the same topic or less than 24h old generic chat
          const isSameTopic = parsed.topic === levelTopic;
          const isRelevant = isSameTopic || (!levelTopic && (Date.now() - parsed.timestamp < 86400000));

          if (isRelevant && parsed.messages.length > 0) {
            setMessages(parsed.messages);
            setActiveLesson(parsed.activeLesson);
            setCurrentPromptIndex(parsed.currentPromptIndex);
            // Resume speech for lastAI message if it was the last thing? Maybe not to avoid annoyance.
            return;
          }
        } catch (e) {
          console.error("Failed to restore session", e);
        }
      }

      setIsLoading(true);
      setMessages([]); // Clear previous messages to avoid duplication

      try {
        if (levelTopic) {
          // New AI Lesson Generation Flow
          const response = await fetch('/api/lessons/generate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              user: state.user,
              lessonType: 'story', // Defaulting to story for magical kids feeling
              topic: levelTopic || 'Greetings',
              difficulty: levelDifficulty || 'Beginner',
              userStory: searchParams.get('userStory')
            }),
          });
          const lesson = await response.json();

          if (!ignore && lesson.story_lines && lesson.story_lines.length > 0) {
            setActiveLesson(lesson);
            setCurrentPromptIndex(0);
            const firstLine = lesson.story_lines[0];
            const aiMsg: Message = {
              id: Date.now(),
              sender: 'ai',
              text: firstLine.text,
              translation: firstLine.translation
            };
            setMessages([aiMsg]);
            speakResponse(firstLine.text, () => {
              // Auto-progress handled in sendMessage effectively, but for init we wait for user?
              // Actually initial story line might imply auto-progress if it's a "story" mode
              // But usually we wait for user input. If it's pure listening, we might auto-play.
              // For now, let's treat story start as waiting for user.
            });
          }
          return;
        }

        // Fallback or Generic Chat
        const systemPrompt = `You are ${companionName}, a friendly language tutor. 
                   User's Native Language (Instruction Language): ${nativeLang}.
                   Target Language: ${currentLang.name}.
                   Keep introductions brief.
                   
                   CRITICAL: Respond to the user in ${nativeLang} to introduce yourself, then provide a simple phrase to start learning in ${currentLang.name}.
                   Do NOT use emojis.
                   
                   Format: [Greeting & Instruction in ${nativeLang}] \n [First Phrase in ${currentLang.name}] || [Translation]`;

        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            messages: [{ role: 'system', content: systemPrompt }]
          }),
        });
        const data = await response.json();

        if (!ignore && data.message) {
          const parts = data.message.split('||');
          const text = parts[0].trim();
          const translation = parts[1] ? parts[1].trim() : "Let's start practicing!";

          const aiMsg: Message = {
            id: Date.now(),
            sender: 'ai',
            text: text,
            translation: translation
          };
          setMessages([aiMsg]); // Replace messages
          speakResponse(text);
        }
      } catch (error) {
        console.error("Failed to init session:", error);
        if (!ignore) {
          setMessages([{
            id: Date.now(),
            sender: 'ai',
            text: "Hello! Ready to practice?",
            translation: "Hola! ¿Listo para practicar?"
          }]);
        }
      } finally {
        if (!ignore) setIsLoading(false);
      }
    };

    if (!hasInitialized.current) {
      initSession();
      hasInitialized.current = true;
    }

    return () => {
      ignore = true;
    };
  }, [levelTopic, levelDifficulty, currentLang.name, nativeLang, companionName]);

  // Session Timer
  useEffect(() => {
    sessionTimerRef.current = setInterval(() => {
      setSessionMinutes(prev => {
        const newTime = prev + 1;
        // Only auto-show report if user has actually engaged (at least 3 messages)
        if ([5, 10, 15].includes(newTime) && messages.length > 2) {
          setShowReport(true);
        }
        return newTime;
      });
    }, 60000); // Every minute

    return () => {
      if (sessionTimerRef.current) clearInterval(sessionTimerRef.current);
    };
  }, []);

  // Initialize Speech Recognition
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = true;
        recognition.lang = currentLang.code;
        recognitionRef.current = recognition;
      }
    }
  }, [currentLang.code]);

  // Handle Voice Input
  const startRecording = () => {
    if (isLoading) return;

    if (!recognitionRef.current) {
      alert("Speech recognition is not supported in this browser.");
      return;
    }

    try {
      setIsRecording(true);
      setShowVisualizer(true);
      recognitionRef.current.start();

      recognitionRef.current.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((result: any) => result[0])
          .map((result) => result.transcript)
          .join('');

        if (event.results[0].isFinal) {
          stopRecording();
          sendMessage(transcript);
        }
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error("Speech Recognition Error:", event.error);
        stopRecording();
      };

      recognitionRef.current.onend = () => {
        if (isRecording) stopRecording();
      };

    } catch (e) {
      console.error("Failed to start recognition:", e);
      stopRecording();
    }
  };

  const stopRecording = () => {
    if (recognitionRef.current) {
      try { recognitionRef.current.stop(); } catch (e) { }
    }
    setIsRecording(false);
    setShowVisualizer(false);
  };

  const toggleRecording = () => {
    if (isRecording) stopRecording();
    else startRecording();
  };

  const handleRepeat = () => {
    const lastAiMessage = messages.slice().reverse().find(m => m.sender === 'ai');
    if (lastAiMessage) {
      speakResponse(lastAiMessage.text);
    }
  };

  // Text-to-Speech
  const speakResponse = (text: string, onEnd?: () => void) => {
    window.speechSynthesis.cancel();

    // Strip emojis for speech
    const cleanText = text.replace(/([\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF])/g, '');

    const utterance = new SpeechSynthesisUtterance(cleanText);

    const voices = window.speechSynthesis.getVoices();

    // Improved Voice Selection Logic to prioritize Natural/Google voices
    const findVoice = (gender: 'Female' | 'Male', preferredName?: string) => {
      let match = null;
      // 1. Exact Name Priority (if specifically available)
      if (preferredName) match = voices.find(v => v.name.includes(preferredName));

      // 2. "Natural" / "Enhanced" voices (common in Edge/Chrome)
      if (!match) match = voices.find(v => (v.name.includes('Natural') || v.name.includes('Google')) && v.name.includes(gender));

      // 3. Gender check
      if (!match) match = voices.find(v => v.name.includes(gender));

      // 4. Fallback lists
      if (!match) {
        if (gender === 'Female') match = voices.find(v => ['Samantha', 'Victoria', 'Zira', 'Microsoft Maria', 'Google US English'].some(name => v.name.includes(name)));
        else match = voices.find(v => ['David', 'Alex', 'Guy', 'Microsoft Mark', 'Google UK English Male'].some(name => v.name.includes(name)));
      }
      return match || null;
    };

    let selectedVoice = null;
    const companion = companionName.toLowerCase();

    if (companion === 'maya' || companion === 'sophie') {
      selectedVoice = findVoice('Female') as SpeechSynthesisVoice;
    } else if (companion === 'leo') {
      selectedVoice = findVoice('Male', 'David') as SpeechSynthesisVoice;
    } else if (companion === 'sam') {
      selectedVoice = findVoice('Male', 'Alex') as SpeechSynthesisVoice;
    }

    // Fallback to language-specific voice if no character voice found
    if (!selectedVoice) {
      selectedVoice = voices.find(v => v.lang.startsWith(currentLang.code.split('-')[0])) || null;
    }

    if (selectedVoice) utterance.voice = selectedVoice;

    // Apply specific pitch/rate based on companion
    if (companion === 'maya') { utterance.pitch = 1.05; utterance.rate = 1.0; }
    else if (companion === 'leo') { utterance.pitch = 0.95; utterance.rate = 0.95; }
    else if (companion === 'sam') { utterance.pitch = 1.0; utterance.rate = 1.0; }
    else if (companion === 'sophie') { utterance.pitch = 1.4; utterance.rate = 1.0; }
    else { utterance.rate = 1.0; }

    utterance.onstart = () => setIsAiSpeaking(true);
    utterance.onend = () => {
      setIsAiSpeaking(false);
      if (onEnd) onEnd();
    };
    utterance.onerror = () => setIsAiSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  // Send Message Logic
  const sendMessage = async (text: string) => {
    if (!text.trim()) return;

    // 1. Add User Message
    const userMsg: Message = { id: Date.now(), sender: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);
    setTextInput('');

    try {
      // 2. Prepare Context with STRICT Language Instruction
      const conversationHistory = messages.map(m => ({
        role: m.sender === 'ai' ? 'assistant' : 'user',
        content: m.text
      }));
      conversationHistory.push({ role: 'user', content: text });

      // System Prompt
      conversationHistory.unshift({
        role: 'system',
        content: `You are ${companionName}, a friendly language tutor. 
                   User's Native Language (Instruction Language): ${nativeLang}.
                   Target Language being Learned: ${currentLang.name}.
                   
                   CRITICAL INSTRUCTION:
                   You MUST use ${nativeLang} for all explanations, feedback, and conversational fillers.
                   Only use ${currentLang.name} for the specific words/phrases the user needs to learn or practice.

                   RULES:
                   1. Respond to the user's attempt in ${nativeLang}. 
                   2. Provide corrections or praise ONLY in ${nativeLang}.
                   3. Provide the NEXT phrase to learn in ${currentLang.name} on a NEW LINE.
                   4. Do NOT use emojis.
                   
                   ${levelTopic ? `Current Lesson Topic: ${levelTopic}.` : ''}
                   
                   FORMAT:
                   [Response & Instruction in ${nativeLang}]
                   [Target Phrase in ${currentLang.name}]
                   || [Meaning in ${nativeLang}]`
      } as any);

      // 3. API Call
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: conversationHistory }),
      });
      const data = await response.json();

      if (data.message) {
        const parts = data.message.split('||');
        const text = parts[0].trim();
        const translation = parts[1] ? parts[1].trim() : "";

        const aiMsg: Message = {
          id: Date.now() + 1,
          sender: 'ai',
          text: text,
          translation: translation
        };
        setMessages(prev => [...prev, aiMsg]);

        // Speak response AND handle auto-progression in callback
        speakResponse(text, () => {
          // Progress lesson if active
          if (activeLesson && activeLesson.story_lines) {
            const nextIndex = currentPromptIndex + 1;
            if (nextIndex < activeLesson.story_lines.length) {
              // Wait small delay after speaking finishes before next line
              setTimeout(() => {
                setCurrentPromptIndex(nextIndex);
                const nextLine = activeLesson.story_lines[nextIndex];
                const nextAiMsg: Message = {
                  id: Date.now() + 2,
                  sender: 'ai',
                  text: nextLine.text,
                  translation: nextLine.translation
                };
                setMessages(prev => [...prev, nextAiMsg]);
                speakResponse(nextLine.text);
              }, 1000); // 1s pause between lines is natural
            } else {
              // End of lesson
              setTimeout(handleFinishSession, 2000);
            }
          }
        });

      } else {
        throw new Error('No AI response');
      }
    } catch (error) {
      console.error(error);
      const errorMsg: Message = { id: Date.now(), sender: 'ai', text: "Sorry, I couldn't understand that." };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative flex h-screen w-full bg-[#0f0c15] overflow-hidden text-white lg:flex-row">

      {/* Report Modal */}
      <WeeklyReportModal
        isOpen={showReport}
        onClose={() => setShowReport(false)}
        onRetry={handleRetry}
        stats={{
          fluency: 84,
          vocabulary: 72,
          mistakes: 3,
          minutes: sessionMinutes > 0 ? sessionMinutes : 1,
          bestScore: 80 // Mock best score
        }}
        rewardEmote={rewardEmote || undefined}
      />

      {/* 🟢 Mobile Header */}
      <header className="lg:hidden absolute top-0 w-full z-30 p-4 pt-10 flex items-center justify-between pointer-events-none">
        <button onClick={() => router.back()} className="pointer-events-auto p-2 rounded-full bg-black/20 backdrop-blur-md border border-white/10">
          <span className="material-symbols-outlined text-gray-200">arrow_back</span>
        </button>

        <button onClick={() => setShowLanguageMenu(!showLanguageMenu)} className="pointer-events-auto p-2 rounded-full bg-black/20 backdrop-blur-md border border-white/10 relative">
          <img
            src={`https://flagcdn.com/w40/${currentLang.flag}.png`}
            alt="flag"
            className="w-5 h-5 rounded-full object-cover"
          />
        </button>
      </header>


      {/* 🎭 LEFT: Avatar Stage */}
      <div className="flex-1 relative flex items-center justify-center bg-[#13111a] lg:border-r lg:border-white/5">
        {/* Ambience */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[20%] left-[10%] w-[500px] h-[500px] bg-purple-600/10 blur-[120px] rounded-full animate-pulse"></div>
        </div>

        {/* Avatar */}
        <div className={`
             relative z-10 transition-transform duration-700
             ${isRecording ? 'scale-105' : 'scale-100'}
             w-[280px] h-[280px] lg:w-[500px] lg:h-[500px] 
             rounded-full overflow-hidden border-4 border-white/5 shadow-2xl
        `}>
          <img
            src={`/avatars/${state.user?.aiCompanion?.toLowerCase() || 'maya'}.png`}
            alt="AI Companion"
            className={`w-full h-full object-cover transition-transform duration-300 ${isAiSpeaking ? 'scale-110' : 'scale-100'}`}
            onError={(e) => (e.target as HTMLImageElement).src = '/avatars/maya.png'}
          />
          {isAiSpeaking && <div className="absolute inset-0 bg-purple-500/10 mix-blend-overlay animate-pulse"></div>}
        </div>

        {/* Desktop Header Overlay */}
        <div className="hidden lg:flex absolute top-8 left-8 z-30 flex-col gap-4">
          <button onClick={() => router.back()} className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-white/5">
            <span className="material-symbols-outlined text-gray-400">arrow_back</span>
          </button>

          {/* Language Selector Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowLanguageMenu(!showLanguageMenu)}
              className="flex items-center gap-3 p-3 rounded-2xl bg-[#0f0c15]/80 backdrop-blur-xl border border-white/10 hover:border-purple-500/50 transition-all text-left min-w-[200px]"
            >
              <div className="w-8 h-8 rounded-full overflow-hidden border border-white/20">
                <img src={`https://flagcdn.com/w40/${currentLang.flag}.png`} alt="flag" className="w-full h-full object-cover" />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Learning</p>
                <p className="font-bold text-sm tracking-tight">{currentLang.name}</p>
              </div>
              <span className="material-symbols-outlined ml-auto text-gray-500">expand_more</span>
            </button>

            {/* Dropdown Menu */}
            {showLanguageMenu && (
              <div className="absolute top-full left-0 mt-2 w-full bg-[#1a1625] border border-white/10 rounded-2xl overflow-hidden shadow-2xl z-50 max-h-[300px] overflow-y-auto">
                {LANGUAGES.map(lang => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      if (state.user) {
                        dispatch({ type: 'SET_USER', payload: { ...state.user, targetLanguage: lang.name } });
                      }
                      setShowLanguageMenu(false);
                    }}
                    className="w-full flex items-center gap-3 p-3 hover:bg-white/10 transition-colors text-left"
                  >
                    <img src={`https://flagcdn.com/w40/${lang.flag}.png`} alt="flag" className="w-6 h-6 rounded-full object-cover" />
                    <span className="text-sm font-medium">{lang.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 💬 RIGHT: Conversation & Controls */}
      <div className="absolute inset-0 lg:relative lg:inset-auto lg:w-1/2 z-20 flex flex-col pointer-events-none lg:pointer-events-auto">

        {/* Chat List */}
        <div className="flex-1 overflow-y-auto p-4 pt-24 lg:pt-8 lg:px-12 pb-48 lg:pb-40 pointer-events-auto no-scrollbar mask-image-b">
          <div className="max-w-xl mx-auto flex flex-col gap-6">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-4 duration-500`}>
                <div className={`relative max-w-[85%] p-5 rounded-3xl backdrop-blur-md shadow-lg border ${msg.sender === 'user'
                  ? 'bg-gradient-to-br from-purple-600 to-indigo-600 border-transparent text-white rounded-tr-sm'
                  : 'bg-[#1a1625]/80 border-white/10 text-gray-100 rounded-tl-sm ml-10' // Added ml-10 to prevent overlap
                  }`}>
                  {/* AI Avatar Bubble (Fixed Position) */}
                  {msg.sender === 'ai' && (
                    <div className="absolute -left-12 top-0 w-9 h-9 rounded-full border-2 border-[#0f0c15] shadow-lg bg-gray-800 z-10">
                      <img
                        src={`/avatars/${state.user?.aiCompanion?.toLowerCase() || 'maya'}.png`}
                        alt="Avatar"
                        className="w-full h-full object-cover rounded-full"
                        onError={(e) => (e.target as HTMLImageElement).src = '/avatars/maya.png'}
                      />
                      {/* Small Flag Badge */}
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full border border-[#0f0c15] overflow-hidden">
                        <img src={`https://flagcdn.com/w40/${currentLang.flag}.png`} alt="flag" className="w-full h-full object-cover" />
                      </div>
                    </div>
                  )}

                  <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>

                  {/* Translations */}
                  {showTranslations && msg.sender === 'ai' && (
                    <p className="mt-2 text-xs text-gray-400 border-t border-white/10 pt-2 italic whitespace-pre-wrap">{msg.translation || msg.text}</p>
                  )}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start ml-10">
                <div className="bg-[#1a1625]/80 border border-white/10 p-4 rounded-3xl rounded-tl-sm flex gap-1.5">
                  <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce delay-75"></span>
                  <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce delay-150"></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* 🎛️ CONTROLS DOCK */}
        <div className="absolute bottom-0 w-full bg-[#0f0c15]/90 lg:bg-[#13111a]/80 backdrop-blur-xl border-t border-white/10 pt-4 pb-8 px-6 lg:px-12 pointer-events-auto z-40">

          {/* Visualizer */}
          <div className={`absolute -top-32 left-0 w-full px-8 h-24 flex items-end justify-center pointer-events-none transition-opacity duration-300 ${showVisualizer ? 'opacity-100' : 'opacity-0'}`}>
            <AudioVisualizer isActive={showVisualizer} color="#a855f7" />
          </div>

          {/* Top Toolbar (Translate, End) */}
          <div className="flex justify-center gap-4 mb-6">
            {/* End Session Button REMOVED - Automated */}

            {/* Translate Toggle */}
            <button
              onClick={() => setShowTranslations(!showTranslations)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-bold uppercase tracking-wider transition-colors ${showTranslations ? 'bg-purple-500/20 border-purple-500 text-purple-400' : 'bg-white/5 border-white/10 text-gray-400'
                }`}
            >
              <span className="material-symbols-outlined text-sm">translate</span>
              {showTranslations ? 'Hide' : 'Translate'}
            </button>

            {/* Repeat Button */}
            <button
              onClick={handleRepeat}
              className="flex items-center gap-2 px-4 py-2 rounded-full border bg-white/5 border-white/10 text-gray-400 hover:bg-white/10 transition-colors text-xs font-bold uppercase tracking-wider"
            >
              <span className="material-symbols-outlined text-sm">replay</span>
              Repeat
            </button>
          </div>

          {/* Main Input Layout */}
          <div className="max-w-md mx-auto flex items-center gap-4">

            {inputMode === 'voice' ? (
              <>
                <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
                <button
                  onClick={toggleRecording}
                  disabled={isLoading}
                  className={`
                                 group relative w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300
                                 ${isRecording
                      ? 'bg-red-500 shadow-[0_0_50px_rgba(239,68,68,0.5)] scale-110'
                      : 'bg-gradient-to-br from-purple-500 to-indigo-600 shadow-[0_0_30px_rgba(168,85,247,0.3)] hover:scale-105'
                    }
                                 ${isLoading ? 'opacity-50 grayscale' : ''}
                             `}
                >
                  <span className="material-symbols-outlined text-4xl text-white">
                    {isLoading ? 'hourglass_empty' : isRecording ? 'stop' : 'mic'}
                  </span>
                </button>
                <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
              </>
            ) : (
              <form
                onSubmit={(e) => { e.preventDefault(); sendMessage(textInput); }}
                className="flex-1 flex gap-2"
              >
                <input
                  type="text"
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-full px-5 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:border-purple-500"
                  autoFocus
                />
                <button type="submit" disabled={!textInput.trim() || isLoading} className="h-12 w-12 rounded-full bg-purple-600 flex items-center justify-center hover:bg-purple-500 transition-colors">
                  <span className="material-symbols-outlined text-white">send</span>
                </button>
              </form>
            )}

            {/* Input Switcher (Small) */}
            <button
              onClick={() => setInputMode(prev => prev === 'voice' ? 'keyboard' : 'voice')}
              className="absolute right-6 bottom-8 lg:right-12 lg:bottom-10 p-3 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <span className="material-symbols-outlined text-xl">{inputMode === 'voice' ? 'keyboard' : 'mic'}</span>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

// Main component with Suspense wrapper
const SpeakConversationScreen = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SpeakContent />
    </Suspense>
  );
};

export default SpeakConversationScreen;
