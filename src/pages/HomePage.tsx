import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Code2, Globe, ArrowRight, Sparkles, Rocket, Laptop, Brain } from 'lucide-react';

// --- INJECT FONTS AND GLOBAL STYLES ---
const injectStyles = () => {
  if (document.getElementById('codequest-home-styles')) return;
  const style = document.createElement('style');
  style.id = 'codequest-home-styles';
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

    .highlighter-yellow { background: linear-gradient(180deg, rgba(255,255,255,0) 50%, #fde047 50%); }
    .highlighter-pink { background: linear-gradient(180deg, rgba(255,255,255,0) 50%, #f9a8d4 50%); }
    .highlighter-cyan { background: linear-gradient(180deg, rgba(255,255,255,0) 50%, #67e8f9 50%); }

    /* Bouncy Animations */
    @keyframes bounce-in {
      0% { transform: scale(0.8); opacity: 0; }
      50% { transform: scale(1.05); }
      100% { transform: scale(1); opacity: 1; }
    }
    .animate-bounce-in { animation: bounce-in 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards; }

    @keyframes float {
      0%, 100% { transform: translateY(0) rotate(-1deg); }
      50% { transform: translateY(-8px) rotate(1deg); }
    }
    .animate-float { animation: float 3.5s ease-in-out infinite; }
    
    .animate-float-delayed { animation: float 3.5s ease-in-out infinite; animation-delay: 1.5s; }
  `;
  document.head.appendChild(style);
};

const DoodleCard = ({ children, className = "", rotation = "0" }) => (
  <div 
    className={`bg-white border-4 border-slate-800 rounded-3xl p-6 md:p-8 shadow-[8px_8px_0_#1e293b] relative transition-transform duration-300 hover:-translate-y-2 hover:shadow-[12px_12px_0_#1e293b] ${className}`}
    style={{ transform: `rotate(${rotation}deg)` }}
  >
    {children}
  </div>
);

const DoodleButton = ({ onClick, children, color = "bg-yellow-300", className = "" }) => (
  <button 
    onClick={onClick} 
    className={`font-chunky text-xl uppercase tracking-wider px-8 py-4 border-4 border-slate-800 rounded-2xl shadow-[4px_4px_0_#1e293b] active:shadow-[0_0_0_#1e293b] active:translate-y-1 active:translate-x-1 transition-all ${color} ${className}`}
  >
    {children}
  </button>
);

export default function HomePage() {
  const navigate = useNavigate();

  useEffect(() => {
    injectStyles();
  }, []);

  return (
    <div className="min-h-screen p-4 md:p-8 overflow-hidden font-chunky text-slate-800 flex flex-col items-center">
      {/* Background decorations */}
      <div className="fixed top-10 left-10 text-yellow-400 opacity-50 animate-float hidden md:block"><Sparkles size={48} /></div>
      <div className="fixed bottom-20 right-10 text-pink-400 opacity-50 animate-float-delayed hidden md:block"><Rocket size={48} /></div>
      
      {/* Hero Section */}
      <div className="max-w-4xl w-full mx-auto mt-12 mb-16 text-center animate-bounce-in">
        <div className="inline-block relative mb-6">
          <h1 className="text-5xl md:text-7xl font-bold mb-4 relative z-10 leading-tight">
            Welcome to your <br/>
            <span className="highlighter-yellow px-2 inline-block transform -rotate-2">Coding Adventure!</span> 🚀
          </h1>
        </div>
        
        <p className="text-xl md:text-2xl font-hand text-slate-700 mb-8 max-w-3xl mx-auto leading-relaxed bg-white border-4 border-slate-800 p-6 rounded-2xl shadow-[6px_6px_0_#1e293b]">
          <span className="block text-3xl mb-2 text-pink-500 font-bold">Namaste! 🙏</span>
          If you've never written a line of code before, you are in exactly the right place. 
          Coding is like having a superpower—it lets you talk to computers and tell them what to do. 
          Every app on your phone, every website you visit, and every game you play was created by someone just like you, learning one step at a time.
          <br/><br/>
          Today, your journey begins. Choose a path below to start building your very first project!
        </p>
      </div>

      {/* Options Section */}
      <div className="max-w-5xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        
        {/* Web Development Card */}
        <DoodleCard rotation="-1" className="flex flex-col h-full z-10 hover:z-20">
          <div className="absolute -top-6 -left-6 bg-pink-300 border-4 border-slate-800 rounded-full p-4 shadow-[4px_4px_0_#1e293b] animate-float hidden md:block">
            <Globe size={40} className="text-slate-800" />
          </div>
          
          <div className="mt-2 md:mt-6 flex-grow">
            <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
              <span className="highlighter-pink">Web Development</span>
            </h2>
            <p className="font-hand text-xl text-slate-700 mb-6 leading-relaxed">
              Want to build websites? Web Development is how the internet is made! You'll learn:
            </p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <div className="bg-yellow-300 rounded-full p-1 border-2 border-slate-800 mt-1">
                  <Laptop size={16} />
                </div>
                <span className="font-hand text-lg"><b>HTML:</b> The skeleton (text, images, links).</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-cyan-300 rounded-full p-1 border-2 border-slate-800 mt-1">
                  <Sparkles size={16} />
                </div>
                <span className="font-hand text-lg"><b>CSS:</b> The makeup (colors, fonts, styling).</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-pink-300 rounded-full p-1 border-2 border-slate-800 mt-1">
                  <Code2 size={16} />
                </div>
                <span className="font-hand text-lg"><b>JavaScript:</b> The muscles (making things move and work!).</span>
              </li>
            </ul>
          </div>
          
          <DoodleButton 
            color="bg-pink-300" 
            className="w-full mt-auto flex items-center justify-center gap-2 group"
            onClick={() => navigate('/webdev')}
          >
            Start Web Dev <ArrowRight className="group-hover:translate-x-2 transition-transform" />
          </DoodleButton>
        </DoodleCard>

        {/* Python Card */}
        <DoodleCard rotation="1" className="flex flex-col h-full z-10 hover:z-20">
          <div className="absolute -top-6 -right-6 bg-cyan-300 border-4 border-slate-800 rounded-full p-4 shadow-[4px_4px_0_#1e293b] animate-float-delayed hidden md:block">
            <Brain size={40} className="text-slate-800" />
          </div>
          
          <div className="mt-2 md:mt-6 flex-grow">
            <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
              <span className="highlighter-cyan">Python Programming</span>
            </h2>
            <p className="font-hand text-xl text-slate-700 mb-6 leading-relaxed">
              Python is like English—it's super easy to read and write! It's famous for:
            </p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <div className="bg-yellow-300 rounded-full p-1 border-2 border-slate-800 mt-1">
                  <Brain size={16} />
                </div>
                <span className="font-hand text-lg"><b>Artificial Intelligence:</b> Making computers think and learn.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-pink-300 rounded-full p-1 border-2 border-slate-800 mt-1">
                  <Code2 size={16} />
                </div>
                <span className="font-hand text-lg"><b>Data Science:</b> Finding secrets hidden in numbers.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-cyan-300 rounded-full p-1 border-2 border-slate-800 mt-1">
                  <Rocket size={16} />
                </div>
                <span className="font-hand text-lg"><b>Automation:</b> Making the computer do your boring homework for you!</span>
              </li>
            </ul>
          </div>
          
          <DoodleButton 
            color="bg-cyan-300" 
            className="w-full mt-auto flex items-center justify-center gap-2 group"
            onClick={() => navigate('/python')}
          >
            Start Python <ArrowRight className="group-hover:translate-x-2 transition-transform" />
          </DoodleButton>
        </DoodleCard>

      </div>
      
      {/* Footer hint */}
      <div className="mt-16 mb-8 text-center text-slate-500 font-hand text-lg animate-float">
        <p>Don't worry about breaking anything. The best way to learn is by playing!</p>
      </div>
    </div>
  );
}
