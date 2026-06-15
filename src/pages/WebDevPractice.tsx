import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  CheckCircle2, Sparkles, Code2, Paintbrush, 
  Layout, MonitorPlay, ArrowRight, Star, FileJson, Palette,
  MousePointerClick, Home
} from 'lucide-react';

// --- INJECT FONTS AND GLOBAL STYLES ---
const injectStyles = () => {
  if (document.getElementById('codequest-styles')) return;
  const style = document.createElement('style');
  style.id = 'codequest-styles';
  style.innerHTML = `
    @import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600;700&family=Kalam:wght@400;700&family=Fira+Code:wght@400;600&display=swap');

    body {
      background-color: #f8fafc;
      background-image: radial-gradient(#cbd5e1 2px, transparent 2px);
      background-size: 30px 30px;
    }
    
    .font-chunky { font-family: 'Fredoka', sans-serif; }
    .font-hand { font-family: 'Kalam', cursive; }
    .font-code { font-family: 'Fira Code', monospace; }

    .highlighter-yellow {
      background: linear-gradient(180deg, rgba(255,255,255,0) 50%, #fde047 50%);
    }
    .highlighter-pink {
      background: linear-gradient(180deg, rgba(255,255,255,0) 50%, #f9a8d4 50%);
    }
    .highlighter-cyan {
      background: linear-gradient(180deg, rgba(255,255,255,0) 50%, #67e8f9 50%);
    }

    /* Bouncy Animations */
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
    
    /* Scene transitions */
    .scene-transition { transition: opacity 0.4s ease-in-out, transform 0.4s ease-in-out; }
    .scene-out { opacity: 0; transform: scale(0.95); }
    .scene-in { opacity: 1; transform: scale(1); }
  `;
  document.head.appendChild(style);
};

// --- AUDIO SYSTEM ---
class AudioEngine {
  constructor() { this.ctx = null; }
  playSuccess() {
    try {
      if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = this.ctx.createOscillator(); const gain = this.ctx.createGain();
      osc.type = 'triangle'; osc.frequency.setValueAtTime(440, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, this.ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.3, this.ctx.currentTime); gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.3);
      osc.connect(gain); gain.connect(this.ctx.destination);
      osc.start(); osc.stop(this.ctx.currentTime + 0.3);
    } catch (e) { console.log(e); }
  }
  playPop() {
    try {
      if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = this.ctx.createOscillator(); const gain = this.ctx.createGain();
      osc.type = 'sine'; osc.frequency.setValueAtTime(600, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(200, this.ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.2, this.ctx.currentTime); gain.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 0.1);
      osc.connect(gain); gain.connect(this.ctx.destination);
      osc.start(); osc.stop(this.ctx.currentTime + 0.1);
    } catch (e) { console.log(e); }
  }
}
const audio = new AudioEngine();

// --- REUSABLE COMPONENTS ---
const DoodleCard = ({ children, className = "", rotation = "0" }) => (
  <div 
    className={`bg-white border-4 border-slate-800 rounded-3xl p-6 md:p-8 shadow-[8px_8px_0_#1e293b] relative transition-transform duration-300 hover:-translate-y-1 hover:shadow-[12px_12px_0_#1e293b] ${className}`}
    style={{ transform: `rotate(${rotation}deg)` }}
  >
    {children}
  </div>
);

const DoodleButton = ({ onClick, children, color = "bg-yellow-300", className = "", disabled=false }) => (
  <button 
    onClick={() => { if(!disabled){ audio.playPop(); onClick(); } }} 
    disabled={disabled}
    className={`font-chunky text-xl uppercase tracking-wider px-8 py-4 border-4 border-slate-800 rounded-2xl shadow-[4px_4px_0_#1e293b] active:shadow-[0_0_0_#1e293b] active:translate-y-1 active:translate-x-1 transition-all ${disabled ? 'bg-slate-200 text-slate-400 border-slate-400 shadow-[4px_4px_0_#94a3b8] cursor-not-allowed' : color} ${className}`}
  >
    {children}
  </button>
);

const Sticker = ({ icon: Icon, emoji, color, className="" }) => (
  <div className={`absolute w-16 h-16 rounded-full border-4 border-slate-800 shadow-[4px_4px_0_#1e293b] flex items-center justify-center text-3xl animate-float ${color} ${className}`}>
    {Icon ? <Icon size={28} className="text-slate-800" strokeWidth={3} /> : emoji}
  </div>
);

// --- CLICK-TO-CODE EDITOR COMPONENT ---
const ClickEditor = ({ title, description, task, activeTab, baseHtml, baseCss, options, requiredOptionIds, onComplete }) => {
  const [appliedOptions, setAppliedOptions] = useState([]);
  const [isValid, setIsValid] = useState(false);

  const toggleOption = (opt) => {
    let newOptions;
    if (appliedOptions.includes(opt.id)) {
      newOptions = appliedOptions.filter(id => id !== opt.id);
    } else {
      newOptions = [...appliedOptions, opt.id];
    }
    setAppliedOptions(newOptions);
    audio.playPop();
  };

  useEffect(() => {
    const passed = requiredOptionIds.every(id => appliedOptions.includes(id));
    if (passed && !isValid) {
      audio.playSuccess();
    }
    setIsValid(passed);
  }, [appliedOptions, requiredOptionIds, isValid]);

  // Generate live code by injecting selected snippets into the base templates
  const appliedHtml = options.filter(o => o.category === 'html' && appliedOptions.includes(o.id)).map(o => o.snippet).join('\n    ');
  const appliedCssBody = options.filter(o => o.category === 'body_css' && appliedOptions.includes(o.id)).map(o => o.snippet).join('\n  ');
  const appliedCssDiv = options.filter(o => o.category === 'div_css' && appliedOptions.includes(o.id)).map(o => o.snippet).join('\n  ');

  const finalHtml = baseHtml.replace('{INJECT_HTML}', appliedHtml);
  const finalCss = baseCss.replace('{INJECT_BODY_CSS}', appliedCssBody).replace('{INJECT_DIV_CSS}', appliedCssDiv);

  const srcDoc = `
    <html>
      <head>
        <style>
          body { font-family: sans-serif; transition: all 0.4s; background-color: #f1f5f9; padding: 20px; }
          ${finalCss}
        </style>
      </head>
      <body>
        ${finalHtml}
      </body>
    </html>
  `;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen relative px-4 py-12 w-full max-w-7xl mx-auto animate-bounce-in">
      <div className="text-center mb-8 relative z-10">
        <span className="inline-block px-4 py-1 bg-yellow-300 border-2 border-slate-800 rounded-full font-chunky text-slate-800 mb-4 transform -rotate-2">
          CLICK & BUILD LAB 🖱️
        </span>
        <h2 className="text-4xl md:text-5xl font-chunky text-slate-800 mb-2">{title}</h2>
        <p className="font-hand text-2xl text-slate-600 bg-white px-4 py-2 rounded-xl border-2 border-slate-300 inline-block">
          {description}
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 w-full z-10 h-auto lg:h-[650px]">
        {/* Editor Side */}
        <div className="flex-1 w-full bg-[#1e1e2e] border-4 border-slate-800 rounded-3xl shadow-[8px_8px_0_#1e293b] relative flex flex-col overflow-hidden">
          
          {/* Editor Header / Tabs */}
          <div className="bg-slate-800 flex items-center pt-2 px-2 border-b-4 border-slate-900 shrink-0">
            <div className={`px-6 py-3 rounded-t-xl font-chunky flex items-center gap-2 ${activeTab === 'html' ? 'bg-[#1e1e2e] text-pink-400' : 'text-slate-400 bg-slate-800 opacity-50'}`}>
              <FileJson size={18}/> index.html
            </div>
            <div className={`px-6 py-3 rounded-t-xl font-chunky flex items-center gap-2 ${activeTab === 'css' ? 'bg-[#1e1e2e] text-cyan-400' : 'text-slate-400 bg-slate-800 opacity-50'}`}>
              <Palette size={18}/> style.css
            </div>
          </div>
          
          {/* Task Instructions */}
          <div className="bg-[#2a2a3e] p-4 font-chunky text-white border-b-2 border-slate-700 flex justify-between items-center shrink-0">
            <div><span className="text-yellow-400 mr-2">👉 Task:</span> {task}</div>
            {isValid && <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm animate-bounce shadow-md">Perfect! 🎉</span>}
          </div>

          {/* Read-Only Code Viewer */}
          <div className="flex-1 bg-transparent border-b-4 border-slate-800 p-6 overflow-y-auto font-code text-lg text-slate-300 whitespace-pre-wrap">
            {activeTab === 'html' ? (
               <div dangerouslySetInnerHTML={{ __html: finalHtml.replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/{INJECT_HTML}/g, '<!-- Click blocks below to add code! -->') }} />
            ) : (
               <div dangerouslySetInnerHTML={{ __html: finalCss.replace(/{INJECT_BODY_CSS}/g, '/* Click blocks to style body! */').replace(/{INJECT_DIV_CSS}/g, '/* Click blocks to style div! */') }} />
            )}
          </div>

          {/* Clickable Option Blocks Panel */}
          <div className="bg-slate-100 p-4 shrink-0">
            <div className="font-chunky text-slate-600 mb-2 flex items-center gap-2">
              <MousePointerClick size={18}/> Click blocks to inject code:
            </div>
            <div className="flex flex-wrap gap-3">
              {options.map((opt) => {
                const isApplied = appliedOptions.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    onClick={() => toggleOption(opt)}
                    className={`font-code text-sm px-4 py-2 rounded-xl border-4 shadow-[3px_3px_0_#1e293b] active:translate-y-1 active:translate-x-1 active:shadow-none transition-all flex items-center gap-2
                      ${isApplied 
                        ? 'bg-green-300 border-green-600 text-green-900' 
                        : 'bg-white border-slate-800 text-slate-800 hover:bg-slate-50'}`}
                  >
                    {isApplied ? <CheckCircle2 size={16}/> : '+'} {opt.label}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Live Output Side */}
        <div className="flex-1 w-full flex flex-col gap-4">
          <DoodleCard className="flex-1 p-0 overflow-hidden flex flex-col bg-white" rotation="0">
             <div className="bg-slate-100 border-b-4 border-slate-200 px-4 py-2 flex items-center gap-2 shrink-0">
                <div className="w-3 h-3 rounded-full bg-red-400 border border-slate-300"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-400 border border-slate-300"></div>
                <div className="w-3 h-3 rounded-full bg-green-400 border border-slate-300"></div>
                <span className="ml-4 font-chunky text-slate-400 text-sm">Live Preview Browser 🌍</span>
             </div>
             <iframe 
                title="live-preview"
                srcDoc={srcDoc}
                className="w-full flex-1 border-none bg-white"
                sandbox="allow-scripts"
             />
          </DoodleCard>
          
          <div className="flex justify-end shrink-0 mt-2">
             <DoodleButton onClick={onComplete} disabled={!isValid} color="bg-green-400 text-slate-900" className="w-full md:w-auto">
               {isValid ? "Nailed it! Next Step ➡️" : "Complete task to continue 🔒"}
             </DoodleButton>
          </div>
        </div>
      </div>
    </div>
  );
};


// --- STORY SCENES ---

const IntroScene = ({ onNext }) => (
  <div className="flex flex-col items-center justify-center min-h-screen relative px-4 py-12 animate-bounce-in">
    <Sticker emoji="🌐" color="bg-cyan-300" className="-top-4 -left-4 md:top-20 md:left-20" />
    <Sticker emoji="🎨" color="bg-pink-300" className="top-20 right-4 md:top-20 md:right-32" style={{animationDelay: "1s"}} />
    
    <DoodleCard className="max-w-3xl w-full text-center my-8 z-10" rotation="-1">
      <div className="inline-block px-4 py-1 bg-yellow-300 border-2 border-slate-800 rounded-full font-chunky text-slate-800 mb-6 transform -rotate-2">
        WELCOME TO WEB DEV
      </div>
      
      <h1 className="text-5xl md:text-7xl font-chunky text-slate-800 mb-8 leading-tight">
        How do <span className="text-cyan-500 underline decoration-8 underline-offset-4">Websites</span> work?
      </h1>
      
      <div className="font-hand text-2xl md:text-3xl text-slate-600 mb-12 space-y-4">
        <p>Every website you use (YouTube, TikTok, Roblox) is built using two magical languages.</p>
        <div className="flex flex-col gap-4 mt-8">
           <div className="bg-slate-50 border-4 border-slate-800 rounded-2xl p-4 transform -rotate-1 hover:rotate-0 transition-transform">
              <span className="font-chunky text-3xl text-pink-500">1. HTML</span> 🧱 <br/> <span className="text-lg text-slate-500 font-sans font-bold uppercase tracking-widest">The Skeleton</span>
           </div>
           <div className="bg-slate-50 border-4 border-slate-800 rounded-2xl p-4 transform rotate-1 hover:rotate-0 transition-transform">
              <span className="font-chunky text-3xl text-cyan-500">2. CSS</span> 🎨 <br/> <span className="text-lg text-slate-500 font-sans font-bold uppercase tracking-widest">The Paint</span>
           </div>
        </div>
      </div>

      <DoodleButton onClick={onNext} color="bg-lime-400 text-slate-800">
        Let's Build One! 🚀
      </DoodleButton>
    </DoodleCard>
  </div>
);

const WhatIsHtmlScene = ({ onNext }) => (
  <div className="flex flex-col items-center justify-center min-h-screen relative px-4 py-12 animate-bounce-in">
    <DoodleCard className="max-w-4xl w-full text-center" rotation="1">
      <h2 className="text-5xl font-chunky text-slate-800 mb-8"><span className="highlighter-pink px-2">What is HTML?</span> 🧱</h2>
      
      <div className="flex flex-col md:flex-row gap-8 items-center text-left mb-12">
        <div className="flex-1 font-hand text-2xl text-slate-700 space-y-4">
          <p>HTML stands for <b>HyperText Markup Language</b>. (Boring name, right?)</p>
          <p>Think of it as the <b>nouns</b> or the <b>skeleton</b> of a webpage.</p>
          <p>You use special "tags" wrapped in angle brackets <code className="bg-slate-200 px-2 rounded-md font-code">&lt; &gt;</code> to tell the browser what things are.</p>
        </div>
        <div className="flex-1 bg-slate-800 p-6 rounded-2xl text-white font-code text-xl border-4 border-slate-900 transform rotate-2 shadow-[6px_6px_0_#cbd5e1]">
          <div className="text-slate-400 mb-2">/* Examples */</div>
          <div><span className="text-pink-400">&lt;h1&gt;</span> A Big Title <span className="text-pink-400">&lt;/h1&gt;</span></div>
          <div className="mt-2"><span className="text-cyan-400">&lt;p&gt;</span> A normal paragraph <span className="text-cyan-400">&lt;/p&gt;</span></div>
          <div className="mt-2"><span className="text-yellow-400">&lt;img</span> src="cat.jpg" <span className="text-yellow-400">/&gt;</span></div>
        </div>
      </div>
      
      <DoodleButton onClick={onNext} color="bg-pink-400 text-white">Let me build it! ⌨️</DoodleButton>
    </DoodleCard>
  </div>
);

const WhatIsCssScene = ({ onNext }) => (
  <div className="flex flex-col items-center justify-center min-h-screen relative px-4 py-12 animate-bounce-in">
    <DoodleCard className="max-w-4xl w-full text-center" rotation="-1">
      <h2 className="text-5xl font-chunky text-slate-800 mb-8"><span className="highlighter-cyan px-2">What is CSS?</span> 🎨</h2>
      
      <div className="flex flex-col md:flex-row gap-8 items-center text-left mb-12">
        <div className="flex-1 bg-slate-800 p-6 rounded-2xl text-white font-code text-xl border-4 border-slate-900 transform -rotate-2 shadow-[6px_6px_0_#cbd5e1]">
          <div><span className="text-pink-400">h1</span> {'{'}</div>
          <div className="ml-4 text-cyan-300">color: <span className="text-yellow-300">hotpink</span>;</div>
          <div className="ml-4 text-cyan-300">font-size: <span className="text-yellow-300">50px</span>;</div>
          <div>{'}'}</div>
        </div>
        <div className="flex-1 font-hand text-2xl text-slate-700 space-y-4">
          <p>CSS stands for <b>Cascading Style Sheets</b>.</p>
          <p>If HTML is the skeleton, CSS is the <b>skin, clothes, and makeup!</b> It acts like adjectives.</p>
          <p>You select an HTML element (like `h1`), open curly braces `{ }`, and write rules for how it should look!</p>
        </div>
      </div>
      
      <DoodleButton onClick={onNext} color="bg-cyan-400 text-white">Time to paint! 🖌️</DoodleButton>
    </DoodleCard>
  </div>
);

// --- MAIN APP CONTROLLER ---
export default function App() {
  const [scene, setScene] = useState(0);
  const [transitionState, setTransitionState] = useState('in');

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
      case 0: 
        return <IntroScene onNext={nextScene} />;
      case 1: 
        return <WhatIsHtmlScene onNext={nextScene} />;
      case 2:
        return <ClickEditor 
          title="Build the Skeleton"
          description="Click the blocks to inject HTML tags into the code. Watch it build!"
          task="Add all 3 HTML blocks to build the card's structure."
          activeTab="html"
          baseHtml={`<div>\n    {INJECT_HTML}\n</div>`}
          baseCss={``}
          options={[
            { id: 'img', category: 'html', label: '<img> Add Image', snippet: '<img src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=250&q=80" alt="cute cat" />' },
            { id: 'h1', category: 'html', label: '<h1> Add Title', snippet: '<h1>Web development is fun</h1>' },
            { id: 'p', category: 'html', label: '<p> Add Paragraph', snippet: '<p>This is a paragraph or quote</p>' }
          ]}
          requiredOptionIds={['img', 'h1', 'p']}
          onComplete={nextScene}
        />;
      case 3:
        return <WhatIsCssScene onNext={nextScene} />;
      case 4:
        return <ClickEditor 
          title="Paint the Card"
          description="Look at how ugly the raw HTML is! Click the CSS blocks to style the card."
          task="Apply all the CSS styles to make the card look beautiful."
          activeTab="css"
          baseHtml={`<div>\n  <img src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=250&q=80" alt="cute cat" />\n  <h1>Web development is fun</h1>\n  <p>This is a paragraph or quote</p>\n</div>`}
          baseCss={`div {\n  {INJECT_DIV_CSS}\n}\n\nimg {\n  height: 250px;\n}\n\np {\n  color: dimgray;\n}`}
          options={[
            { id: 'bg', category: 'div_css', label: '⬜ White Background', snippet: 'background-color: white;' },
            { id: 'radius', category: 'div_css', label: '🔵 Rounded Corners', snippet: 'border-radius: 10px;' },
            { id: 'pad', category: 'div_css', label: '📏 Add Padding', snippet: 'padding: 10px;' },
            { id: 'align', category: 'div_css', label: '🎯 Center Text', snippet: 'text-align: center;' }
          ]}
          requiredOptionIds={['bg', 'radius', 'pad', 'align']}
          onComplete={nextScene}
        />;
      case 5:
        return <ClickEditor 
          title="The Magic of Layout"
          description="The card looks good, but it's stuck in the corner! Let's use Flexbox to center it."
          task="Apply the CSS Flexbox rules to the Body to center everything perfectly."
          activeTab="css"
          baseHtml={`<div>\n  <img src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=250&q=80" alt="cute cat" />\n  <h1>Web development is fun</h1>\n  <p>This is a paragraph or quote</p>\n</div>`}
          baseCss={`body {\n  height: 100vh;\n  margin: 0;\n  {INJECT_BODY_CSS}\n}\n\ndiv {\n  background-color: white;\n  border-radius: 10px;\n  padding: 10px;\n  text-align: center;\n  cursor: pointer;\n}\n\nimg {\n  height: 250px;\n  border-radius: 8px;\n}\n\np {\n  color: dimgray;\n}`}
          options={[
            { id: 'lavender', category: 'body_css', label: '🪻 Lavender Color', snippet: 'background-color: lavender;' },
            { id: 'flex', category: 'body_css', label: '📦 Flexbox Mode', snippet: 'display: flex;' },
            { id: 'center1', category: 'body_css', label: '↔️ Justify Center', snippet: 'justify-content: center;' },
            { id: 'center2', category: 'body_css', label: '↕️ Align Center', snippet: 'align-items: center;' }
          ]}
          requiredOptionIds={['lavender', 'flex', 'center1', 'center2']}
          onComplete={nextScene}
        />;
      case 6:
        return (
          <div className="flex flex-col items-center justify-center min-h-screen relative px-4 text-center animate-bounce-in">
            <Sticker emoji="A+" color="bg-lime-300 text-5xl font-chunky" className="top-10 left-10 w-24 h-24" />
            <Sticker emoji="🎉" color="bg-yellow-300" className="top-20 right-10" />
            
            <h1 className="text-6xl md:text-8xl font-chunky text-slate-800 mb-8 transform -rotate-2">
              <span className="highlighter-yellow px-4">YOU BUILT IT!</span> 🎓
            </h1>
            
            <DoodleCard className="max-w-2xl w-full mb-12 text-left bg-white" rotation="1">
              <h3 className="text-3xl font-chunky text-pink-500 mb-6 border-b-4 border-slate-200 pb-4">Web Dev Summary:</h3>
              <ul className="space-y-6 font-hand text-2xl text-slate-700">
                <li className="flex items-center gap-4">
                  <span className="bg-pink-100 rounded-full p-2 border-2 border-slate-800"><Code2 className="text-pink-600" /></span> 
                  <b>HTML</b> builds the skeleton (boxes, text, images).
                </li>
                <li className="flex items-center gap-4">
                  <span className="bg-cyan-100 rounded-full p-2 border-2 border-slate-800"><Paintbrush className="text-cyan-600" /></span> 
                  <b>CSS</b> paints the colors and changes shapes.
                </li>
                <li className="flex items-center gap-4">
                  <span className="bg-lime-100 rounded-full p-2 border-2 border-slate-800"><Layout className="text-lime-600" /></span> 
                  <b>CSS Flexbox</b> creates layouts and moves things around.
                </li>
              </ul>
            </DoodleCard>

            <DoodleButton onClick={() => window.location.reload()} color="bg-blue-500 text-white" className="text-2xl px-12 py-6">
              RESTART LESSON 🔄
            </DoodleButton>
          </div>
        );
      default: return null;
    }
  };

  const navigate = useNavigate();

  return (
    <div className="min-h-screen text-slate-900 overflow-hidden font-chunky">
      
      {/* Home Button */}
      <button
        onClick={() => navigate('/')}
        className="fixed top-4 left-4 z-50 flex items-center gap-2 font-chunky text-base uppercase tracking-wider px-4 py-2 bg-yellow-300 border-4 border-slate-800 rounded-2xl shadow-[4px_4px_0_#1e293b] active:shadow-[0_0_0_#1e293b] active:translate-y-1 active:translate-x-1 transition-all hover:bg-yellow-200"
      >
        <Home size={18} />
        Home
      </button>

      {/* Doodle Progress Bar */}
      {scene > 0 && scene < 6 && (
        <div className="fixed top-0 left-0 w-full h-4 bg-white border-b-4 border-slate-800 z-50 overflow-hidden">
          <div 
            className="h-full bg-pink-400 transition-all duration-1000 ease-out flex items-center justify-end pr-1"
            style={{ width: `${(scene / 6) * 100}%` }}
          >
             <div className="w-2 h-2 bg-white rounded-full"></div>
          </div>
        </div>
      )}

      <main className={`scene-transition ${transitionState === 'out' ? 'scene-out' : 'scene-in'}`}>
        {renderScene()}
      </main>
    </div>
  );
}