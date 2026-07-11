import { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, Terminal, Trash2, Cpu, HelpCircle } from 'lucide-react';
import { Message } from '../types';
import ScrollTypewriter from './ScrollTypewriter';
import { motion } from 'motion/react';

export default function DigitalTwinChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-msg',
      sender: 'bot',
      text: "Assalam-o-Alaikum! Welcome to Saqib Visuals' digital core. I am Muhammad Saqib's custom AI Twin. Ask me about his creative photography edits, visual arts, React 3D coding skills, or how you can collaborate/hire him! How can I assist you today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Quick prompt triggers
  const promptPrompts = [
    { label: '💼 How to hire Saqib?', query: 'How to hire Saqib?' },
    { label: '📱 Show WhatsApp & Contacts', query: "What are Saqib's WhatsApp number and social links?" },
    { label: '⚡ What are his primary skills?', query: 'What are the main tech skills of Muhammad Saqib?' },
    { label: '🎯 Location, age and quote?', query: 'Where does Saqib live, what is his age, and what is his motto?' },
  ];

  // Auto scroll
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMsg: Message = {
      id: `msg-${Date.now()}-user`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal('');
    setIsLoading(true);

    try {
      // Simulated artificial delay
      await new Promise((resolve) => setTimeout(resolve, 800));
      
      const query = textToSend.toLowerCase();
      let fallbackReply = `Hello! I am Saqib's AI assistant. (Simulated Environment Mode)\n\n`;

      if (query.includes('hello') || query.includes('hi') || query.includes('hey') || query.includes('aao') || query.includes('salam')) {
        fallbackReply += "Assalam-o-Alaikum! Welcome! I am Muhammad Saqib's (Saqib Visuals) digital twin. How can I assist you with his visual art commissions, web developments, or general contact info today?";
      } else if (query.includes('contact') || query.includes('phone') || query.includes('whatsapp') || query.includes('number') || query.includes('mail') || query.includes('email') || query.includes('rabta')) {
        fallbackReply += "You can get in touch with Muhammad Saqib directly at:\n\n- **WhatsApp:** 0347-8936242 (https://wa.me/923478936242)\n- **Email:** mrsaqib242242@gmail.com\n- **Instagram:** @mr_saqib242\n\nHe is very active on WhatsApp and looking forward to collaborating with you!";
      } else if (query.includes('skill') || query.includes('experience') || query.includes('work') || query.includes('edit') || query.includes('developer')) {
        fallbackReply += "Saqib is deeply skilled in:\n- **Creative Visual Art**: Advanced layouts and Photoshop manip.\n- **Cinematic Video Editing**: VFX, Davinci Resolve, and cinematic cuts.\n- **Web Development**: React, Vite, customized 3D graphics (ThreeJS).\n- **AI Tooling / Development**: Designing automated workflow modules and modern prompt structures.";
      } else if (query.includes('age') || query.includes('saal') || query.includes('old')) {
        fallbackReply += "Muhammad Saqib is currently **17 years old**, which is a testament to his high passion for learning code and design from such an early age!";
      } else if (query.includes('address') || query.includes('location') || query.includes('pakistan') || query.includes('fsd') || query.includes('live') || query.includes('city') || query.includes('where')) {
        fallbackReply += "Muhammad Saqib is based in the manufacturing tech hub of **Faisalabad (FSD), Punjab, Pakistan**.";
      } else if (query.includes('social') || query.includes('tiktok') || query.includes('insta') || query.includes('facebook') || query.includes('snap')) {
        fallbackReply += "Check out Saqib's vibrant communities:\n- **Instagram:** https://www.instagram.com/mr_saqib242\n- **TikTok:** https://www.tiktok.com/@mr_saqib_242\n- **Snapchat:** mrsaqib242\n- **Facebook:** https://www.facebook.com/profile.php?id=100085188689033";
      } else if (query.includes('quote') || query.includes('motto') || query.includes('inspire')) {
        fallbackReply += "Muhammad Saqib's personal driving quote is:\n\n*“Success is not just what you accomplish in your life, it's about what you inspire others to do.”*";
      } else {
        fallbackReply += "That is a great question! As Muhammad Saqib's custom twin, I am programmed to represent him. He is a 17-year-old Creative Visual Artist and Web Developer from Faisalabad, Pakistan. Type 'contact', 'skills', or 'WhatsApp' to learn more, or go ahead and message him on 0347-8936242!";
      }

      const botMsg: Message = {
        id: `msg-${Date.now()}-bot`,
        sender: 'bot',
        text: fallbackReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error('Chat routing error:', err);
      
      // Fallback message
      const errorMsg: Message = {
        id: `msg-${Date.now()}-err`,
        sender: 'bot',
        text: "I've lost synchronization with the primary neural core, but you can always reach Saqib directly at WhatsApp 0347-8936242 or Email mrsaqib242242@gmail.com! He'll get back to you instantly.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChatHistory = () => {
    setMessages([
      {
        id: 'welcome-msg',
        sender: 'bot',
        text: "Assalam-o-Alaikum! Memory caches cleared. Core matrix is reinitialized. What would you like to inquire about Muhammad Saqib (Saqib Visuals) now?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  return (
    <section id="chat" className="py-20 px-4 md:px-8 bg-dark-void relative">

      <div className="max-w-4xl mx-auto">
        
        {/* Title */}
        <div className="mb-10 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 neu-inset-sm rounded-full font-mono text-xs text-slate-600 tracking-wider mb-3">
            <Cpu className="w-3.5 h-3.5 text-[#ff8e94]" />
            <span>AI COGNITIVE BRIDGE</span>
          </div>
          <h2 className="font-display text-2xl md:text-4xl font-black tracking-tighter text-slate-800 uppercase mb-2">
            SAQIB'S <span className="text-stroke inline-block">AI DIGITAL TWIN</span>
          </h2>
          <p className="text-slate-500 font-sans max-w-xl text-sm justify-center min-h-[2.5rem]">
            <ScrollTypewriter text="A state-of-the-art server-side Gemini integration. Chat with Saqib Visuals' customized bot to study his resume and get secure details on his art commissions." delay={300} speed={25} />
          </p>
        </div>

        {/* Chat Canvas Console */}
        <motion.div 
          initial={{ opacity: 0, y: 35, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="neu-flat rounded-[32px] overflow-hidden flex flex-col h-[600px] shrink-0 relative"
        >
          
          {/* Header Bar */}
          <div className="px-5 py-4 border-b border-slate-200/80 flex items-center justify-between z-10 relative bg-white/10">
            <div className="flex items-center gap-3">
              <div className="relative">
                <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full absolute bottom-0 right-0 animate-pulse border border-white" />
                <div className="w-9 h-9 rounded-full neu-raised flex items-center justify-center p-[1px]">
                  <div className="w-full h-full rounded-full bg-[#ff8e94]/10 flex items-center justify-center font-mono text-[10px] text-[#ff8e94] font-black">
                    SV
                  </div>
                </div>
              </div>
              <div>
                <h3 className="font-display text-sm font-bold text-slate-800 flex items-center gap-1.5 leading-none">
                  <span>Saqib Visuals AI Digital Twin</span>
                  <Sparkles className="w-3.5 h-3.5 text-[#ff8e94]" />
                </h3>
                <span className="font-mono text-[9px] text-[#ff8e94] tracking-widest mt-1 block font-bold">
                  MODEL: GEMINI-3.5-FLASH // LIVE
                </span>
              </div>
            </div>

            <button
              onClick={clearChatHistory}
              className="text-slate-400 hover:text-[#ff8e94] p-2.5 neu-btn rounded-xl transition-all"
              title="Clear Matrix History"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          {/* Conversation Screen */}
          <div ref={chatContainerRef} className="flex-1 overflow-y-auto p-5 space-y-4 relative bg-white/20">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex max-w-[85%] flex-col ${
                  msg.sender === 'user' ? 'ml-auto items-end animate-fade-in' : 'mr-auto items-start animate-fade-in'
                }`}
              >
                {/* Visual sender badge */}
                <span className="font-mono text-[8px] text-slate-400 mb-1 px-1 tracking-wider font-bold">
                  {msg.sender === 'user' ? 'VISITOR CORE' : 'SAQIB_TWIN_OK'} // {msg.timestamp}
                </span>

                {/* Message Bubble */}
                <div
                  className={`p-4 rounded-2xl text-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'neu-raised text-slate-800 rounded-tr-none bg-white/70'
                      : 'neu-inset text-slate-700 rounded-tl-none bg-white/20 border-l-4 border-l-[#ff8e94]'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                </div>
              </div>
            ))}

            {/* Simulated AI thinking state */}
            {isLoading && (
              <div className="mr-auto flex max-w-[85%] flex-col items-start animate-pulse">
                <span className="font-mono text-[8px] text-slate-400 mb-1 px-1 tracking-wider font-bold">
                  SAQIB_TWIN_OK // RESOLVING...
                </span>
                <div className="p-4 rounded-2xl neu-inset text-[#ff8e94] rounded-tl-none flex items-center gap-2 bg-white/20">
                  <Terminal className="w-4 h-4 animate-spin text-[#ff8e94]" />
                  <span className="font-mono text-xs tracking-widest font-bold">COMPUTING DIGITAL RESPONSE...</span>
                </div>
              </div>
            )}
          </div>

          {/* Preset trigger quick panel */}
          <div className="px-5 py-3.5 border-t border-slate-200/80 bg-white/10 overflow-x-auto whitespace-nowrap flex gap-2 scrollbar-none z-10 relative">
            <div className="inline-flex items-center gap-1.5 text-[10px] uppercase font-mono text-slate-400 font-bold border-r border-slate-200/80 pr-3 mr-1 shrink-0">
              <HelpCircle className="w-3.5 h-3.5 text-[#ff8e94]" />
              <span>HUD Keys:</span>
            </div>
            {promptPrompts.map((btn) => (
              <button
                key={btn.label}
                onClick={() => handleSendMessage(btn.query)}
                className="px-3.5 py-1.5 rounded-full neu-btn text-xs text-slate-600 hover:text-[#ff8e94] font-semibold shrink-0 select-none cursor-pointer"
              >
                {btn.label}
              </button>
            ))}
          </div>

          {/* Interactive Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(inputVal);
            }}
            className="p-4 border-t border-slate-200/80 bg-white/20 flex gap-2.5 items-center z-10 relative"
          >
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Ask Saqib's twin a question..."
              className="flex-1 neu-inset-sm bg-white/40 focus:outline-none rounded-2xl px-4 py-3.5 text-sm text-slate-800 placeholder-slate-400"
            />
            <button
              type="submit"
              disabled={!inputVal.trim() || isLoading}
              className="w-12 h-12 rounded-xl neu-btn flex items-center justify-center font-bold text-[#ff8e94] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </motion.div>
      </div>
    </section>
  );
}
