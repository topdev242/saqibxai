import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Cpu, Play, CheckCircle, RefreshCw, Layers, Sparkles, Code2 } from 'lucide-react';

interface CodePreset {
  name: string;
  filename: string;
  language: string;
  description: string;
  code: string[];
}

const PRESETS: CodePreset[] = [
  {
    name: "React SoftUI Core",
    filename: "NeumorphicButton.tsx",
    language: "typescript",
    description: "Generates high-fidelity Soft UI buttons with custom spring physical interactions and responsive glowing rings.",
    code: [
      "import React from 'react';",
      "import { motion } from 'motion/react';",
      "",
      "interface SoftButtonProps {",
      "  label: string;",
      "  onClick: () => void;",
      "}",
      "",
      "export const SoftButton: React.FC<SoftButtonProps> = ({",
      "  label, onClick",
      "}) => {",
      "  return (",
      "    <motion.button",
      "      whileHover={{ scale: 1.02 }}",
      "      whileTap={{ scale: 0.98 }}",
      "      onClick={onClick}",
      "      className='neu-btn px-6 py-3 rounded-[18px] text-slate-800'",
      "    >",
      "      <span className='font-mono font-bold'>{label}</span>",
      "    </motion.button>",
      "  );",
      "};"
    ]
  },
  {
    name: "AI Vision Agent",
    filename: "gemini_agent.py",
    language: "python",
    description: "Bridges the @google/genai SDK to analyze holographic interfaces, telemetry charts, and high-frequency video frames.",
    code: [
      "import google.generativeai as genai",
      "import os",
      "",
      "class VisionCompiler:",
      "    def __init__(self):",
      "        genai.configure(api_key=os.getenv('GEMINI_API_KEY'))",
      "        self.model = genai.GenerativeModel('gemini-2.5-flash')",
      "",
      "    def analyze_frame(self, frame_bytes):",
      "        response = self.model.generate_content([",
      "            'Deconstruct visual nodes and detect neumorphic margins.',",
      "            {'mime_type': 'image/png', 'data': frame_bytes}",
      "        ])",
      "        return response.text",
      "",
      "agent = VisionCompiler()",
      "print('// Agent online: Ready to parse visual coordinates')"
    ]
  },
  {
    name: "Neural Shader",
    filename: "raymarching.frag",
    language: "glsl",
    description: "Computes signed distance functions (SDF) inside a GPU vertex pipeline to render organic floating liquid morphs.",
    code: [
      "#version 300 es",
      "precision highp float;",
      "out vec4 fragColor;",
      "uniform vec2 u_resolution;",
      "uniform float u_time;",
      "",
      "float smin(float a, float b, float k) {",
      "    float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);",
      "    return mix(b, a, h) - k * h * (1.0 - h);",
      "}",
      "",
      "void main() {",
      "    vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution) / u_resolution.y;",
      "    float d1 = length(uv) - 0.5;",
      "    float d2 = length(uv - vec2(sin(u_time), cos(u_time)) * 0.4) - 0.3;",
      "    float shape = smin(d1, d2, 0.2);",
      "    vec3 col = vec3(0.99, 0.55, 0.58) * (1.0 - smoothstep(0.0, 0.01, shape));",
      "    fragColor = vec4(col, 1.0);",
      "}"
    ]
  }
];

export default function AutoCoder() {
  const [activePresetIndex, setActivePresetIndex] = useState(0);
  const [typedLines, setTypedLines] = useState<string[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [isCompiling, setIsCompiling] = useState(false);
  const [compileProgress, setCompileProgress] = useState(0);
  const [compileLogs, setCompileLogs] = useState<string[]>([]);
  const [speed, setSpeed] = useState(30); // Milliseconds per char
  const [autoScroll, setAutoScroll] = useState(true);

  const terminalContainerRef = useRef<HTMLDivElement>(null);
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const preset = PRESETS[activePresetIndex];
  const [isSectionInView, setIsSectionInView] = useState(false);

  // Intersection Observer to start typing animation only when scrolled into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsSectionInView(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  // Auto scroll terminal code viewport inside its own container (no page hijacking)
  useEffect(() => {
    if (autoScroll && terminalContainerRef.current) {
      terminalContainerRef.current.scrollTop = terminalContainerRef.current.scrollHeight;
    }
  }, [typedLines, autoScroll]);

  // Restart typing animation when preset changes
  useEffect(() => {
    setTypedLines([""]);
    setCurrentLineIndex(0);
    setCurrentCharIndex(0);
  }, [activePresetIndex]);

  // Handle auto-typing process
  useEffect(() => {
    if (!isSectionInView || isCompiling) return;
    
    const targetLines = preset.code;
    if (currentLineIndex >= targetLines.length) return;

    const interval = setTimeout(() => {
      const currentTargetLine = targetLines[currentLineIndex];

      if (currentCharIndex < currentTargetLine.length) {
        // Typing character in the current line
        setTypedLines((prev) => {
          const next = [...prev];
          next[currentLineIndex] = currentTargetLine.substring(0, currentCharIndex + 1);
          return next;
        });
        setCurrentCharIndex((prev) => prev + 1);
      } else {
        // Finished line, advance to next line
        if (currentLineIndex < targetLines.length - 1) {
          setTypedLines((prev) => [...prev, ""]);
          setCurrentLineIndex((prev) => prev + 1);
          setCurrentCharIndex(0);
        }
      }
    }, speed);

    return () => clearTimeout(interval);
  }, [currentLineIndex, currentCharIndex, activePresetIndex, speed, isCompiling, isSectionInView]);

  // Trigger compiler compilation sequence
  const handleCompile = () => {
    if (isCompiling) return;
    setIsCompiling(true);
    setCompileProgress(0);
    setCompileLogs(["[INIT] Initializing pipeline compiler..."]);

    const logs = [
      "[PARSER] Resolving dependencies...",
      "[LINTER] 0 syntactic issues detected.",
      "[TRANSPILED] Compiling AST structure...",
      "[OPTIMIZER] Performing CJS tree-shaking...",
      "[LINKER] Embedding secure client certificates...",
      "[DEPLOYED] Production server compiled successfully!"
    ];

    let currentLogIndex = 0;
    const interval = setInterval(() => {
      setCompileProgress((prev) => {
        const next = prev + 5;
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsCompiling(false);
          }, 800);
          return 100;
        }

        // Periodically inject mock compiler log feedback
        if (next % 20 === 0 && currentLogIndex < logs.length) {
          setCompileLogs((prevLogs) => [...prevLogs, logs[currentLogIndex]]);
          currentLogIndex++;
        }
        return next;
      });
    }, 150);
  };

  return (
    <section ref={sectionRef} id="compiler" className="py-20 px-4 md:px-8 relative grid-lines border-t border-slate-200 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto w-full"
      >
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 max-w-max px-4 py-1.5 rounded-full neu-inset-sm mb-4">
            <Sparkles className="w-4 h-4 text-[#ff8e94]" />
            <span className="font-mono text-[10px] uppercase tracking-widest text-slate-500 font-black">
              Simulated Intelligence Engine
            </span>
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-black text-slate-800 tracking-tight uppercase">
            Auto Coding Core
          </h2>
          <p className="text-slate-500 font-sans text-sm mt-3 leading-relaxed">
            Witness the real-time procedural compilation and neural code stream generator structured with dynamic reactive presets.
          </p>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Controls Column (Left) */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
            
            {/* Presets List */}
            <div className="neu-raised p-6 rounded-[28px] flex-1 flex flex-col justify-between">
              <div>
                <span className="font-mono text-[10px] text-[#ff8e94] font-bold tracking-widest uppercase">
                  ACTIVE_PRESET_LIBRARY
                </span>
                
                <div className="space-y-4 mt-6">
                  {PRESETS.map((p, idx) => (
                    <button
                      key={p.name}
                      onClick={() => setActivePresetIndex(idx)}
                      className={`w-full text-left p-4 rounded-[20px] transition-all duration-300 flex items-start gap-4 outline-none ${
                        activePresetIndex === idx 
                          ? 'neu-accent-pink text-white' 
                          : 'neu-btn hover:scale-[1.01]'
                      }`}
                    >
                      <div className={`p-3 rounded-xl ${
                        activePresetIndex === idx ? 'bg-white/25 text-white' : 'bg-slate-200 text-slate-600'
                      }`}>
                        {idx === 0 ? <Code2 className="w-5 h-5" /> : idx === 1 ? <Cpu className="w-5 h-5" /> : <Layers className="w-5 h-5" />}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className={`font-display text-sm font-black uppercase ${
                          activePresetIndex === idx ? 'text-white' : 'text-slate-800'
                        }`}>
                          {p.name}
                        </div>
                        <div className={`font-mono text-[9px] truncate mt-0.5 ${
                          activePresetIndex === idx ? 'text-white/80' : 'text-slate-400'
                        }`}>
                          {p.filename}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Description Card */}
              <div className="mt-8 pt-6 border-t border-slate-200/60">
                <span className="font-mono text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                  MODULE_DESCRIPTION
                </span>
                <p className="font-sans text-xs text-slate-600 mt-2.5 leading-relaxed">
                  {preset.description}
                </p>
              </div>
            </div>

            {/* Tuning Panel (Speed, Compilation) */}
            <div className="neu-raised p-6 rounded-[28px] space-y-5">
              <span className="font-mono text-[10px] text-slate-400 font-bold uppercase tracking-widest block">
                TUNING_PARAMETERS
              </span>

              {/* Typing Speed Control */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-[10px] font-mono font-bold text-slate-500 uppercase">
                  <span>Typing Velocity</span>
                  <span className="text-[#ff8e94]">{Math.round(1000 / speed)} chars/s</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="100"
                  value={speed}
                  onChange={(e) => setSpeed(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#ff8e94]"
                />
              </div>

              {/* Action Compile buttons */}
              <div className="flex gap-3 pt-2">
                <button
                  onClick={handleCompile}
                  disabled={isCompiling}
                  className={`flex-1 neu-btn px-5 py-3.5 rounded-xl text-xs font-mono font-bold uppercase tracking-widest flex items-center justify-center gap-2 outline-none ${
                    isCompiling ? 'opacity-50 cursor-not-allowed' : 'text-slate-700'
                  }`}
                >
                  <Play className={`w-3.5 h-3.5 ${isCompiling ? 'animate-spin' : 'text-[#ff8e94]'}`} />
                  <span>{isCompiling ? 'Compiling...' : 'Run Compiler'}</span>
                </button>

                <button
                  onClick={() => {
                    setTypedLines([""]);
                    setCurrentLineIndex(0);
                    setCurrentCharIndex(0);
                  }}
                  className="neu-btn p-3.5 rounded-xl text-slate-500 hover:text-[#ff8e94]"
                  title="Reset typing sequence"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>

          {/* Terminal Screen Column (Right) */}
          <div className="lg:col-span-8 flex flex-col justify-between">
            <div className="neu-flat p-4 sm:p-6 rounded-[28px] flex-1 flex flex-col justify-between min-h-[460px] relative overflow-hidden group">
              
              {/* Header bars with fake IDE buttons */}
              <div className="flex items-center justify-between border-b border-slate-200/80 pb-4 mb-4">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-400" />
                  <div className="h-3 w-3 rounded-full bg-amber-400" />
                  <div className="h-3 w-3 rounded-full bg-emerald-400" />
                  
                  {/* File tab */}
                  <div className="ml-4 px-3 py-1 bg-white/60 border border-slate-200/80 rounded-t-lg font-mono text-[10px] text-[#ff8e94] font-bold flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5" />
                    <span>{preset.filename}</span>
                  </div>
                </div>

                <div className="font-mono text-[9px] text-slate-400 font-bold uppercase tracking-widest hidden sm:block">
                  NEURAL_ENGINE // STABLE
                </div>
              </div>

              {/* Typed code body screen */}
              <div ref={terminalContainerRef} className="flex-1 font-mono text-xs text-slate-700 bg-[#f4f7f9] rounded-2xl p-4 md:p-6 overflow-y-auto max-h-[380px] neu-inset shadow-inner">
                {typedLines.map((line, idx) => (
                  <div key={idx} className="flex min-h-[1.5rem] relative group/line hover:bg-slate-200/40 rounded px-1 transition-colors">
                    {/* Line numbering */}
                    <span className="w-8 select-none text-slate-300 font-medium text-right pr-4 text-[10px]">
                      {idx + 1}
                    </span>
                    
                    {/* Syntax highlight parsing logic on-the-fly */}
                    <span className="text-slate-800 flex-1 whitespace-pre-wrap">
                      {line?.split(' ').map((word, wordIdx) => {
                        const isKeyword = ['import', 'from', 'const', 'let', 'export', 'return', 'interface', 'class', 'def', 'def', 'import', 'as', 'float', 'void', 'uniform', 'out', 'in'].includes(word);
                        const isValue = ['true', 'false', '0', '1', '1.0', '0.0', '100', '0.5', '0.3', '0.2', '0.4', '0.01'].includes(word);
                        const isSpecial = word.startsWith('<') || word.endsWith('>') || word.includes('=>') || word.includes('import');
                        
                        let color = "text-slate-700";
                        if (isKeyword) color = "text-purple-600 font-bold";
                        else if (isValue) color = "text-amber-600";
                        else if (isSpecial) color = "text-blue-500";
                        else if (word.startsWith('"') || word.startsWith("'") || word.endsWith('"') || word.endsWith("'")) color = "text-emerald-600";
                        
                        return (
                          <span key={wordIdx} className={`${color}`}>
                            {word}{' '}
                          </span>
                        );
                      })}
                      {idx === currentLineIndex && !isCompiling && (
                        <span className="w-1.5 h-3.5 bg-[#ff8e94] inline-block animate-pulse ml-0.5" />
                      )}
                    </span>
                  </div>
                ))}
                <div ref={terminalEndRef} />
              </div>

              {/* Compilation Logs overlay (AnimatePresence) */}
              <AnimatePresence>
                {isCompiling && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 15 }}
                    className="absolute inset-x-4 bottom-4 bg-[#1e2530] text-emerald-400 p-5 rounded-2xl font-mono text-[11px] shadow-2xl flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-3">
                        <div className="flex items-center gap-2">
                          <Cpu className="w-4 h-4 text-emerald-400 animate-spin" />
                          <span className="font-bold uppercase tracking-wider">COMPILER ENGINE CORE</span>
                        </div>
                        <span className="text-emerald-400 font-bold">{compileProgress}%</span>
                      </div>

                      {/* Progress bar */}
                      <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden mb-4">
                        <motion.div
                          className="bg-gradient-to-r from-emerald-400 to-[#ff8e94] h-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${compileProgress}%` }}
                        />
                      </div>

                      {/* Simulated logs list */}
                      <div className="space-y-1.5 max-h-[100px] overflow-y-auto pr-2">
                        {compileLogs.map((log, idx) => (
                          <div key={idx} className="flex gap-2">
                            <span className="text-slate-500">[{idx}]</span>
                            <span>{log}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {compileProgress === 100 && (
                      <motion.div
                        initial={{ scale: 0.9 }}
                        animate={{ scale: 1 }}
                        className="mt-3 flex items-center gap-2 text-emerald-400 text-xs font-bold bg-emerald-500/10 p-2.5 rounded-lg border border-emerald-500/20"
                      >
                        <CheckCircle className="w-4 h-4 text-emerald-400" />
                        <span>PIPELINE VERIFICATION COMPLETE: ALL BUILDS SUCESSFULLY INSTANTIATED.</span>
                      </motion.div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </motion.div>
    </section>
  );
}
