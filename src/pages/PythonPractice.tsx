import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  CheckCircle2, Sparkles, Brain, Cpu, Search, 
  ArrowRight, ArrowUp, ArrowDown, Code2, Trash2, RotateCcw,
  MousePointerClick, Lightbulb, Home, ChevronDown, ChevronUp
} from 'lucide-react';

// --- INJECT FONTS AND GLOBAL STYLES ---
const injectStyles = () => {
  if (document.getElementById('codequest-styles')) return;
  const style = document.createElement('style');
  style.id = 'codequest-styles';
  style.innerHTML = `
    @import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600;700&family=Kalam:wght@400;700&family=Fira+Code:wght@400;600&display=swap');

    *, *:before, *:after {
      cursor: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'%3E%3Ccircle cx='10' cy='6' r='5' fill='%23fde047' stroke='%231e293b' stroke-width='2.5'/%3E%3Cline x1='10' y1='11' x2='10' y2='26' stroke='%231e293b' stroke-width='2.5' stroke-linecap='round'/%3E%3Cline x1='10' y1='16' x2='5' y2='21' stroke='%231e293b' stroke-width='2.5' stroke-linecap='round'/%3E%3Cline x1='10' y1='16' x2='15' y2='21' stroke='%231e293b' stroke-width='2.5' stroke-linecap='round'/%3E%3Cline x1='10' y1='20' x2='5' y2='25' stroke='%231e293b' stroke-width='2' stroke-linecap='round'/%3E%3Cline x1='10' y1='20' x2='15' y2='25' stroke='%231e293b' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E") 10 0, default;
    }

    button, a, [role="button"] {
      cursor: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'%3E%3Ccircle cx='10' cy='6' r='5' fill='%23f9a8d4' stroke='%231e293b' stroke-width='2.5'/%3E%3Cline x1='10' y1='11' x2='10' y2='26' stroke='%231e293b' stroke-width='2.5' stroke-linecap='round'/%3E%3Cline x1='10' y1='16' x2='5' y2='21' stroke='%231e293b' stroke-width='2.5' stroke-linecap='round'/%3E%3Cline x1='10' y1='16' x2='15' y2='21' stroke='%231e293b' stroke-width='2.5' stroke-linecap='round'/%3E%3Cline x1='10' y1='20' x2='5' y2='25' stroke='%231e293b' stroke-width='2' stroke-linecap='round'/%3E%3Cline x1='10' y1='20' x2='15' y2='25' stroke='%231e293b' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E") 10 0, pointer;
    }

    body {
      background-color: #f8fafc;
      background-image: radial-gradient(#cbd5e1 2px, transparent 2px);
      background-size: 30px 30px;
    }
    
    .font-chunky { font-family: 'Fredoka', sans-serif; }
    .font-hand { font-family: 'Kalam', cursive; }
    .font-code { font-family: 'Fira Code', monospace; }

    .highlighter-yellow { background: linear-gradient(180deg, rgba(255,255,255,0) 50%, #fde047 50%); }
    .highlighter-pink { background: linear-gradient(180deg, rgba(255,255,255,0) 50%, #f9a8d4 50%); }
    .highlighter-cyan { background: linear-gradient(180deg, rgba(255,255,255,0) 50%, #67e8f9 50%); }
    .highlighter-lime { background: linear-gradient(180deg, rgba(255,255,255,0) 50%, #a3e635 50%); }

    @keyframes bounce-in {
      0% { transform: scale(0.8); opacity: 0; }
      50% { transform: scale(1.05); }
      100% { transform: scale(1); opacity: 1; }
    }
    .animate-bounce-in { animation: bounce-in 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards; }

    @keyframes float {
      0%, 100% { transform: translateY(0) rotate(-2deg); }
      50% { transform: translateY(-10px) rotate(2deg); }
    }
    .animate-float { animation: float 3s ease-in-out infinite; }

    @keyframes wiggle {
      0%, 100% { transform: rotate(-3deg); }
      50% { transform: rotate(3deg); }
    }
    .animate-wiggle { animation: wiggle 0.4s ease-in-out; }

    @keyframes pop-in {
      0% { transform: scale(0) rotate(-10deg); opacity: 0; }
      70% { transform: scale(1.15) rotate(5deg); }
      100% { transform: scale(1) rotate(0deg); opacity: 1; }
    }
    .animate-pop-in { animation: pop-in 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards; }

    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      20% { transform: translateX(-8px) rotate(-2deg); }
      40% { transform: translateX(8px) rotate(2deg); }
      60% { transform: translateX(-5px) rotate(-1deg); }
      80% { transform: translateX(5px) rotate(1deg); }
    }
    .animate-shake { animation: shake 0.5s ease-in-out; }

    @keyframes celebrate {
      0%   { transform: scale(1) rotate(0deg); }
      25%  { transform: scale(1.2) rotate(-5deg); }
      50%  { transform: scale(1.3) rotate(5deg); }
      75%  { transform: scale(1.15) rotate(-3deg); }
      100% { transform: scale(1) rotate(0deg); }
    }
    .animate-celebrate { animation: celebrate 0.6s ease-in-out; }

    @keyframes slide-down {
      0%  { transform: translateY(-20px); opacity: 0; }
      100%{ transform: translateY(0);     opacity: 1; }
    }
    .animate-slide-down { animation: slide-down 0.4s ease-out forwards; }

    .scene-transition { transition: opacity 0.4s ease-in-out, transform 0.4s ease-in-out; }
    .scene-out { opacity: 0; transform: scale(0.95); }
    .scene-in { opacity: 1; transform: scale(1); }

    /* Confetti burst */
    @keyframes confetti-fall {
      0%   { transform: translateY(-20px) rotate(0deg); opacity: 1; }
      100% { transform: translateY(80px) rotate(720deg); opacity: 0; }
    }
    .confetti-piece { animation: confetti-fall 1s ease-in forwards; }
  `;
  document.head.appendChild(style);
};

// --- AUDIO SYSTEM ---
class AudioEngine {
  constructor() { this.ctx = null; }
  init() { if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)(); }
  playSuccess() {
    this.init(); try {
      const osc = this.ctx.createOscillator(); const gain = this.ctx.createGain();
      osc.type = 'triangle'; osc.frequency.setValueAtTime(440, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, this.ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.3, this.ctx.currentTime); gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.3);
      osc.connect(gain); gain.connect(this.ctx.destination);
      osc.start(); osc.stop(this.ctx.currentTime + 0.3);
    } catch (e) { console.log(e); }
  }
  playPop() {
    this.init(); try {
      const osc = this.ctx.createOscillator(); const gain = this.ctx.createGain();
      osc.type = 'sine'; osc.frequency.setValueAtTime(600, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(200, this.ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.2, this.ctx.currentTime); gain.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 0.1);
      osc.connect(gain); gain.connect(this.ctx.destination);
      osc.start(); osc.stop(this.ctx.currentTime + 0.1);
    } catch (e) { console.log(e); }
  }
  playSwoosh() {
    this.init(); try {
      const osc = this.ctx.createOscillator(); const gain = this.ctx.createGain();
      osc.type = 'sawtooth'; osc.frequency.setValueAtTime(100, this.ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(50, this.ctx.currentTime + 0.2);
      gain.gain.setValueAtTime(0.1, this.ctx.currentTime); gain.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 0.2);
      osc.connect(gain); gain.connect(this.ctx.destination);
      osc.start(); osc.stop(this.ctx.currentTime + 0.2);
    } catch (e) { console.log(e); }
  }
}
const audio = new AudioEngine();

// --- REUSABLE COMPONENTS ---
const DoodleCard = ({ children, className = "", rotation = "0" }) => (
  <div 
    className={`bg-white border-4 border-slate-800 rounded-3xl p-6 shadow-[8px_8px_0_#1e293b] relative transition-all duration-300 ${className}`}
    style={{ transform: `rotate(${rotation}deg)` }}
  >
    {children}
  </div>
);

const DoodleButton = ({ onClick, children, color = "bg-yellow-300", className = "", disabled=false }) => (
  <button 
    onClick={() => { if(!disabled){ audio.playPop(); onClick(); } }} 
    disabled={disabled}
    className={`font-chunky text-xl uppercase tracking-wider px-6 py-3 border-4 border-slate-800 rounded-2xl shadow-[4px_4px_0_#1e293b] active:shadow-[0_0_0_#1e293b] active:translate-y-1 active:translate-x-1 transition-all ${disabled ? 'bg-slate-200 text-slate-400 border-slate-400 shadow-[4px_4px_0_#94a3b8] cursor-not-allowed' : color} ${className}`}
  >
    {children}
  </button>
);

const Sticker = ({ icon: Icon, emoji, color, className="" }) => (
  <div className={`absolute w-16 h-16 rounded-full border-4 border-slate-800 shadow-[4px_4px_0_#1e293b] flex items-center justify-center text-3xl animate-float ${color} ${className}`}>
    {Icon ? <Icon size={28} className="text-slate-800" strokeWidth={3} /> : emoji}
  </div>
);

// --- CONFETTI BURST ---
const ConfettiBurst = ({ active }) => {
  if (!active) return null;
  const pieces = ['🎉','⭐','🌟','✨','🎊','💛','💙','🩷'];
  return (
    <div className="fixed inset-0 pointer-events-none z-50 flex items-start justify-center overflow-hidden">
      {pieces.map((p, i) => (
        <span
          key={i}
          className="confetti-piece text-3xl absolute"
          style={{
            left: `${10 + i * 10}%`,
            top: '10%',
            animationDelay: `${i * 0.08}s`,
          }}
        >
          {p}
        </span>
      ))}
    </div>
  );
};

// --- SCENES ---

const IntroScene = ({ onNext }) => (
  <div className="flex flex-col items-center justify-center min-h-screen relative px-4 py-12 animate-bounce-in">
    <Sticker emoji="🤖" color="bg-cyan-300" className="-top-4 -left-4 md:top-20 md:left-20" />
    <Sticker emoji="🎯" color="bg-pink-300" className="top-20 right-4 md:top-20 md:right-32" />
    
    <DoodleCard className="max-w-3xl w-full text-center my-8 z-10" rotation="-1">
      <div className="inline-block px-4 py-1 bg-yellow-300 border-2 border-slate-800 rounded-full font-chunky text-slate-800 mb-6 transform -rotate-2">
        ALGORITHM EXPLORER
      </div>
      
      <h1 className="text-5xl md:text-7xl font-chunky text-slate-800 mb-8 leading-tight">
        How does the AI <span className="text-pink-500 underline decoration-8 underline-offset-4">Read Minds?</span>
      </h1>
      
      <div className="font-hand text-2xl md:text-3xl text-slate-600 mb-12 space-y-4">
        <p>You wrote an amazing Python program that guesses numbers lightning fast!</p>
        <div className="bg-slate-50 border-4 border-slate-800 rounded-2xl p-6 mt-8 transform rotate-1 shadow-inner">
          <p className="text-slate-700">If I asked you to guess a number between 1 and 1,000,000, checking every number would take forever! 🐢</p>
          <p className="font-bold text-cyan-600 mt-4">Your code uses <span className="highlighter-cyan px-2 text-slate-800">Binary Search</span> (Divide &amp; Conquer) to find it instantly! ⚡</p>
        </div>
      </div>

      <DoodleButton onClick={onNext} color="bg-lime-400 text-slate-800">
        Level 1: Play the Game! 🪄
      </DoodleButton>
    </DoodleCard>
  </div>
);

const VisualizerScene = ({ onNext }) => {
  const MAX_NUM = 20;
  const [low, setLow] = useState(1);
  const [high, setHigh] = useState(MAX_NUM);
  const [attempts, setAttempts] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [feedback, setFeedback] = useState<null|'lower'|'higher'|'correct'>(null);
  const [statusEmoji, setStatusEmoji] = useState("🤔");
  const [statusText, setStatusText] = useState("Think of a number between 1 and 20, then press a button!");
  const [shake, setShake] = useState(false);
  const [celebrate, setCelebrate] = useState(false);
  const [confetti, setConfetti] = useState(false);
  const [lastGuessAnim, setLastGuessAnim] = useState(false);

  const guess = Math.floor((low + high) / 2);

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 600);
  };

  const handleAction = (type) => {
    if (gameOver) return;
    setFeedback(type);
    setLastGuessAnim(true);
    setTimeout(() => setLastGuessAnim(false), 600);
    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);

    if (type === 'correct') {
      setStatusEmoji('🎉');
      setStatusText(`YESSS! Your number was ${guess}, found in ${nextAttempts} ${nextAttempts === 1 ? 'guess' : 'guesses'}!`);
      setGameOver(true);
      setCelebrate(true);
      setConfetti(true);
      audio.playSuccess();
      setTimeout(() => setCelebrate(false), 700);
      setTimeout(() => setConfetti(false), 2000);
    } else if (type === 'lower') {
      // User says "Go Lower" → AI guess was too HIGH → move high down
      audio.playSwoosh();
      if (guess - 1 < low) {
        setStatusEmoji('🤔');
        setStatusText("Hmm, something doesn't add up! Are you tricking me? 😄");
        setGameOver(true);
        triggerShake();
      } else {
        setHigh(guess - 1);
        setStatusEmoji('🔽');
        setStatusText(`Got it! ${guess} is too high. Searching lower...`);
      }
    } else if (type === 'higher') {
      // User says "Go Higher" → AI guess was too LOW → move low up
      audio.playSwoosh();
      if (guess + 1 > high) {
        setStatusEmoji('🤔');
        setStatusText("Something went wrong! Rules broken? 🧐");
        setGameOver(true);
        triggerShake();
      } else {
        setLow(guess + 1);
        setStatusEmoji('🔼');
        setStatusText(`Got it! ${guess} is too low. Searching higher...`);
      }
    }
  };

  const reset = () => {
    setLow(1); setHigh(MAX_NUM); setAttempts(0); setGameOver(false);
    setFeedback(null);
    setStatusEmoji("🤔");
    setStatusText("Think of a number between 1 and 20, then press a button!");
    audio.playPop();
  };

  const numbers = Array.from({ length: MAX_NUM }, (_, i) => i + 1);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen relative px-4 py-8 w-full max-w-7xl mx-auto animate-bounce-in">
      <ConfettiBurst active={confetti} />

      <div className="text-center mb-6 relative z-10 w-full">
        <span className="inline-block px-4 py-1 bg-sky-300 border-2 border-slate-800 rounded-full font-chunky text-slate-800 mb-2 transform -rotate-2">LEVEL 1</span>
        <h2 className="text-4xl md:text-5xl font-chunky text-slate-800 mb-2">Live Tracker 🔍</h2>
        <p className="font-hand text-xl text-slate-600 bg-white px-4 py-2 rounded-xl border-2 border-slate-300 inline-block shadow-sm">
          Think of a number! Tell the AI to go <span className="font-code text-pink-500 font-bold">higher</span> or <span className="font-code text-cyan-500 font-bold">lower</span> after each guess.
        </p>
      </div>

      {/* HOW TO PLAY hint */}
      <div className="w-full max-w-7xl mb-6 z-10 flex gap-4 flex-wrap justify-center">
        <div className="bg-pink-100 border-4 border-slate-800 rounded-2xl px-5 py-3 shadow-[4px_4px_0_#1e293b] flex items-center gap-3 font-hand text-lg text-slate-700 animate-slide-down">
          <span className="text-2xl">👆</span>
          <span>AI guesses <b>10</b>. Your number is <b>5</b>? → Press <b className="text-pink-600">"Go Lower!"</b></span>
        </div>
        <div className="bg-cyan-100 border-4 border-slate-800 rounded-2xl px-5 py-3 shadow-[4px_4px_0_#1e293b] flex items-center gap-3 font-hand text-lg text-slate-700 animate-slide-down">
          <span className="text-2xl">👆</span>
          <span>AI guesses <b>10</b>. Your number is <b>18</b>? → Press <b className="text-cyan-600">"Go Higher!"</b></span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 w-full z-10">
        {/* LEFT: THE VISUALIZER */}
        <DoodleCard className="flex-1 flex flex-col bg-slate-50" rotation="0">

          {/* Status Box */}
          <div className={`bg-white border-4 border-slate-800 rounded-2xl p-4 text-center shadow-[4px_4px_0_#1e293b] mb-6 transition-all ${shake ? 'animate-shake' : ''} ${celebrate ? 'animate-celebrate' : ''}`}>
            <div className="text-4xl mb-1">{statusEmoji}</div>
            <h3 className="font-chunky text-xl text-slate-800">{statusText}</h3>
            {!gameOver && (
              <div className="mt-3 flex items-center justify-center gap-3">
                <div className="bg-yellow-200 border-4 border-slate-800 rounded-2xl px-6 py-2 shadow-[4px_4px_0_#1e293b]">
                  <span className="font-hand text-lg text-slate-600">AI's guess:</span>
                  <span className={`ml-2 text-4xl font-chunky text-blue-600 ${lastGuessAnim ? 'animate-pop-in inline-block' : 'inline-block'}`}>{guess}</span>
                </div>
                <div className="font-hand text-slate-500 text-lg">
                  Attempt <b className="text-slate-800">#{attempts + 1}</b>
                </div>
              </div>
            )}
          </div>

          {/* Number Grid */}
          <div className="grid grid-cols-5 md:grid-cols-10 gap-2 mb-8">
            {numbers.map(num => {
              const isEliminated = num < low || num > high;
              const isGuess = num === guess && !gameOver;
              const isWon = num === guess && gameOver && statusText.includes('YESSS');
              return (
                <div key={num} className={`relative h-12 rounded-lg border-2 flex items-center justify-center font-chunky text-xl transition-all duration-500
                    ${isEliminated ? 'bg-slate-200 border-slate-300 text-slate-400 opacity-40 scale-90' : 'bg-white border-slate-800 text-slate-800 shadow-[2px_2px_0_#1e293b] scale-100'}
                    ${isGuess ? 'bg-yellow-300 border-yellow-600 text-yellow-900 scale-125 shadow-[4px_4px_0_#ca8a04] z-10 animate-pulse' : ''}
                    ${isWon ? 'bg-green-400 border-green-700 text-white scale-125 shadow-[4px_4px_0_#15803d] z-10 animate-bounce' : ''}`}>
                  {num}
                  {num === low && !gameOver && <div className="absolute -bottom-6 text-xs font-code font-bold text-pink-500 flex flex-col items-center animate-bounce"><ArrowUp size={14}/>low</div>}
                  {num === high && !gameOver && <div className="absolute -top-6 text-xs font-code font-bold text-cyan-500 flex flex-col items-center animate-bounce">high<ArrowDown size={14}/></div>}
                  {isEliminated && <Trash2 size={20} className="absolute text-red-400/40" />}
                </div>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mt-auto">
            {!gameOver ? (
              <>
                {/* GO HIGHER — AI's guess was too LOW, need to search upward */}
                <button
                  onClick={() => handleAction('higher')}
                  className="font-chunky text-lg uppercase tracking-wider px-6 py-4 border-4 border-slate-800 bg-pink-300 rounded-2xl shadow-[4px_4px_0_#1e293b] active:shadow-none active:translate-y-1 active:translate-x-1 transition-all flex flex-col items-center gap-1 hover:bg-pink-400 hover:scale-105 group"
                >
                  <ChevronUp size={28} className="group-hover:animate-bounce" />
                  Go Higher! 🔼
                  <span className="text-xs font-hand normal-case text-slate-600">My number is bigger</span>
                </button>

                {/* CORRECT */}
                <button
                  onClick={() => handleAction('correct')}
                  className="font-chunky text-lg uppercase tracking-wider px-6 py-4 border-4 border-slate-800 bg-green-400 rounded-2xl shadow-[4px_4px_0_#1e293b] active:shadow-none active:translate-y-1 active:translate-x-1 transition-all flex flex-col items-center gap-1 hover:bg-green-500 hover:scale-105 text-white"
                >
                  <span className="text-2xl">✅</span>
                  That's It!
                  <span className="text-xs font-hand normal-case text-green-100">You got it right!</span>
                </button>

                {/* GO LOWER — AI's guess was too HIGH, need to search downward */}
                <button
                  onClick={() => handleAction('lower')}
                  className="font-chunky text-lg uppercase tracking-wider px-6 py-4 border-4 border-slate-800 bg-cyan-300 rounded-2xl shadow-[4px_4px_0_#1e293b] active:shadow-none active:translate-y-1 active:translate-x-1 transition-all flex flex-col items-center gap-1 hover:bg-cyan-400 hover:scale-105 group"
                >
                  <ChevronDown size={28} className="group-hover:animate-bounce" />
                  Go Lower! 🔽
                  <span className="text-xs font-hand normal-case text-slate-600">My number is smaller</span>
                </button>
              </>
            ) : (
              <DoodleButton onClick={reset} color="bg-yellow-300 text-slate-900">
                <RotateCcw className="inline mr-2" /> Play Again
              </DoodleButton>
            )}
          </div>
        </DoodleCard>

        {/* RIGHT: LIVE PYTHON TRACKER */}
        <div className="flex-1 w-full bg-[#1e1e2e] border-4 border-slate-800 rounded-3xl shadow-[8px_8px_0_#1e293b] flex flex-col overflow-hidden transform md:rotate-1">
          <div className="bg-slate-800 flex items-center px-4 py-3 border-b-4 border-slate-900 shrink-0 gap-3">
            <div className="flex gap-2"><div className="w-3 h-3 rounded-full bg-red-400"></div><div className="w-3 h-3 rounded-full bg-yellow-400"></div><div className="w-3 h-3 rounded-full bg-green-400"></div></div>
            <span className="font-code text-slate-300 text-sm font-bold flex items-center gap-2"><Code2 size={16}/> ai_number_guesser.py</span>
          </div>
          
          <div className="flex-1 p-6 overflow-y-auto font-code text-sm md:text-base leading-relaxed text-slate-300 bg-[#282a36]">
            <div className={`transition-colors duration-300 p-1 rounded ${!gameOver && attempts === 0 ? 'bg-pink-500/20 border-l-4 border-pink-500' : ''}`}>
              <span className="text-[#ffb86c]">low</span> = <span className="text-[#bd93f9]">{low}</span>
            </div>
            <div className={`transition-colors duration-300 p-1 rounded ${!gameOver && attempts === 0 ? 'bg-cyan-500/20 border-l-4 border-cyan-500' : ''}`}>
              <span className="text-[#ffb86c]">high</span> = <span className="text-[#bd93f9]">{high}</span>
            </div>
            
            <div className="mt-4"><span className="text-[#ff79c6]">while</span> <span className="text-[#ffb86c]">low</span> &lt;= <span className="text-[#ffb86c]">high</span>:</div>
            
            <div className={`ml-4 transition-colors duration-300 p-1 rounded ${!gameOver ? 'bg-yellow-500/20 border-l-4 border-yellow-500' : ''}`}>
              <span className="text-[#8be9fd]">guess</span> = (low + high) // <span className="text-[#bd93f9]">2</span>  <span className="text-yellow-300 font-bold">➔ {guess}</span>
            </div>

            <div className="ml-4 mt-2"><span className="text-[#8be9fd]">feedback</span> = input(<span className="text-[#f1fa8c]">"Higher(h), Lower(l), Correct(c)?"</span>)</div>

            <div className={`ml-4 mt-2 transition-colors duration-300 p-1 rounded ${gameOver && statusText.includes('YESSS') ? 'bg-green-500/20 border-l-4 border-green-500' : ''}`}>
              <span className="text-[#ff79c6]">if</span> feedback == <span className="text-[#f1fa8c]">'c'</span>:<br/>
              <span className="ml-4 text-[#ff79c6]">break</span>
            </div>

            <div className={`ml-4 transition-colors duration-300 p-1 rounded ${feedback === 'higher' ? 'bg-pink-500/40 border-l-4 border-pink-500' : ''}`}>
              <span className="text-[#ff79c6]">elif</span> feedback == <span className="text-[#f1fa8c]">'h'</span>: <span className="text-[#6272a4]"># Go higher!</span><br/>
              <div className="ml-4">
                <span className="text-[#ffb86c]">low</span> = guess + <span className="text-[#bd93f9]">1</span>
              </div>
            </div>

            <div className={`ml-4 transition-colors duration-300 p-1 rounded ${feedback === 'lower' ? 'bg-cyan-500/40 border-l-4 border-cyan-500' : ''}`}>
              <span className="text-[#ff79c6]">elif</span> feedback == <span className="text-[#f1fa8c]">'l'</span>: <span className="text-[#6272a4]"># Go lower!</span><br/>
              <div className="ml-4">
                <span className="text-[#ffb86c]">high</span> = guess - <span className="text-[#bd93f9]">1</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-8">
         <DoodleButton onClick={onNext} color="bg-blue-400 text-white text-xl px-12">Level 2: Build the Brain ➡️</DoodleButton>
      </div>
    </div>
  );
};

// --- LEVEL 2: BUILD THE CODE ---
const CodeBuilderScene = ({ onNext }) => {
  const [completed, setCompleted] = useState([]);
  const [activeExp, setActiveExp] = useState(null);
  const [lastPlaced, setLastPlaced] = useState(null);

  const blocks = [
    { id: 'loop', code: 'while low <= high:', label: '🔁 1. Setup the Loop', exp: "Awesome! The loop keeps running as long as our search space is valid. If low crosses high, we know the number is missing!" },
    { id: 'mid', code: 'guess = (low + high) // 2', label: '🎯 2. Find the Middle', exp: "Perfect math! We add the boundaries and divide by 2. The `//` symbol means integer division, so we always get a whole number!" },
    { id: 'low', code: 'low = guess + 1', label: '🔼 3. Move Low Up (Go Higher)', exp: "Genius! If the user says 'Go Higher', the answer MUST be bigger. By moving 'low' up to guess+1, we eliminate the entire bottom half instantly!" },
    { id: 'high', code: 'high = guess - 1', label: '🔽 4. Move High Down (Go Lower)', exp: "Exactly! If the user says 'Go Lower', the answer MUST be smaller. By moving 'high' down to guess-1, we eliminate the entire top half instantly!" }
  ];

  const nextRequiredBlockId = blocks[completed.length]?.id;
  const isFullyBuilt = completed.length === blocks.length;

  const handleBlockClick = (block) => {
    if (completed.includes(block.id)) return;
    if (block.id !== nextRequiredBlockId) {
      audio.playSwoosh();
      return;
    }
    const newCompleted = [...completed, block.id];
    setCompleted(newCompleted);
    setActiveExp(block);
    setLastPlaced(block.id);
    audio.playPop();
    setTimeout(() => setLastPlaced(null), 600);
    if (newCompleted.length === blocks.length) setTimeout(() => audio.playSuccess(), 500);
  };

  const renderSlot = (blockId, defaultText) => {
    const isPlaced = completed.includes(blockId);
    const blockData = blocks.find(b => b.id === blockId);
    if (isPlaced) {
      return (
        <div className={`bg-green-500/20 border-l-4 border-green-500 px-3 py-1 text-green-300 font-bold ${lastPlaced === blockId ? 'animate-pop-in' : 'animate-bounce-in'}`}>
          {blockData.code}
        </div>
      );
    }
    return (
      <div className={`px-3 py-1 border-2 border-dashed rounded ${nextRequiredBlockId === blockId ? 'border-yellow-400 bg-yellow-400/10 text-yellow-300 animate-pulse' : 'border-slate-600 text-slate-500'}`}>
        {defaultText}
      </div>
    );
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen relative px-4 py-8 w-full max-w-7xl mx-auto animate-bounce-in">
      <div className="text-center mb-6 relative z-10 w-full">
        <span className="inline-block px-4 py-1 bg-pink-300 border-2 border-slate-800 rounded-full font-chunky text-slate-800 mb-2 transform rotate-2">LEVEL 2</span>
        <h2 className="text-4xl md:text-5xl font-chunky text-slate-800 mb-2">Build the Brain 🧠</h2>
        <p className="font-hand text-xl text-slate-600 bg-white px-4 py-2 rounded-xl border-2 border-slate-300 inline-block shadow-sm">
          Click the blocks in order to assemble the Binary Search algorithm. Read the teacher notes!
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 w-full z-10">
        
        {/* LEFT: CODE EDITOR SKELETON */}
        <div className="flex-1 w-full bg-[#1e1e2e] border-4 border-slate-800 rounded-3xl shadow-[8px_8px_0_#1e293b] flex flex-col overflow-hidden">
          <div className="bg-slate-800 flex items-center px-4 py-3 border-b-4 border-slate-900 shrink-0 gap-3">
            <div className="flex gap-2"><div className="w-3 h-3 rounded-full bg-red-400"></div><div className="w-3 h-3 rounded-full bg-yellow-400"></div><div className="w-3 h-3 rounded-full bg-green-400"></div></div>
            <span className="font-code text-slate-300 text-sm font-bold flex items-center gap-2"><Code2 size={16}/> ai_builder.py</span>
          </div>
          
          <div className="flex-1 p-6 overflow-y-auto font-code text-[15px] md:text-lg leading-loose text-slate-300 bg-[#282a36]">
            <div><span className="text-[#ffb86c]">low</span> = <span className="text-[#bd93f9]">1</span></div>
            <div><span className="text-[#ffb86c]">high</span> = <span className="text-[#bd93f9]">20</span></div>
            <br/>
            
            {renderSlot('loop', '___ INJECT LOOP CONDITION ___')}
            
            <div className="ml-8 mt-2">
              {renderSlot('mid', '___ INJECT MIDDLE CALCULATION ___')}
            </div>

            <div className="ml-8 mt-4">
              <span className="text-[#8be9fd]">feedback</span> = input(<span className="text-[#f1fa8c]">"Higher(h), Lower(l), Correct(c)?"</span>)
            </div>

            <div className="ml-8 mt-4">
              <span className="text-[#ff79c6]">if</span> feedback == <span className="text-[#f1fa8c]">'c'</span>:<br/>
              <span className="ml-8 text-[#ff79c6]">break</span>
            </div>

            <div className="ml-8 mt-2">
              <span className="text-[#ff79c6]">elif</span> feedback == <span className="text-[#f1fa8c]">'h'</span>: <span className="text-[#6272a4]"># User says Go Higher!</span>
            </div>
            <div className="ml-16">
              {renderSlot('low', '___ INJECT LOW ADJUSTMENT ___')}
            </div>

            <div className="ml-8 mt-2">
              <span className="text-[#ff79c6]">elif</span> feedback == <span className="text-[#f1fa8c]">'l'</span>: <span className="text-[#6272a4]"># User says Go Lower!</span>
            </div>
            <div className="ml-16">
              {renderSlot('high', '___ INJECT HIGH ADJUSTMENT ___')}
            </div>
          </div>
        </div>

        {/* RIGHT: BLOCKS & EXPLANATION */}
        <div className="flex-1 flex flex-col gap-6">
          
          {/* Teacher Explanation Card */}
          <DoodleCard className="bg-sky-50 min-h-[160px] flex flex-col justify-center" rotation="1">
            <div className="flex items-start gap-4">
              <div className="bg-yellow-300 p-3 rounded-full border-4 border-slate-800 shadow-[2px_2px_0_#1e293b] shrink-0">
                <Lightbulb size={32} className="text-slate-800" />
              </div>
              <div>
                <h3 className="font-chunky text-xl text-slate-800 mb-2">Teacher Note:</h3>
                <p className={`font-hand text-xl text-slate-600 leading-snug ${activeExp ? 'animate-slide-down' : ''}`}>
                  {activeExp ? activeExp.exp : "We need to piece the algorithm together! Click the flashing yellow block that fits next."}
                </p>
              </div>
            </div>
          </DoodleCard>

          {/* Block Bank */}
          <DoodleCard className="flex-1 bg-white" rotation="-1">
            <h3 className="font-chunky text-2xl text-slate-800 mb-4 flex items-center gap-2">
              <MousePointerClick size={24}/> Block Bank
            </h3>
            <div className="flex flex-col gap-3">
              {blocks.map(block => {
                const isPlaced = completed.includes(block.id);
                const isNext = block.id === nextRequiredBlockId;
                return (
                  <button
                    key={block.id}
                    onClick={() => handleBlockClick(block)}
                    disabled={isPlaced}
                    className={`font-code text-left text-sm md:text-base px-4 py-4 rounded-xl border-4 shadow-[4px_4px_0_#1e293b] active:translate-y-1 active:translate-x-1 active:shadow-none transition-all flex justify-between items-center
                      ${isPlaced ? 'bg-green-100 border-green-500 text-green-700 opacity-60 shadow-none translate-y-1 translate-x-1' 
                      : isNext ? 'bg-yellow-200 border-slate-800 text-slate-800 hover:bg-yellow-300 animate-pulse hover:scale-105' 
                      : 'bg-white border-slate-800 text-slate-800 hover:bg-slate-50 opacity-80'}`}
                  >
                    <span>{block.label}</span>
                    <span className="font-bold opacity-50">{isPlaced ? '✓ Placed' : '+ Add'}</span>
                  </button>
                );
              })}
            </div>
          </DoodleCard>

          {isFullyBuilt && (
            <div className="flex justify-end animate-bounce-in">
              <DoodleButton onClick={onNext} color="bg-green-400 text-slate-900" className="w-full">
                Code Complete! Finish 🌟
              </DoodleButton>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const OutroScene = () => (
  <div className="flex flex-col items-center justify-center min-h-screen relative px-4 text-center animate-bounce-in">
    <Sticker emoji="A+" color="bg-lime-300 text-5xl font-chunky" className="top-10 left-10 w-24 h-24" />
    <Sticker emoji="🧠" color="bg-yellow-300" className="top-20 right-10" />
    
    <h1 className="text-6xl md:text-8xl font-chunky text-slate-800 mb-8 transform -rotate-2">
      <span className="highlighter-yellow px-4">YOU'RE A GENIUS!</span> 🎓
    </h1>
    
    <DoodleCard className="max-w-3xl w-full mb-12 text-left bg-white" rotation="1">
      <h3 className="text-3xl font-chunky text-pink-500 mb-6 border-b-4 border-slate-200 pb-4">Algorithm Study Notes:</h3>
      <ul className="space-y-6 font-hand text-2xl text-slate-700">
        <li className="flex items-center gap-4">
          <span className="bg-pink-100 rounded-full p-2 border-2 border-slate-800 shrink-0"><Cpu className="text-pink-600" /></span> 
          <div><b>Binary Search</b> is an algorithm used to find items extremely fast!</div>
        </li>
        <li className="flex items-center gap-4">
          <span className="bg-cyan-100 rounded-full p-2 border-2 border-slate-800 shrink-0"><Search className="text-cyan-600" /></span> 
          <div>Instead of checking 1, 2, 3... it guesses the <b>exact middle</b> using math.</div>
        </li>
        <li className="flex items-center gap-4">
          <span className="bg-lime-100 rounded-full p-2 border-2 border-slate-800 shrink-0"><Code2 className="text-lime-600" /></span> 
          <div>You say <b>"Go Higher"</b> or <b>"Go Lower"</b> — and the AI eliminates half the numbers every time!</div>
        </li>
      </ul>
    </DoodleCard>

    <DoodleButton onClick={() => window.location.reload()} color="bg-blue-500 text-white" className="text-2xl px-12 py-6">
      RESTART LAB 🔄
    </DoodleButton>
  </div>
);

// --- MAIN APP CONTROLLER ---
export default function App() {
  const [scene, setScene] = useState(0);
  const [transitionState, setTransitionState] = useState('in');
  const navigate = useNavigate();

  useEffect(() => { injectStyles(); }, []);

  const nextScene = () => {
    setTransitionState('out');
    setTimeout(() => {
      setScene(s => s + 1);
      setTransitionState('in');
      window.scrollTo(0,0);
    }, 400); 
  };

  const renderScene = () => {
    switch (scene) {
      case 0: return <IntroScene onNext={nextScene} />;
      case 1: return <VisualizerScene onNext={nextScene} />;
      case 2: return <CodeBuilderScene onNext={nextScene} />;
      case 3: return <OutroScene />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen text-slate-900 overflow-hidden font-chunky flex flex-col">

      {/* Home Button */}
      <button
        onClick={() => navigate('/')}
        className="fixed top-4 left-4 z-50 flex items-center gap-2 font-chunky text-base uppercase tracking-wider px-4 py-2 bg-yellow-300 border-4 border-slate-800 rounded-2xl shadow-[4px_4px_0_#1e293b] active:shadow-[0_0_0_#1e293b] active:translate-y-1 active:translate-x-1 transition-all hover:bg-yellow-200"
      >
        <Home size={18} />
        Home
      </button>

      {/* Doodle Progress Bar */}
      {scene > 0 && scene < 3 && (
        <div className="fixed top-0 left-0 w-full h-4 bg-white border-b-4 border-slate-800 z-50 overflow-hidden">
          <div 
            className="h-full bg-pink-400 transition-all duration-1000 ease-out flex items-center justify-end pr-1"
            style={{ width: `${(scene / 3) * 100}%` }}
          >
             <div className="w-2 h-2 bg-white rounded-full"></div>
          </div>
        </div>
      )}

      <main className={`flex-1 scene-transition ${transitionState === 'out' ? 'scene-out' : 'scene-in'}`}>
        {renderScene()}
      </main>
    </div>
  );
}