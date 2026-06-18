import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Brain, Cpu, Search, ArrowUp, ArrowDown, Code2, Trash2, RotateCcw,
  MousePointerClick, Lightbulb, Home, ChevronDown, ChevronUp, Play, Pause,
  Scissors, CheckCircle2, Star
} from 'lucide-react';

// ─── INJECT FONTS & GLOBAL STYLES ─────────────────────────────────────────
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
    .font-hand   { font-family: 'Kalam', cursive; }
    .font-code   { font-family: 'Fira Code', monospace; }

    .highlighter-yellow { background: linear-gradient(180deg, rgba(255,255,255,0) 50%, #fde047 50%); }
    .highlighter-pink   { background: linear-gradient(180deg, rgba(255,255,255,0) 50%, #f9a8d4 50%); }
    .highlighter-cyan   { background: linear-gradient(180deg, rgba(255,255,255,0) 50%, #67e8f9 50%); }
    .highlighter-lime   { background: linear-gradient(180deg, rgba(255,255,255,0) 50%, #a3e635 50%); }

    @keyframes bounce-in {
      0%   { transform: scale(0.8); opacity: 0; }
      50%  { transform: scale(1.05); }
      100% { transform: scale(1);   opacity: 1; }
    }
    .animate-bounce-in { animation: bounce-in 0.6s cubic-bezier(0.175,0.885,0.32,1.275) forwards; }

    @keyframes float {
      0%,100% { transform: translateY(0) rotate(-2deg); }
      50%     { transform: translateY(-10px) rotate(2deg); }
    }
    .animate-float { animation: float 3s ease-in-out infinite; }
    .animate-float-d { animation: float 3s ease-in-out 1.2s infinite; }

    @keyframes pop-in {
      0%   { transform: scale(0) rotate(-10deg); opacity: 0; }
      70%  { transform: scale(1.15) rotate(5deg); }
      100% { transform: scale(1)  rotate(0deg);  opacity: 1; }
    }
    .animate-pop-in { animation: pop-in 0.5s cubic-bezier(0.175,0.885,0.32,1.275) forwards; }

    @keyframes shake {
      0%,100% { transform: translateX(0); }
      20% { transform: translateX(-8px) rotate(-2deg); }
      40% { transform: translateX( 8px) rotate( 2deg); }
      60% { transform: translateX(-5px) rotate(-1deg); }
      80% { transform: translateX( 5px) rotate( 1deg); }
    }
    .animate-shake { animation: shake 0.5s ease-in-out; }

    @keyframes celebrate {
      0%   { transform: scale(1) rotate(0deg); }
      25%  { transform: scale(1.2) rotate(-5deg); }
      50%  { transform: scale(1.3) rotate( 5deg); }
      75%  { transform: scale(1.15) rotate(-3deg); }
      100% { transform: scale(1) rotate(0deg); }
    }
    .animate-celebrate { animation: celebrate 0.6s ease-in-out; }

    @keyframes slide-down {
      0%   { transform: translateY(-20px); opacity: 0; }
      100% { transform: translateY(0);     opacity: 1; }
    }
    .animate-slide-down { animation: slide-down 0.4s ease-out forwards; }

    @keyframes slide-up {
      0%   { transform: translateY(20px); opacity: 0; }
      100% { transform: translateY(0);    opacity: 1; }
    }
    .animate-slide-up { animation: slide-up 0.4s ease-out forwards; }

    @keyframes code-blink {
      0%,100% { background-color: transparent; }
      50%     { background-color: rgba(250,204,21,0.3); }
    }
    .animate-code-blink { animation: code-blink 0.6s ease-in-out; }

    @keyframes erase-out {
      0%   { transform: scale(1) rotate(0);    opacity: 1; }
      50%  { transform: scale(1.15) rotate(5deg); }
      100% { transform: scale(0.7) rotate(-8deg); opacity: 0.25; }
    }
    .animate-erase { animation: erase-out 0.4s ease-out forwards; }

    @keyframes reveal-in {
      0%   { transform: scale(0.5); opacity: 0; }
      100% { transform: scale(1);   opacity: 1; }
    }
    .animate-reveal { animation: reveal-in 0.35s ease-out forwards; }

    .scene-transition { transition: opacity 0.4s ease-in-out, transform 0.4s ease-in-out; }
    .scene-out { opacity: 0; transform: scale(0.95); }
    .scene-in  { opacity: 1; transform: scale(1); }

    @keyframes confetti-fall {
      0%   { transform: translateY(-20px) rotate(0deg);   opacity: 1; }
      100% { transform: translateY(120px) rotate(720deg); opacity: 0; }
    }
    .confetti-piece { animation: confetti-fall 1.2s ease-in forwards; }

    @keyframes streak {
      0%   { transform: scaleX(0); opacity: 1; }
      100% { transform: scaleX(1); opacity: 0; }
    }
    .animate-streak { animation: streak 0.5s ease-out forwards; transform-origin: left; }

    @keyframes number-flash {
      0%,100% { background: white; }
      50%     { background: #fde047; }
    }
    .num-flash { animation: number-flash 0.4s ease-in-out; }
  `;
  document.head.appendChild(style);
};

// ─── AUDIO ────────────────────────────────────────────────────────────────
class AudioEngine {
  ctx: any = null;
  init() { if (!this.ctx) this.ctx = new ((window as any).AudioContext || (window as any).webkitAudioContext)(); }
  playTone(freq: number, type: OscillatorType, dur: number, vol = 0.25) {
    this.init(); try {
      const osc = this.ctx.createOscillator(); const gain = this.ctx.createGain();
      osc.type = type; osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 2, this.ctx.currentTime + dur * 0.5);
      gain.gain.setValueAtTime(vol, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + dur);
      osc.connect(gain); gain.connect(this.ctx.destination);
      osc.start(); osc.stop(this.ctx.currentTime + dur);
    } catch(e) {}
  }
  playSuccess() { this.playTone(440,'triangle',0.3,0.3); }
  playPop()     { this.playTone(600,'sine',0.1,0.2); }
  playSwoosh()  { this.playTone(100,'sawtooth',0.2,0.1); }
  playErase()   { this.playTone(300,'square',0.15,0.15); }
}
const audio = new AudioEngine();

// ─── SHARED COMPONENTS ────────────────────────────────────────────────────
const DoodleCard = ({ children, className = '', rotation = '0' }) => (
  <div
    className={`bg-white border-4 border-slate-800 rounded-3xl p-6 shadow-[8px_8px_0_#1e293b] relative transition-all duration-300 ${className}`}
    style={{ transform: `rotate(${rotation}deg)` }}
  >
    {children}
  </div>
);

const DoodleButton = ({ onClick, children, color = 'bg-yellow-300', className = '', disabled = false }: any) => (
  <button
    onClick={() => { if (!disabled) { audio.playPop(); onClick(); } }}
    disabled={disabled}
    className={`font-chunky text-xl uppercase tracking-wider px-6 py-3 border-4 border-slate-800 rounded-2xl shadow-[4px_4px_0_#1e293b] active:shadow-none active:translate-y-1 active:translate-x-1 transition-all hover:scale-105 ${disabled ? 'bg-slate-200 text-slate-400 border-slate-400 cursor-not-allowed' : color} ${className}`}
  >
    {children}
  </button>
);

const Sticker = ({ icon: Icon, emoji, color, className = '' }: any) => (
  <div className={`absolute w-16 h-16 rounded-full border-4 border-slate-800 shadow-[4px_4px_0_#1e293b] flex items-center justify-center text-3xl animate-float ${color} ${className}`}>
    {Icon ? <Icon size={28} className="text-slate-800" strokeWidth={3} /> : emoji}
  </div>
);

const ConfettiBurst = ({ active }: { active: boolean }) => {
  if (!active) return null;
  const pieces = ['🎉','⭐','🌟','✨','🎊','💛','💙','🩷','🟡','🔵'];
  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {pieces.map((p, i) => (
        <span key={i} className="confetti-piece text-3xl absolute"
          style={{ left: `${5 + i * 9}%`, top: '5%', animationDelay: `${i * 0.07}s` }}>
          {p}
        </span>
      ))}
    </div>
  );
};

const LevelBadge = ({ n, color }: { n: number; color: string }) => (
  <span className={`inline-block px-4 py-1 ${color} border-2 border-slate-800 rounded-full font-chunky text-slate-800 mb-2 transform -rotate-2`}>
    LEVEL {n}
  </span>
);

// ─── SCENE 0 : INTRO ──────────────────────────────────────────────────────
const IntroScene = ({ onNext }: any) => (
  <div className="flex flex-col items-center justify-center min-h-screen relative px-4 py-12 animate-bounce-in">
    <Sticker emoji="🤖" color="bg-cyan-300" className="-top-4 -left-4 md:top-20 md:left-20" />
    <Sticker emoji="🎯" color="bg-pink-300" className="top-20 right-4 md:top-20 md:right-32" />

    <DoodleCard className="max-w-3xl w-full text-center my-8 z-10" rotation="-1">
      <div className="inline-block px-4 py-1 bg-yellow-300 border-2 border-slate-800 rounded-full font-chunky text-slate-800 mb-6 transform -rotate-2">
        ALGORITHM EXPLORER
      </div>
      <h1 className="text-5xl md:text-7xl font-chunky text-slate-800 mb-8 leading-tight">
        How does the AI&nbsp;
        <span className="text-pink-500 underline decoration-8 underline-offset-4">Read Minds?</span>
      </h1>
      <div className="font-hand text-2xl md:text-3xl text-slate-600 mb-12 space-y-4">
        <p>You'll write a Python program that guesses any number lightning fast! ⚡</p>
        <div className="bg-slate-50 border-4 border-slate-800 rounded-2xl p-6 mt-8 transform rotate-1 shadow-inner">
          <p className="text-slate-700">Checking every number 1, 2, 3… would take <b>forever</b> 🐢</p>
          <p className="font-bold text-cyan-600 mt-4">We use <span className="highlighter-cyan px-2 text-slate-800">Binary Search</span> to always guess the <b>middle</b> and cut the list in half! ⚡</p>
        </div>
      </div>
      <DoodleButton onClick={onNext} color="bg-lime-400 text-slate-800">
        Let's Go! 🚀
      </DoodleButton>
    </DoodleCard>
  </div>
);

// ─── SCENE 1 : LIVE GAME (user plays against AI) ──────────────────────────
const VisualizerScene = ({ onNext }: any) => {
  const MAX_NUM = 20;
  const [low, setLow] = useState(1);
  const [high, setHigh] = useState(MAX_NUM);
  const [attempts, setAttempts] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [lastFeedback, setLastFeedback] = useState<null|string>(null);
  const [statusEmoji, setStatusEmoji] = useState('🤔');
  const [statusText, setStatusText] = useState('Think of a number between 1 and 20, then press a button!');
  const [shake, setShake] = useState(false);
  const [celebrate, setCelebrate] = useState(false);
  const [confetti, setConfetti] = useState(false);
  const [guessAnim, setGuessAnim] = useState(false);

  const guess = Math.floor((low + high) / 2);

  const flash = () => { setGuessAnim(true); setTimeout(() => setGuessAnim(false), 500); };

  const handleAction = (type: string) => {
    if (gameOver) return;
    flash();
    const next = attempts + 1;
    setAttempts(next);
    setLastFeedback(type);

    if (type === 'correct') {
      setStatusEmoji('🎉'); setStatusText(`YESSS! ${guess} found in ${next} ${next===1?'guess':'guesses'}!`);
      setGameOver(true); setCelebrate(true); setConfetti(true); audio.playSuccess();
      setTimeout(() => setCelebrate(false), 700);
      setTimeout(() => setConfetti(false), 2500);
    } else if (type === 'lower') {
      audio.playSwoosh();
      if (guess - 1 < low) { setStatusEmoji('😅'); setStatusText("Hmm, something doesn't add up! Are you tricking me?"); setGameOver(true); setShake(true); setTimeout(()=>setShake(false),600); }
      else { setHigh(guess - 1); setStatusEmoji('🔽'); setStatusText(`Got it! ${guess} is too high. Searching lower...`); }
    } else if (type === 'higher') {
      audio.playSwoosh();
      if (guess + 1 > high) { setStatusEmoji('😅'); setStatusText("Something's off! Rules broken? 🧐"); setGameOver(true); setShake(true); setTimeout(()=>setShake(false),600); }
      else { setLow(guess + 1); setStatusEmoji('🔼'); setStatusText(`Got it! ${guess} is too low. Searching higher...`); }
    }
  };

  const reset = () => {
    setLow(1); setHigh(MAX_NUM); setAttempts(0); setGameOver(false); setLastFeedback(null);
    setStatusEmoji('🤔'); setStatusText('Think of a number between 1 and 20, then press a button!');
    audio.playPop();
  };

  const numbers = Array.from({ length: MAX_NUM }, (_, i) => i + 1);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen relative px-4 py-8 w-full max-w-7xl mx-auto animate-bounce-in">
      <ConfettiBurst active={confetti} />
      <div className="text-center mb-4 w-full">
        <LevelBadge n={1} color="bg-sky-300" />
        <h2 className="text-4xl md:text-5xl font-chunky text-slate-800 mb-2">Play vs the AI 🎮</h2>
        <p className="font-hand text-xl text-slate-600 bg-white px-4 py-2 rounded-xl border-2 border-slate-300 inline-block shadow-sm">
          Think of a secret number! Tell the AI to go <span className="font-code text-pink-600 font-bold">higher</span> or <span className="font-code text-cyan-600 font-bold">lower</span>.
        </p>
      </div>

      {/* Hint bar */}
      <div className="w-full max-w-7xl mb-5 flex gap-3 flex-wrap justify-center">
        {[
          { bg:'bg-pink-100', icon:'👆', txt:<>AI guesses <b>10</b>, your number is <b>5</b>? → <b className="text-pink-600">Go Lower!</b></> },
          { bg:'bg-cyan-100',  icon:'👆', txt:<>AI guesses <b>10</b>, your number is <b>18</b>? → <b className="text-cyan-600">Go Higher!</b></> },
        ].map((h,i) => (
          <div key={i} className={`${h.bg} border-4 border-slate-800 rounded-2xl px-5 py-3 shadow-[4px_4px_0_#1e293b] flex items-center gap-3 font-hand text-lg text-slate-700 animate-slide-down`} style={{animationDelay:`${i*0.1}s`}}>
            <span className="text-2xl">{h.icon}</span><span>{h.txt}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row gap-6 w-full z-10">
        <DoodleCard className="flex-1 flex flex-col bg-slate-50" rotation="0">
          {/* Status box */}
          <div className={`bg-white border-4 border-slate-800 rounded-2xl p-4 text-center shadow-[4px_4px_0_#1e293b] mb-5 transition-all ${shake?'animate-shake':''} ${celebrate?'animate-celebrate':''}`}>
            <div className="text-4xl mb-1">{statusEmoji}</div>
            <h3 className="font-chunky text-xl text-slate-800">{statusText}</h3>
            {!gameOver && (
              <div className="mt-3 flex items-center justify-center gap-4">
                <div className="bg-yellow-200 border-4 border-slate-800 rounded-2xl px-6 py-2 shadow-[4px_4px_0_#1e293b]">
                  <span className="font-hand text-lg text-slate-600">AI's guess:</span>
                  <span className={`ml-2 text-4xl font-chunky text-blue-600 inline-block ${guessAnim?'animate-pop-in':''}`}>{guess}</span>
                </div>
                <span className="font-hand text-slate-500 text-lg">Attempt <b className="text-slate-800">#{attempts+1}</b></span>
              </div>
            )}
          </div>

          {/* Number grid */}
          <div className="grid grid-cols-5 md:grid-cols-10 gap-2 mb-8">
            {numbers.map(num => {
              const elim = num < low || num > high;
              const isGuess = num === guess && !gameOver;
              const isWon  = num === guess && gameOver && statusText.includes('YESSS');
              return (
                <div key={num} className={`relative h-12 rounded-lg border-2 flex items-center justify-center font-chunky text-xl transition-all duration-500
                  ${elim ? 'bg-slate-200 border-slate-300 text-slate-400 opacity-40 scale-90' : 'bg-white border-slate-800 text-slate-800 shadow-[2px_2px_0_#1e293b]'}
                  ${isGuess ? 'bg-yellow-300 border-yellow-600 text-yellow-900 scale-125 shadow-[4px_4px_0_#ca8a04] z-10 animate-pulse' : ''}
                  ${isWon   ? 'bg-green-400 border-green-700 text-white scale-125 shadow-[4px_4px_0_#15803d] z-10 animate-bounce' : ''}`}>
                  {num}
                  {num === low  && !gameOver && <div className="absolute -bottom-6 text-xs font-code font-bold text-pink-500 flex flex-col items-center animate-bounce"><ArrowUp size={12}/>low</div>}
                  {num === high && !gameOver && <div className="absolute -top-6 text-xs font-code font-bold text-cyan-500 flex flex-col items-center animate-bounce">high<ArrowDown size={12}/></div>}
                  {elim && <Trash2 size={18} className="absolute text-red-400/40" />}
                </div>
              );
            })}
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap justify-center gap-4 mt-auto">
            {!gameOver ? (<>
              <button onClick={()=>handleAction('higher')} className="font-chunky text-lg uppercase tracking-wider px-6 py-4 border-4 border-slate-800 bg-pink-300 rounded-2xl shadow-[4px_4px_0_#1e293b] active:shadow-none active:translate-y-1 transition-all flex flex-col items-center gap-1 hover:bg-pink-400 hover:scale-105 group">
                <ChevronUp size={28} className="group-hover:animate-bounce" />
                Go Higher! 🔼
                <span className="text-xs font-hand normal-case text-slate-600">My number is bigger</span>
              </button>
              <button onClick={()=>handleAction('correct')} className="font-chunky text-lg uppercase tracking-wider px-6 py-4 border-4 border-slate-800 bg-green-400 rounded-2xl shadow-[4px_4px_0_#1e293b] active:shadow-none active:translate-y-1 transition-all flex flex-col items-center gap-1 hover:bg-green-500 hover:scale-105 text-white">
                <span className="text-2xl">✅</span>
                That's It!
                <span className="text-xs font-hand normal-case text-green-100">You got it right!</span>
              </button>
              <button onClick={()=>handleAction('lower')} className="font-chunky text-lg uppercase tracking-wider px-6 py-4 border-4 border-slate-800 bg-cyan-300 rounded-2xl shadow-[4px_4px_0_#1e293b] active:shadow-none active:translate-y-1 transition-all flex flex-col items-center gap-1 hover:bg-cyan-400 hover:scale-105 group">
                <ChevronDown size={28} className="group-hover:animate-bounce" />
                Go Lower! 🔽
                <span className="text-xs font-hand normal-case text-slate-600">My number is smaller</span>
              </button>
            </>) : (
              <DoodleButton onClick={reset} color="bg-yellow-300 text-slate-900">
                <RotateCcw className="inline mr-2" /> Play Again
              </DoodleButton>
            )}
          </div>
        </DoodleCard>

        {/* Live Python panel */}
        <div className="flex-1 w-full bg-[#1e1e2e] border-4 border-slate-800 rounded-3xl shadow-[8px_8px_0_#1e293b] flex flex-col overflow-hidden md:rotate-1">
          <div className="bg-slate-800 flex items-center px-4 py-3 border-b-4 border-slate-900 gap-3">
            <div className="flex gap-2"><div className="w-3 h-3 rounded-full bg-red-400"/><div className="w-3 h-3 rounded-full bg-yellow-400"/><div className="w-3 h-3 rounded-full bg-green-400"/></div>
            <span className="font-code text-slate-300 text-sm font-bold flex items-center gap-2"><Code2 size={16}/> ai_guesser.py</span>
          </div>
          <div className="flex-1 p-6 font-code text-sm md:text-base leading-relaxed text-slate-300 bg-[#282a36] overflow-y-auto">
            <div className={`p-1 rounded transition-colors ${lastFeedback===null?'bg-pink-500/20 border-l-4 border-pink-500':''}`}><span className="text-[#ffb86c]">low</span> = <span className="text-[#bd93f9]">{low}</span></div>
            <div className={`p-1 rounded transition-colors ${lastFeedback===null?'bg-cyan-500/20 border-l-4 border-cyan-500':''}`}><span className="text-[#ffb86c]">high</span> = <span className="text-[#bd93f9]">{high}</span></div>
            <div className="mt-4"><span className="text-[#ff79c6]">while</span> <span className="text-[#ffb86c]">low</span> &lt;= <span className="text-[#ffb86c]">high</span>:</div>
            <div className={`ml-4 p-1 rounded transition-all duration-500 ${!gameOver?'bg-yellow-500/20 border-l-4 border-yellow-500':''}`}>
              <span className="text-[#8be9fd]">guess</span> = (low + high) // <span className="text-[#bd93f9]">2</span>&nbsp;&nbsp;<span className="text-yellow-300 font-bold">➔ {guess}</span>
            </div>
            <div className="ml-4 mt-2"><span className="text-[#8be9fd]">feedback</span> = input(<span className="text-[#f1fa8c]">"h / l / c?"</span>)</div>
            <div className={`ml-4 mt-2 p-1 rounded transition-colors ${gameOver && statusText.includes('YESSS')?'bg-green-500/20 border-l-4 border-green-500':''}`}>
              <span className="text-[#ff79c6]">if</span> feedback == <span className="text-[#f1fa8c]">'c'</span>:<br/>
              <span className="ml-4 text-[#ff79c6]">break</span>
            </div>
            <div className={`ml-4 p-1 rounded transition-colors ${lastFeedback==='higher'?'bg-pink-500/30 border-l-4 border-pink-500':''}`}>
              <span className="text-[#ff79c6]">elif</span> feedback == <span className="text-[#f1fa8c]">'h'</span>: <span className="text-[#6272a4]"># Go higher!</span><br/>
              <span className="ml-4 text-[#ffb86c]">low</span> = guess + <span className="text-[#bd93f9]">1</span>
            </div>
            <div className={`ml-4 p-1 rounded transition-colors ${lastFeedback==='lower'?'bg-cyan-500/30 border-l-4 border-cyan-500':''}`}>
              <span className="text-[#ff79c6]">elif</span> feedback == <span className="text-[#f1fa8c]">'l'</span>: <span className="text-[#6272a4]"># Go lower!</span><br/>
              <span className="ml-4 text-[#ffb86c]">high</span> = guess - <span className="text-[#bd93f9]">1</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <DoodleButton onClick={onNext} color="bg-blue-400 text-white">Level 2: Watch the Loop ➡️</DoodleButton>
      </div>
    </div>
  );
};

// ─── SCENE 2 : ANIMATED LOOP (auto-runs, student picks secret number) ─────
const LoopScene = ({ onNext }: any) => {
  const MAX = 20;
  const [secretInput, setSecretInput] = useState('');
  const [secret, setSecret] = useState<number|null>(null);
  const [steps, setSteps] = useState<any[]>([]);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const [currentStep, setCurrentStep] = useState(-1);
  const intervalRef = useRef<any>(null);

  const computeSteps = (n: number) => {
    let lo = 1, hi = MAX, arr: any[] = [];
    while (lo <= hi) {
      const g = Math.floor((lo + hi) / 2);
      if (g === n) { arr.push({ lo, hi, g, result: 'found' }); break; }
      else if (g < n) { arr.push({ lo, hi, g, result: 'higher' }); lo = g + 1; }
      else           { arr.push({ lo, hi, g, result: 'lower'  }); hi = g - 1; }
    }
    return arr;
  };

  const start = () => {
    const n = parseInt(secretInput);
    if (isNaN(n) || n < 1 || n > MAX) return;
    setSecret(n);
    const s = computeSteps(n);
    setSteps(s);
    setCurrentStep(-1);
    setDone(false);
    setRunning(true);
    let i = 0;
    intervalRef.current = setInterval(() => {
      setCurrentStep(i);
      audio.playSwoosh();
      i++;
      if (i >= s.length) {
        clearInterval(intervalRef.current);
        setRunning(false);
        setDone(true);
        setTimeout(() => audio.playSuccess(), 100);
      }
    }, 900);
  };

  const reset = () => {
    clearInterval(intervalRef.current);
    setSecret(null); setSteps([]); setCurrentStep(-1); setRunning(false); setDone(false); setSecretInput('');
  };

  const step = currentStep >= 0 ? steps[currentStep] : null;
  const numbers = Array.from({ length: MAX }, (_, i) => i + 1);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 py-8 w-full max-w-7xl mx-auto animate-bounce-in">
      <div className="text-center mb-6 w-full">
        <LevelBadge n={2} color="bg-lime-300" />
        <h2 className="text-4xl md:text-5xl font-chunky text-slate-800 mb-2">Watch the Loop Run! 🔄</h2>
        <p className="font-hand text-xl text-slate-600 bg-white px-4 py-2 rounded-xl border-2 border-slate-300 inline-block shadow-sm">
          Pick a secret number, press <b>Play</b> and watch the loop guess automatically step by step!
        </p>
      </div>

      {/* Input row */}
      {!secret && (
        <div className="flex items-center gap-4 mb-8 animate-slide-up">
          <div className="bg-white border-4 border-slate-800 rounded-2xl p-4 shadow-[4px_4px_0_#1e293b] flex items-center gap-3">
            <span className="font-hand text-2xl text-slate-700">My secret number (1–20):</span>
            <input
              type="number" min={1} max={MAX} value={secretInput}
              onChange={e => setSecretInput(e.target.value)}
              className="w-20 text-3xl font-chunky text-center border-4 border-slate-800 rounded-xl p-2 outline-none focus:border-pink-500"
              placeholder="?"
            />
          </div>
          <DoodleButton onClick={start} color="bg-lime-400 text-slate-800" disabled={!secretInput}>
            <Play className="inline mr-2" /> Play!
          </DoodleButton>
        </div>
      )}

      {secret && (
        <div className="w-full flex flex-col lg:flex-row gap-6">
          {/* Visualizer */}
          <DoodleCard className="flex-1 bg-slate-50" rotation="0">
            {/* Status */}
            <div className={`bg-white border-4 border-slate-800 rounded-2xl p-4 text-center shadow-[4px_4px_0_#1e293b] mb-5 ${done ? 'animate-celebrate' : ''}`}>
              {step ? (
                <>
                  <div className="text-3xl mb-1">{step.result==='found' ? '🎉' : step.result==='higher' ? '🔼' : '🔽'}</div>
                  <div className="font-chunky text-2xl text-slate-800">
                    Loop iteration <b className="text-blue-600">#{currentStep+1}</b>
                  </div>
                  <div className="font-hand text-xl text-slate-600 mt-1">
                    low=<b className="text-pink-600">{step.lo}</b>, high=<b className="text-cyan-600">{step.hi}</b> → guess = <b className="text-yellow-600 text-2xl">{step.g}</b>
                  </div>
                  <div className="font-hand text-xl mt-2 font-bold">
                    {step.result==='found'  && <span className="text-green-600">✅ Found {step.g} = secret!</span>}
                    {step.result==='higher' && <span className="text-pink-600">🔼 {step.g} &lt; {secret}, move low up to {step.g+1}</span>}
                    {step.result==='lower'  && <span className="text-cyan-600">🔽 {step.g} &gt; {secret}, move high down to {step.g-1}</span>}
                  </div>
                </>
              ) : (
                <div className="font-chunky text-2xl text-slate-500 animate-pulse">Loop is starting... 🔄</div>
              )}
            </div>

            {/* Grid */}
            <div className="grid grid-cols-5 md:grid-cols-10 gap-2 mb-6">
              {numbers.map(num => {
                const lo = step ? step.lo : 1;
                const hi = step ? step.hi : MAX;
                const elim = num < lo || num > hi;
                const isG  = step && num === step.g;
                const isS  = num === secret;
                return (
                  <div key={num} className={`relative h-12 rounded-lg border-2 flex items-center justify-center font-chunky text-xl transition-all duration-500
                    ${elim ? 'bg-slate-200 border-slate-300 text-slate-400 opacity-35 scale-90' : 'bg-white border-slate-800 text-slate-800 shadow-[2px_2px_0_#1e293b]'}
                    ${isG && step.result!=='found' ? 'bg-yellow-300 border-yellow-600 scale-125 shadow-[4px_4px_0_#ca8a04] z-10 animate-pulse' : ''}
                    ${isG && step.result==='found' ? 'bg-green-400 border-green-700 text-white scale-125 z-10 animate-bounce' : ''}
                    ${isS && !isG ? 'ring-4 ring-pink-400' : ''}`}>
                    {num}
                    {isS && !isG && <div className="absolute -top-5 text-xs text-pink-500 font-bold">🤫</div>}
                    {elim && <Trash2 size={16} className="absolute text-red-400/40" />}
                  </div>
                );
              })}
            </div>

            {/* Step history */}
            {steps.length > 0 && (
              <div className="mt-2">
                <h4 className="font-chunky text-lg text-slate-700 mb-2">History of guesses:</h4>
                <div className="flex flex-wrap gap-2">
                  {steps.slice(0, currentStep+1).map((s,i) => (
                    <div key={i} className={`px-3 py-1 rounded-xl border-2 border-slate-800 font-chunky text-base animate-slide-down ${s.result==='found'?'bg-green-300':s.result==='higher'?'bg-pink-200':'bg-cyan-200'}`}>
                      #{i+1}: {s.g} {s.result==='found'?'✅':s.result==='higher'?'🔼':'🔽'}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {done && (
              <div className="mt-4 flex gap-3 flex-wrap">
                <DoodleButton onClick={reset} color="bg-yellow-300"><RotateCcw className="inline mr-2"/>Try Another</DoodleButton>
              </div>
            )}
          </DoodleCard>

          {/* Animated code panel */}
          <div className="flex-1 w-full bg-[#1e1e2e] border-4 border-slate-800 rounded-3xl shadow-[8px_8px_0_#1e293b] flex flex-col overflow-hidden -md:rotate-1">
            <div className="bg-slate-800 flex items-center px-4 py-3 border-b-4 border-slate-900 gap-3">
              <div className="flex gap-2"><div className="w-3 h-3 rounded-full bg-red-400"/><div className="w-3 h-3 rounded-full bg-yellow-400"/><div className="w-3 h-3 rounded-full bg-green-400"/></div>
              <span className="font-code text-slate-300 text-sm font-bold flex items-center gap-2"><Code2 size={16}/> loop_running.py</span>
              {running && <span className="ml-auto text-xs bg-green-500 text-white rounded-full px-3 py-1 animate-pulse font-chunky">● RUNNING</span>}
              {done    && <span className="ml-auto text-xs bg-blue-500 text-white rounded-full px-3 py-1 font-chunky">✓ DONE</span>}
            </div>
            <div className="flex-1 p-6 font-code text-sm md:text-base leading-loose text-slate-300 bg-[#282a36] overflow-y-auto">
              <div><span className="text-[#ffb86c]">low</span>    = <span className="text-[#bd93f9]">1</span></div>
              <div><span className="text-[#ffb86c]">high</span>   = <span className="text-[#bd93f9]">20</span></div>
              <div><span className="text-[#ffb86c]">secret</span> = <span className="text-[#bd93f9]">???</span> <span className="text-[#6272a4]"># that's your number!</span></div>
              <br/>
              <div className={`p-1 rounded transition-all duration-300 ${running||done?'bg-yellow-500/20 border-l-4 border-yellow-500':''}`}>
                <span className="text-[#ff79c6]">while</span> <span className="text-[#ffb86c]">low</span> &lt;= <span className="text-[#ffb86c]">high</span>:
                {step && <span className="ml-3 text-yellow-300 animate-pop-in inline-block">← {step.lo} &lt;= {step.hi} ✓ keep going!</span>}
              </div>
              <div className={`ml-4 p-1 rounded transition-all duration-300 ${step?'bg-sky-500/20 border-l-4 border-sky-400':''}`}>
                <span className="text-[#8be9fd]">guess</span> = (low + high) // <span className="text-[#bd93f9]">2</span>
                {step && <span className="ml-3 text-yellow-300 animate-pop-in inline-block">= <b>{step.g}</b></span>}
              </div>
              <br/>
              <div className={`ml-4 p-1 rounded transition-all ${step?.result==='found'?'bg-green-500/30 border-l-4 border-green-400':''}`}>
                <span className="text-[#ff79c6]">if</span> guess == secret:
                {step?.result==='found' && <span className="ml-3 text-green-300 animate-pop-in inline-block">← TRUE! 🎉</span>}
              </div>
              <div className="ml-8"><span className="text-[#50fa7b]">print</span>(<span className="text-[#f1fa8c]">"Found it!"</span>)</div>
              <div className="ml-8"><span className="text-[#ff79c6]">break</span></div>
              <br/>
              <div className={`ml-4 p-1 rounded transition-all ${step?.result==='higher'?'bg-pink-500/30 border-l-4 border-pink-400':''}`}>
                <span className="text-[#ff79c6]">elif</span> guess &lt; secret:
                {step?.result==='higher' && <span className="ml-3 text-pink-300 animate-pop-in inline-block">← TRUE, go higher!</span>}
              </div>
              <div className="ml-8"><span className="text-[#ffb86c]">low</span> = guess + <span className="text-[#bd93f9]">1</span>
                {step?.result==='higher' && <span className="ml-3 text-yellow-300 animate-pop-in inline-block">→ low = {step.g+1}</span>}
              </div>
              <br/>
              <div className={`ml-4 p-1 rounded transition-all ${step?.result==='lower'?'bg-cyan-500/30 border-l-4 border-cyan-400':''}`}>
                <span className="text-[#ff79c6]">else</span>: <span className="text-[#6272a4]"># guess &gt; secret, go lower</span>
                {step?.result==='lower' && <span className="ml-3 text-cyan-300 animate-pop-in inline-block">← TRUE, go lower!</span>}
              </div>
              <div className="ml-8"><span className="text-[#ffb86c]">high</span> = guess - <span className="text-[#bd93f9]">1</span>
                {step?.result==='lower' && <span className="ml-3 text-yellow-300 animate-pop-in inline-block">→ high = {step.g-1}</span>}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="mt-8">
        <DoodleButton onClick={onNext} color="bg-purple-400 text-white">Level 3: Erase & Search ➡️</DoodleButton>
      </div>
    </div>
  );
};

// ─── SCENE 3 : MANUAL ERASE & SEARCH ─────────────────────────────────────
const EraseScene = ({ onNext }: any) => {
  const MAX = 16;
  const numbers = Array.from({ length: MAX }, (_, i) => i + 1);
  const [erased, setErased] = useState<number[]>([]);
  const [phase, setPhase] = useState<'pick'|'erase'|'done'>('pick');
  const [secret, setSecret] = useState<number|null>(null);
  const [secretInput, setSecretInput] = useState('');
  const [guess, setGuess] = useState(Math.ceil(MAX / 2));
  const [lo, setLo] = useState(1);
  const [hi, setHi] = useState(MAX);
  const [steps, setSteps] = useState(0);
  const [won, setWon] = useState(false);
  const [confetti, setConfetti] = useState(false);
  const [newlyErased, setNewlyErased] = useState<number[]>([]);
  const [instruction, setInstruction] = useState('');

  const startGame = () => {
    const n = parseInt(secretInput);
    if (isNaN(n) || n < 1 || n > MAX) return;
    setSecret(n);
    const g = Math.ceil(MAX / 2);
    setGuess(g);
    setInstruction(buildInstruction(g, n));
    setPhase('erase');
    audio.playPop();
  };

  const buildInstruction = (g: number, s: number) => {
    if (g === s) return `🎯 That's right! The AI guessed your number ${g}!`;
    if (g < s)   return `🔼 ${g} is too small! Erase all numbers from 1 to ${g} (the left/lower half). Click each one to erase it!`;
    return         `🔽 ${g} is too big! Erase all numbers from ${g} to ${MAX} (the right/upper half). Click each one to erase it!`;
  };

  const eraseNum = (n: number) => {
    if (erased.includes(n) || won || phase !== 'erase') return;
    audio.playErase();
    setNewlyErased([n]);
    setTimeout(() => setNewlyErased([]), 450);
    setErased(prev => [...prev, n]);
  };

  const confirmErase = () => {
    if (!secret) return;
    const g = guess;
    let newLo = lo, newHi = hi;
    if (g < secret) newLo = g + 1;
    else if (g > secret) newHi = g - 1;

    const newG = Math.floor((newLo + newHi) / 2);
    setLo(newLo); setHi(newHi);
    setSteps(s => s + 1);

    if (g === secret) {
      setWon(true); setPhase('done'); setConfetti(true); audio.playSuccess();
      setTimeout(() => setConfetti(false), 2500);
      setInstruction(`🎉 Found it! Your number was ${secret}. Found in ${steps+1} steps!`);
    } else {
      setGuess(newG);
      setInstruction(buildInstruction(newG, secret));
    }
  };

  const reset = () => {
    setErased([]); setPhase('pick'); setSecret(null); setSecretInput('');
    setGuess(Math.ceil(MAX/2)); setLo(1); setHi(MAX); setSteps(0); setWon(false);
    setInstruction('');
  };

  const expectedErase = secret && guess !== secret
    ? (guess < secret ? numbers.filter(n => n <= guess) : numbers.filter(n => n >= guess))
    : [];
  const eraseProgress = expectedErase.length > 0
    ? expectedErase.filter(n => erased.includes(n)).length
    : 0;
  const eraseReady = eraseProgress === expectedErase.length && expectedErase.length > 0 && guess !== secret;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 py-8 w-full max-w-5xl mx-auto animate-bounce-in">
      <ConfettiBurst active={confetti} />
      <div className="text-center mb-6 w-full">
        <LevelBadge n={3} color="bg-orange-300" />
        <h2 className="text-4xl md:text-5xl font-chunky text-slate-800 mb-2">Erase &amp; Search 🔪</h2>
        <p className="font-hand text-xl text-slate-600 bg-white px-4 py-2 rounded-xl border-2 border-slate-300 inline-block shadow-sm">
          You are the algorithm! Manually <b>erase the wrong half</b> and keep searching.
        </p>
      </div>

      {phase === 'pick' && (
        <div className="flex items-center gap-4 mb-8 animate-slide-up">
          <DoodleCard className="flex items-center gap-4" rotation="-1">
            <span className="font-hand text-2xl text-slate-700">Think of a number (1–{MAX}):</span>
            <input type="number" min={1} max={MAX} value={secretInput}
              onChange={e => setSecretInput(e.target.value)}
              className="w-20 text-3xl font-chunky text-center border-4 border-slate-800 rounded-xl p-2 outline-none focus:border-pink-500"
              placeholder="?" />
            <DoodleButton onClick={startGame} color="bg-orange-300" disabled={!secretInput}>
              Start! 🎮
            </DoodleButton>
          </DoodleCard>
        </div>
      )}

      {phase !== 'pick' && (
        <>
          {/* Instruction */}
          <div className={`w-full mb-5 bg-white border-4 border-slate-800 rounded-2xl p-5 shadow-[6px_6px_0_#1e293b] ${won?'animate-celebrate':''}`}>
            <p className="font-hand text-2xl text-slate-800 leading-relaxed">{instruction}</p>
            {!won && guess !== secret && (
              <div className="mt-3 flex items-center gap-3">
                <div className="flex-1 bg-slate-200 rounded-full h-4 border-2 border-slate-800 overflow-hidden">
                  <div className="bg-orange-400 h-full transition-all duration-500 rounded-full" style={{ width: `${expectedErase.length > 0 ? (eraseProgress/expectedErase.length)*100 : 0}%` }} />
                </div>
                <span className="font-chunky text-slate-700">{eraseProgress}/{expectedErase.length} erased</span>
              </div>
            )}
          </div>

          {/* AI guess display */}
          {!won && (
            <div className="flex items-center gap-4 mb-5 animate-slide-down">
              <div className="bg-yellow-200 border-4 border-slate-800 rounded-2xl px-8 py-3 shadow-[4px_4px_0_#1e293b] text-center">
                <div className="font-hand text-lg text-slate-600">AI guesses:</div>
                <div className="font-chunky text-5xl text-blue-600 animate-pop-in">{guess}</div>
              </div>
              <div className="font-hand text-slate-600 text-xl">Step <b className="text-slate-800">#{steps+1}</b></div>
            </div>
          )}

          {/* Number grid */}
          <div className="grid grid-cols-8 gap-3 mb-6 w-full">
            {numbers.map(num => {
              const isE     = erased.includes(num);
              const isGuess = num === guess && !won;
              const isWon   = num === guess && won;
              const isNew   = newlyErased.includes(num);
              const inRange = num >= lo && num <= hi && !erased.includes(num);
              const shouldErase = expectedErase.includes(num);

              return (
                <button
                  key={num}
                  onClick={() => shouldErase && !isE && eraseNum(num)}
                  disabled={isE || won || guess === secret || !shouldErase}
                  className={`relative h-16 rounded-xl border-4 flex flex-col items-center justify-center font-chunky text-2xl transition-all duration-400
                    ${isE          ? 'bg-red-100 border-red-300 text-red-300 opacity-40 scale-90 ' + (isNew?'animate-erase':'') : ''}
                    ${!isE && shouldErase && !won && guess !== secret ? 'bg-orange-100 border-orange-500 hover:bg-orange-300 hover:scale-110 scale-105 animate-pulse shadow-[4px_4px_0_#ea580c]' : ''}
                    ${!isE && !shouldErase && inRange ? 'bg-white border-slate-800 shadow-[3px_3px_0_#1e293b]' : ''}
                    ${!isE && !inRange && !isE ? 'bg-slate-100 border-slate-300 text-slate-400 opacity-50' : ''}
                    ${isGuess ? 'bg-yellow-300 border-yellow-600 scale-125 shadow-[6px_6px_0_#ca8a04] z-10 animate-pulse' : ''}
                    ${isWon   ? 'bg-green-400 border-green-700 text-white scale-125 shadow-[6px_6px_0_#15803d] z-10 animate-bounce' : ''}`}>
                  {num}
                  {isE && <Trash2 size={14} className="absolute text-red-400" />}
                  {isGuess && <div className="absolute -top-5 text-xs font-chunky text-blue-600 animate-bounce">AI</div>}
                  {isWon   && <div className="absolute -top-5 text-xs font-chunky text-green-600">✓</div>}
                </button>
              );
            })}
          </div>

          {/* Confirm button */}
          {!won && guess !== secret && (
            <div className={`transition-all ${eraseReady ? 'animate-slide-up' : 'opacity-50'}`}>
              <DoodleButton
                onClick={confirmErase}
                color="bg-green-400 text-white"
                disabled={!eraseReady}
              >
                <CheckCircle2 className="inline mr-2" />
                Done Erasing! Move to next guess →
              </DoodleButton>
            </div>
          )}

          {won && (
            <div className="flex gap-4 flex-wrap justify-center mt-4 animate-bounce-in">
              <DoodleButton onClick={reset} color="bg-yellow-300"><RotateCcw className="inline mr-2"/>Play Again</DoodleButton>
            </div>
          )}
        </>
      )}

      <div className="mt-8">
        <DoodleButton onClick={onNext} color="bg-pink-400 text-white">Level 4: Build the Code ➡️</DoodleButton>
      </div>
    </div>
  );
};

// ─── SCENE 4 : CODE BUILDER ───────────────────────────────────────────────
const CodeBuilderScene = ({ onNext }: any) => {
  const [completed, setCompleted] = useState<string[]>([]);
  const [activeExp, setActiveExp] = useState<any>(null);
  const [lastPlaced, setLastPlaced] = useState<string|null>(null);
  const [confetti, setConfetti] = useState(false);

  const blocks = [
    { id:'loop', code:'while low <= high:',       label:'🔁 1. Setup the Loop',          exp:"The loop keeps running as long as our search space is valid. When low > high, we've run out of numbers!" },
    { id:'mid',  code:'guess = (low + high) // 2', label:'🎯 2. Find the Middle',          exp:"Perfect math! We add boundaries and divide by 2. // means integer division — always gives a whole number!" },
    { id:'low',  code:'low = guess + 1',           label:'🔼 3. Go Higher (move low up)',  exp:"If the user says 'Go Higher', the answer MUST be bigger. Moving low up erases the entire bottom half instantly!" },
    { id:'high', code:'high = guess - 1',          label:'🔽 4. Go Lower (move high down)','exp':"If the user says 'Go Lower', the answer MUST be smaller. Moving high down erases the entire top half instantly!" }
  ];

  const nextId = blocks[completed.length]?.id;
  const isFullyBuilt = completed.length === blocks.length;

  const handleClick = (block: any) => {
    if (completed.includes(block.id)) return;
    if (block.id !== nextId) { audio.playSwoosh(); return; }
    const next = [...completed, block.id];
    setCompleted(next); setActiveExp(block); setLastPlaced(block.id);
    audio.playPop();
    setTimeout(() => setLastPlaced(null), 600);
    if (next.length === blocks.length) {
      setTimeout(() => { audio.playSuccess(); setConfetti(true); }, 400);
      setTimeout(() => setConfetti(false), 2500);
    }
  };

  const slot = (id: string, placeholder: string) => {
    const placed = completed.includes(id);
    const data = blocks.find(b => b.id === id)!;
    if (placed) return <div className={`bg-green-500/20 border-l-4 border-green-500 px-3 py-1 text-green-300 font-bold ${lastPlaced===id?'animate-pop-in':''}`}>{data.code}</div>;
    return <div className={`px-3 py-1 border-2 border-dashed rounded ${nextId===id?'border-yellow-400 bg-yellow-400/10 text-yellow-300 animate-pulse':'border-slate-600 text-slate-500'}`}>{placeholder}</div>;
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 py-8 w-full max-w-7xl mx-auto animate-bounce-in">
      <ConfettiBurst active={confetti} />
      <div className="text-center mb-6 w-full">
        <LevelBadge n={4} color="bg-pink-300" />
        <h2 className="text-4xl md:text-5xl font-chunky text-slate-800 mb-2">Build the Brain 🧠</h2>
        <p className="font-hand text-xl text-slate-600 bg-white px-4 py-2 rounded-xl border-2 border-slate-300 inline-block shadow-sm">
          Click the flashing block to place it in the code. Build the algorithm piece by piece!
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 w-full z-10">
        <div className="flex-1 w-full bg-[#1e1e2e] border-4 border-slate-800 rounded-3xl shadow-[8px_8px_0_#1e293b] flex flex-col overflow-hidden">
          <div className="bg-slate-800 flex items-center px-4 py-3 border-b-4 border-slate-900 gap-3">
            <div className="flex gap-2"><div className="w-3 h-3 rounded-full bg-red-400"/><div className="w-3 h-3 rounded-full bg-yellow-400"/><div className="w-3 h-3 rounded-full bg-green-400"/></div>
            <span className="font-code text-slate-300 text-sm font-bold flex items-center gap-2"><Code2 size={16}/> ai_builder.py</span>
          </div>
          <div className="flex-1 p-6 font-code text-[15px] md:text-lg leading-loose text-slate-300 bg-[#282a36]">
            <div><span className="text-[#ffb86c]">low</span> = <span className="text-[#bd93f9]">1</span></div>
            <div><span className="text-[#ffb86c]">high</span> = <span className="text-[#bd93f9]">20</span></div>
            <br/>
            {slot('loop','___ LOOP CONDITION ___')}
            <div className="ml-8 mt-2">{slot('mid','___ MIDDLE CALCULATION ___')}</div>
            <div className="ml-8 mt-4"><span className="text-[#8be9fd]">feedback</span> = input(<span className="text-[#f1fa8c]">"h/l/c?"</span>)</div>
            <div className="ml-8 mt-4"><span className="text-[#ff79c6]">if</span> feedback == <span className="text-[#f1fa8c]">'c'</span>:<br/><span className="ml-8 text-[#ff79c6]">break</span></div>
            <div className="ml-8 mt-2"><span className="text-[#ff79c6]">elif</span> feedback == <span className="text-[#f1fa8c]">'h'</span>: <span className="text-[#6272a4]"># Go higher!</span></div>
            <div className="ml-16">{slot('low','___ LOW ADJUSTMENT ___')}</div>
            <div className="ml-8 mt-2"><span className="text-[#ff79c6]">elif</span> feedback == <span className="text-[#f1fa8c]">'l'</span>: <span className="text-[#6272a4]"># Go lower!</span></div>
            <div className="ml-16">{slot('high','___ HIGH ADJUSTMENT ___')}</div>
          </div>
        </div>

        <div className="flex-1 flex flex-col gap-6">
          <DoodleCard className="bg-sky-50 min-h-[150px] flex flex-col justify-center" rotation="1">
            <div className="flex items-start gap-4">
              <div className="bg-yellow-300 p-3 rounded-full border-4 border-slate-800 shadow-[2px_2px_0_#1e293b] shrink-0"><Lightbulb size={32} className="text-slate-800" /></div>
              <div>
                <h3 className="font-chunky text-xl text-slate-800 mb-2">Teacher Note:</h3>
                <p className={`font-hand text-xl text-slate-600 leading-snug ${activeExp?'animate-slide-down':''}`}>
                  {activeExp ? activeExp.exp : "Click the flashing yellow block to add it to your code!"}
                </p>
              </div>
            </div>
          </DoodleCard>

          <DoodleCard className="flex-1 bg-white" rotation="-1">
            <h3 className="font-chunky text-2xl text-slate-800 mb-4 flex items-center gap-2"><MousePointerClick size={24}/> Block Bank</h3>
            <div className="flex flex-col gap-3">
              {blocks.map(block => {
                const placed = completed.includes(block.id);
                const isNext = block.id === nextId;
                return (
                  <button key={block.id} onClick={() => handleClick(block)} disabled={placed}
                    className={`font-code text-left text-sm md:text-base px-4 py-4 rounded-xl border-4 shadow-[4px_4px_0_#1e293b] active:translate-y-1 active:translate-x-1 active:shadow-none transition-all flex justify-between items-center
                      ${placed ? 'bg-green-100 border-green-500 text-green-700 opacity-60 shadow-none translate-y-1 translate-x-1'
                      : isNext ? 'bg-yellow-200 border-slate-800 text-slate-800 hover:bg-yellow-300 animate-pulse hover:scale-105'
                      : 'bg-white border-slate-800 text-slate-800 hover:bg-slate-50 opacity-80'}`}>
                    <span>{block.label}</span>
                    <span className="font-bold opacity-50">{placed ? '✓ Placed' : '+ Add'}</span>
                  </button>
                );
              })}
            </div>
          </DoodleCard>

          {isFullyBuilt && (
            <div className="animate-bounce-in">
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

// ─── SCENE 5 : OUTRO ──────────────────────────────────────────────────────
const OutroScene = ({ goHome }: { goHome: () => void }) => {
  const [confetti, setConfetti] = useState(true);
  useEffect(() => { setTimeout(() => setConfetti(false), 3000); }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen relative px-4 text-center animate-bounce-in">
      <ConfettiBurst active={confetti} />
      <Sticker emoji="A+" color="bg-lime-300 text-5xl font-chunky" className="top-10 left-10 w-24 h-24" />
      <Sticker emoji="🧠" color="bg-yellow-300" className="top-20 right-10 animate-float-d" />
      <Sticker emoji="⭐" color="bg-pink-300" className="bottom-20 left-20" />

      <h1 className="text-6xl md:text-8xl font-chunky text-slate-800 mb-8 transform -rotate-2 animate-bounce-in">
        <span className="highlighter-yellow px-4">YOU'RE A GENIUS!</span> 🎓
      </h1>

      <DoodleCard className="max-w-3xl w-full mb-10 text-left bg-white" rotation="1">
        <h3 className="text-3xl font-chunky text-pink-500 mb-6 border-b-4 border-slate-200 pb-4">
          What You Learned Today 📚
        </h3>
        <ul className="space-y-5 font-hand text-2xl text-slate-700">
          {[
            { bg:'bg-pink-100', Icon:Cpu,    c:'text-pink-600',  t:<><b>Binary Search</b> — an algorithm that finds numbers by always guessing the middle!</> },
            { bg:'bg-cyan-100', Icon:Search, c:'text-cyan-600',  t:<>Instead of 1, 2, 3… it <b>cuts the list in half</b> every single guess!</> },
            { bg:'bg-lime-100', Icon:Code2,  c:'text-lime-600',  t:<>You say <b>"Go Higher"</b> or <b>"Go Lower"</b> and the AI always finds it in <b>≤5 guesses</b> from 20 numbers!</> },
            { bg:'bg-yellow-100', Icon:Brain, c:'text-yellow-600', t:<>The secret: always keep <code className="bg-slate-100 px-1 rounded font-code text-pink-500">low</code> and <code className="bg-slate-100 px-1 rounded font-code text-cyan-500">high</code> boundaries and narrow them down!</> },
          ].map(({ bg, Icon, c, t }, i) => (
            <li key={i} className="flex items-start gap-4 animate-slide-up" style={{ animationDelay: `${i*0.1}s` }}>
              <span className={`${bg} rounded-full p-2 border-2 border-slate-800 shrink-0`}><Icon className={c} /></span>
              <div>{t}</div>
            </li>
          ))}
        </ul>
      </DoodleCard>

      <div className="flex flex-wrap gap-4 justify-center">
        <DoodleButton onClick={() => window.location.reload()} color="bg-blue-500 text-white" className="text-2xl px-10 py-5">
          RESTART LAB 🔄
        </DoodleButton>
        <DoodleButton onClick={goHome} color="bg-yellow-300 text-slate-800" className="text-2xl px-10 py-5">
          <Home className="inline mr-2" /> Back to Home
        </DoodleButton>
      </div>
    </div>
  );
};

// ─── MAIN APP CONTROLLER ──────────────────────────────────────────────────
const TOTAL_SCENES = 5;

export default function PythonApp() {
  const [scene, setScene] = useState(0);
  const [transitionState, setTransitionState] = useState('in');
  const navigate = useNavigate();

  useEffect(() => { injectStyles(); }, []);

  const nextScene = () => {
    setTransitionState('out');
    setTimeout(() => {
      setScene(s => s + 1);
      setTransitionState('in');
      window.scrollTo(0, 0);
    }, 400);
  };

  const renderScene = () => {
    switch (scene) {
      case 0: return <IntroScene onNext={nextScene} />;
      case 1: return <VisualizerScene onNext={nextScene} />;
      case 2: return <LoopScene onNext={nextScene} />;
      case 3: return <EraseScene onNext={nextScene} />;
      case 4: return <CodeBuilderScene onNext={nextScene} />;
      case 5: return <OutroScene goHome={() => navigate('/')} />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen text-slate-900 overflow-hidden font-chunky flex flex-col">
      {/* Home Button */}
      <button
        onClick={() => navigate('/')}
        className="fixed top-4 left-4 z-50 flex items-center gap-2 font-chunky text-base uppercase tracking-wider px-4 py-2 bg-yellow-300 border-4 border-slate-800 rounded-2xl shadow-[4px_4px_0_#1e293b] active:shadow-none active:translate-y-1 active:translate-x-1 transition-all hover:bg-yellow-200"
      >
        <Home size={18} /> Home
      </button>

      {/* Progress bar */}
      {scene > 0 && scene < TOTAL_SCENES && (
        <div className="fixed top-0 left-0 w-full h-4 bg-white border-b-4 border-slate-800 z-40 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 transition-all duration-1000 ease-out flex items-center justify-end pr-1"
            style={{ width: `${(scene / TOTAL_SCENES) * 100}%` }}
          >
            <div className="w-2 h-2 bg-white rounded-full" />
          </div>
        </div>
      )}

      {/* Level counter */}
      {scene > 0 && scene < TOTAL_SCENES && (
        <div className="fixed top-4 right-4 z-50 bg-white border-4 border-slate-800 rounded-2xl px-4 py-2 shadow-[4px_4px_0_#1e293b] font-chunky text-slate-800 flex items-center gap-2">
          {Array.from({ length: TOTAL_SCENES - 1 }, (_, i) => (
            <Star key={i} size={18} className={i < scene ? 'text-yellow-400 fill-yellow-400' : 'text-slate-300'} />
          ))}
        </div>
      )}

      <main className={`flex-1 scene-transition ${transitionState === 'out' ? 'scene-out' : 'scene-in'}`}>
        {renderScene()}
      </main>
    </div>
  );
}