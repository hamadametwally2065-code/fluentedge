
import React, { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { INITIAL_PHRASES, DIALOGUES, DIALOGUE_TOPICS, QUIZ_TYPES } from './constants';
import { PhraseCard } from './components/PhraseCard';
import { Dialogue, QuizResult } from './types';

type View = 'list' | 'dialogue' | 'quiz';

const LogoIcon = ({ className = "" }: { className?: string }) => (
  <svg width="56" height="56" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-2xl`}>
    <defs>
      <linearGradient id="indigoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#818cf8" />
        <stop offset="100%" stopColor="#4338ca" />
      </linearGradient>
      <linearGradient id="cyanGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#2dd4bf" />
        <stop offset="100%" stopColor="#0d9488" />
      </linearGradient>
      <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="1.5" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>
    <path d="M48 85C30 85 15 80 12 40C30 35 45 40 48 45V85Z" fill="#000" fillOpacity="0.2" transform="translate(1, 1)" />
    <path d="M48 85C30 85 15 80 12 40C30 35 45 40 48 45V85Z" fill="url(#indigoGrad)" />
    <path d="M52 85C70 85 85 80 88 40C70 35 55 40 52 45V85Z" fill="url(#cyanGrad)" />
    <circle cx="62" cy="62" r="2.5" fill="white" fillOpacity="0.95" />
    <circle cx="71" cy="62" r="2.5" fill="white" fillOpacity="0.95" />
    <circle cx="80" cy="62" r="2.5" fill="white" fillOpacity="0.95" />
    <path d="M35 55C45 35 60 40 70 30" stroke="#f97316" strokeWidth="6" strokeLinecap="round" />
    <path d="M38 62C48 42 63 47 73 37" stroke="#f97316" strokeWidth="6" strokeLinecap="round" />
    <path d="M72 25L75 31L82 33L75 35L72 41L69 35L62 33L69 31L72 25Z" fill="#facc15" filter="url(#softGlow)" />
  </svg>
);

const SplashScreen = () => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-[100] bg-slate-950 flex flex-col items-center justify-center p-8 overflow-hidden"
  >
    <motion.div 
      animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      className="absolute w-64 h-64 bg-indigo-600/20 blur-[120px] rounded-full"
    />
    <LogoIcon className="w-32 h-32 mb-10 relative" />
    <div className="text-center relative">
      <div className="flex items-center justify-center gap-1 mb-2">
        <h1 className="text-5xl font-black tracking-tighter text-white">Fluent</h1>
        <h1 className="text-5xl font-black tracking-tighter text-[#f97316]">Edge</h1>
      </div>
      <p className="arabic text-indigo-400 font-bold tracking-wide text-sm opacity-90">عيش اللغة الإنجليزية واتكلم بلهجة الشارع الأمريكي</p>
    </div>
  </motion.div>
);

const AuthScreen = ({ onAuth }: { onAuth: (type: 'google' | 'guest') => void }) => {
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const handleAuth = (type: 'google' | 'guest') => {
    setIsAuthenticating(true);
    setTimeout(() => onAuth(type), 1200);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[95] bg-slate-950 flex flex-col items-center overflow-y-auto p-8 no-scrollbar"
    >
      <div className="w-full max-w-[360px] text-center pt-10 pb-20">
        <LogoIcon className="w-20 h-20 mx-auto mb-6" />
        <h2 className="text-3xl font-black text-white mb-2 uppercase tracking-tighter">
          Fluent<span className="text-[#f97316]">Edge</span>
        </h2>
        <p className="arabic text-indigo-400 mb-8 text-sm font-bold">عيش اللغة الإنجليزية واتكلم بلهجة الشارع الأمريكي</p>
        
        <div className="grid gap-3 mb-10">
          {[
            { icon: "⚡", title: "سرعة البرق", desc: "نطق فوري بدون انتظار تحميل" },
            { icon: "♾️", title: "مجاني للأبد", desc: "لا حدود لعدد مرات النطق يومياً" },
            { icon: "🌐", title: "يعمل بدون إنترنت", desc: "تعلم في أي مكان وفي أي وقت" },
            { icon: "🗣️", title: "صوت HD ثابت", desc: "لهجة أمريكية احترافية موحدة" }
          ].map((feat, i) => (
            <div key={i} className="bg-slate-900/50 border border-slate-800 p-4 rounded-2xl flex items-center gap-4 text-right">
              <div className="w-12 h-12 bg-indigo-500/10 rounded-xl flex items-center justify-center text-2xl">{feat.icon}</div>
              <div className="flex-1">
                <p className="arabic text-white font-bold text-sm">{feat.title}</p>
                <p className="arabic text-slate-500 text-[10px]">{feat.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-4">
          <button onClick={() => handleAuth('google')} disabled={isAuthenticating} className="w-full bg-white text-slate-900 py-4 px-6 rounded-2xl font-black flex items-center justify-center gap-3 shadow-xl active:scale-95 disabled:opacity-50">
            {isAuthenticating ? <div className="w-5 h-5 border-2 border-slate-900 border-t-transparent rounded-full animate-spin" /> : "Continue with Google"}
          </button>
          <button onClick={() => handleAuth('guest')} disabled={isAuthenticating} className="w-full bg-slate-900 border border-slate-800 text-slate-300 py-4 px-6 rounded-2xl font-black flex items-center justify-center gap-3 active:scale-95">
            <span className="arabic">دخول كضيف واستمتع فوراً</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [isAuth, setIsAuth] = useState(() => localStorage.getItem('fluentEdge_auth') === 'true');
  const [activeView, setActiveView] = useState<View>('list');
  const [selectedDialogue, setSelectedDialogue] = useState<Dialogue | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [loadingId, setLoadingId] = useState<number | string | null>(null);
  
  const [phrasesLimit, setPhrasesLimit] = useState(50);
  const [dialogueLimit, setDialogueLimit] = useState(20);
  const [quizLimit, setQuizLimit] = useState(20);

  const [activeQuiz, setActiveQuiz] = useState<any | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizResult, setQuizResult] = useState<QuizResult | null>(null);

  // Local HD Voice Engine Setup
  const speechRef = useRef<SpeechSynthesisUtterance | null>(null);
  const [preferredVoice, setPreferredVoice] = useState<SpeechSynthesisVoice | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 3000);
    
    // Initialize Local Voices
    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      // Priority: Google US English -> Microsoft Aria/Guy -> Any US English -> Any English
      const bestVoice = voices.find(v => v.name.includes('Google US English')) ||
                        voices.find(v => v.name.includes('Samantha') && v.lang.includes('en-US')) ||
                        voices.find(v => v.lang === 'en-US' && v.name.includes('Premium')) ||
                        voices.find(v => v.lang.includes('en-US')) ||
                        voices.find(v => v.lang.includes('en'));
      if (bestVoice) setPreferredVoice(bestVoice);
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
    
    return () => clearTimeout(timer);
  }, []);

  const playAudio = useCallback((text: string, id: number | string) => {
    // Stop any current speech
    window.speechSynthesis.cancel();
    
    setLoadingId(id);
    
    const utterance = new SpeechSynthesisUtterance(text);
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }
    
    // Fine-tune for "Street Accent"
    utterance.rate = 0.95; // Slightly slower for clarity
    utterance.pitch = 1.05; // Slightly higher for more "energy"
    utterance.volume = 1;

    utterance.onend = () => setLoadingId(null);
    utterance.onerror = () => setLoadingId(null);

    speechRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  }, [preferredVoice]);

  const handleAuthentication = (type: 'google' | 'guest') => {
    setIsAuth(true);
    localStorage.setItem('fluentEdge_auth', 'true');
  };

  const handleLogout = () => {
    setIsAuth(false);
    localStorage.removeItem('fluentEdge_auth');
    setActiveView('list');
  };

  const startQuiz = (type: any) => {
    setActiveQuiz(type);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setQuizScore(0);
    setQuizResult(null);
  };

  const handleAnswerSelect = (index: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(index);
    if (index === activeQuiz.questions[currentQuestionIndex].correctIndex) {
      setQuizScore(prev => prev + 1);
    }
    setTimeout(() => {
      const nextIdx = currentQuestionIndex + 1;
      if (nextIdx < activeQuiz.questions.length) {
        setCurrentQuestionIndex(nextIdx);
        setSelectedAnswer(null);
      } else {
        setQuizResult({
          score: quizScore + (index === activeQuiz.questions[currentQuestionIndex].correctIndex ? 1 : 0),
          total: activeQuiz.questions.length,
          rank: "Native Speaker",
          feedback: "Perfect! You speak like you were born in New York!"
        });
      }
    }, 1000);
  };

  const handleScroll = (e: React.UIEvent<HTMLElement>) => {
    const target = e.currentTarget;
    const isAtBottom = target.scrollHeight - target.scrollTop <= target.clientHeight + 200;
    if (isAtBottom) {
      if (activeView === 'list') setPhrasesLimit(p => p + 50);
      else if (activeView === 'dialogue') setDialogueLimit(p => p + 20);
      else if (activeView === 'quiz') setQuizLimit(p => p + 20);
    }
  };

  const filteredPhrases = useMemo(() => {
    const lower = searchTerm.toLowerCase();
    return INITIAL_PHRASES.filter(p => 
      p.english.toLowerCase().includes(lower) || 
      p.egyptian.includes(searchTerm) || 
      p.reduced.toLowerCase().includes(lower)
    );
  }, [searchTerm]);

  return (
    <div className="flex flex-col h-screen bg-slate-950 text-slate-50 overflow-hidden relative">
      <AnimatePresence>
        {showSplash && <SplashScreen />}
        {!showSplash && !isAuth && <AuthScreen onAuth={handleAuthentication} />}
      </AnimatePresence>

      <div className={`flex flex-col h-full transition-opacity duration-700 ${(!showSplash && isAuth) ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <header className="bg-slate-900/95 backdrop-blur-2xl px-5 py-6 border-b border-slate-800 sticky top-0 z-50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <LogoIcon className="w-10 h-10" />
              <div className="flex flex-col">
                <h1 className="text-2xl font-black tracking-tighter leading-none text-white">Fluent<span className="text-[#f97316]">Edge</span></h1>
                <p className="arabic text-[9px] font-bold text-indigo-400 mt-1">الآن بالنطق المحلي الفوري المجاني</p>
              </div>
            </div>
            <button onClick={handleLogout} className="p-2.5 bg-slate-800 rounded-2xl text-slate-400 hover:text-red-400 transition-all active:scale-90">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto no-scrollbar pb-32" onScroll={handleScroll}>
          {activeView === 'list' && (
            <div className="pt-6">
              <div className="px-5 mb-6">
                <input 
                  type="text" placeholder="ابحث في الـ 3000 جملة..." 
                  value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-2xl py-4 px-6 text-right arabic text-sm outline-none focus:ring-2 focus:ring-indigo-500/30"
                />
              </div>
              {filteredPhrases.slice(0, phrasesLimit).map((phrase, idx) => (
                <PhraseCard 
                  key={phrase.id} phrase={phrase} index={idx} 
                  onSpeak={() => playAudio(phrase.reduced, phrase.id)} 
                  isSpeaking={loadingId === phrase.id} 
                />
              ))}
            </div>
          )}

          {activeView === 'dialogue' && (
            <div className="p-5">
              {!selectedDialogue ? (
                <div className="grid gap-4">
                  <h2 className="arabic text-xl font-bold mb-2">حوارات الشارع الأمريكي</h2>
                  {DIALOGUE_TOPICS.slice(0, dialogueLimit).map((topic, idx) => (
                    <button key={idx} onClick={() => setSelectedDialogue(DIALOGUES[idx])} className="bg-slate-900 border border-slate-800 p-5 rounded-3xl flex items-center justify-between group hover:border-indigo-500 transition-all">
                      <div className="flex items-center gap-4">
                        <span className="text-2xl">{topic.icon}</span>
                        <div className="text-left">
                          <h3 className="text-white font-black">{topic.title}</h3>
                          <p className="arabic text-indigo-400 text-sm">{topic.ar}</p>
                        </div>
                      </div>
                      <svg className="w-5 h-5 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7"/></svg>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  <button onClick={() => setSelectedDialogue(null)} className="text-indigo-400 font-bold mb-4 flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7"/></svg>
                    Back to Scenarios
                  </button>
                  <h3 className="arabic text-2xl font-black mb-4">{selectedDialogue.titleArabic}</h3>
                  {selectedDialogue.turns.map((turn, i) => (
                    <div key={i} className={`p-5 rounded-3xl ${i % 2 === 0 ? 'bg-slate-900 border border-slate-800' : 'bg-indigo-600 text-white self-end'} max-w-[90%]`}>
                      <span className="text-[10px] font-black uppercase opacity-60 mb-1 block">{turn.speaker}</span>
                      <p className="font-bold text-lg mb-1">{turn.phrase.english}</p>
                      <p className="italic text-sm mb-3 opacity-80">"{turn.phrase.reduced}"</p>
                      <div className="flex items-center justify-between gap-4">
                        <p className="arabic text-lg font-bold">{turn.phrase.egyptian}</p>
                        <button onClick={() => playAudio(turn.phrase.reduced, turn.phrase.id + i)} className="p-2 bg-white/10 rounded-full active:scale-90">
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeView === 'quiz' && (
            <div className="p-5">
              {!activeQuiz ? (
                <div className="grid gap-3">
                  <h2 className="arabic text-xl font-bold mb-2">تحديات الإتقان</h2>
                  <div className="grid grid-cols-2 gap-3">
                    {QUIZ_TYPES.slice(0, quizLimit).map((q, idx) => (
                      <button key={idx} onClick={() => startQuiz(q)} className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex flex-col items-center gap-2 text-center hover:border-indigo-500 transition-all">
                        <span className="text-3xl">{q.icon}</span>
                        <span className="arabic font-black text-sm">{q.ar}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : quizResult ? (
                <div className="text-center py-20 flex flex-col items-center">
                  <div className="text-7xl mb-6 animate-bounce">🏆</div>
                  <h2 className="text-4xl font-black mb-2">WOW!</h2>
                  <p className="text-6xl font-black text-indigo-500 mb-8">{quizResult.score}/{quizResult.total}</p>
                  <p className="arabic text-xl text-slate-400 mb-12">مستوى العظمة!</p>
                  <button onClick={() => {setActiveQuiz(null); setQuizResult(null);}} className="bg-indigo-600 w-full py-5 rounded-2xl font-black active:scale-95 transition-transform">NEXT CHALLENGE</button>
                </div>
              ) : (
                <div className="bg-slate-900 border border-slate-800 p-8 rounded-[2.5rem] shadow-2xl relative">
                  <h3 className="text-2xl font-black text-white mb-10 text-left">{activeQuiz.questions[currentQuestionIndex].question}</h3>
                  <div className="grid gap-4">
                    {activeQuiz.questions[currentQuestionIndex].options.map((opt, i) => {
                      let btnClass = "bg-slate-800/50 border-slate-700 text-slate-300";
                      if (selectedAnswer !== null) {
                        if (i === activeQuiz.questions[currentQuestionIndex].correctIndex) btnClass = "bg-green-600/20 border-green-500 text-green-400";
                        else if (i === selectedAnswer) btnClass = "bg-red-600/20 border-red-500 text-red-400";
                        else btnClass = "bg-slate-900 border-slate-800 opacity-40";
                      }
                      return (
                        <button key={i} onClick={() => handleAnswerSelect(i)} disabled={selectedAnswer !== null} className={`p-5 rounded-2xl border font-black text-left text-lg transition-all ${btnClass}`}>
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </main>

        <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-[360px] bg-slate-900/95 backdrop-blur-2xl border border-white/5 rounded-[2.5rem] px-8 py-4 flex justify-between shadow-2xl z-50">
          {[
            { id: 'list', label: 'الرئيسية', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
            { id: 'dialogue', label: 'حوارات', icon: 'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z' },
            { id: 'quiz', label: 'تحديات', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4' }
          ].map(nav => (
            <button 
              key={nav.id} 
              onClick={() => {setActiveView(nav.id as View); setSelectedDialogue(null); setActiveQuiz(null);}} 
              className={`flex flex-col items-center gap-1 transition-all ${activeView === nav.id ? 'text-indigo-400 scale-110' : 'text-slate-600'}`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d={nav.icon} /></svg>
              <span className="arabic text-[10px] font-black">{nav.label}</span>
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}

export default App;
