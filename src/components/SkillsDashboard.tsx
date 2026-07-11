import { useState, useMemo } from 'react';
import { 
  Cpu, Code, Layers, Sparkles, Terminal, ShieldAlert, Wifi, 
  ArrowRight, ArrowDown, HelpCircle, Check, Search, Play, RefreshCw, 
  Settings, Server, Database, Globe, Shield, GitBranch, Cloud, BookOpen
} from 'lucide-react';
import ScrollTypewriter from './ScrollTypewriter';
import { motion } from 'motion/react';

interface SubSkill {
  name: string;
  badge: string;
  level: number; // percentage
  status: 'Master' | 'Advanced' | 'Expert' | 'Stable';
  desc: string;
  projects: string[];
}

interface RoadmapNode {
  id: string;
  phase: number;
  title: string;
  category: 'Frontend' | 'Backend' | 'Database' | 'DevOps' | 'Best Practices' | 'Core';
  skills: SubSkill[];
  color: string;
}

export default function SkillsDashboard() {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('foundations');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [diagnosing, setDiagnosing] = useState<boolean>(false);
  const [diagnosticsLog, setDiagnosticsLog] = useState<string[]>([]);

  // Roadmap list directly mirroring the user's second image
  const roadmapNodes: RoadmapNode[] = useMemo(() => [
    {
      id: 'foundations',
      phase: 1,
      title: 'FOUNDATIONS (FRONTEND BASICS)',
      category: 'Frontend',
      color: 'border-l-4 border-l-[#ff8e94]',
      skills: [
        { 
          name: 'HTML', 
          badge: '5', 
          level: 98, 
          status: 'Master', 
          desc: 'High-performance semantic structure, SEO metadata frameworks, and ARIA compliant structures.',
          projects: ['saqib.zone.id index portal', 'High-fidelity cinematic landers']
        },
        { 
          name: 'CSS', 
          badge: '3', 
          level: 95, 
          status: 'Expert', 
          desc: 'Complex custom layouts, fluid flexbox/grid alignments, responsive design, and CSS variables.',
          projects: ['Neumorphic glass UI deck', 'Custom 3D isometric cards']
        },
        { 
          name: 'JAVASCRIPT', 
          badge: 'JS', 
          level: 93, 
          status: 'Advanced', 
          desc: 'ES6+ standards, asynchronous promises, state control, dynamic DOM events, and high-performance algorithms.',
          projects: ['Digital twin neural gateway', 'Dynamic web canvas handlers']
        }
      ]
    },
    {
      id: 'modern-css',
      phase: 2,
      title: 'MODERN CSS & TOOLING',
      category: 'Frontend',
      color: 'border-l-4 border-l-purple-500',
      skills: [
        { 
          name: 'Tailwind CSS', 
          badge: 'TW', 
          level: 97, 
          status: 'Master', 
          desc: 'Utility-first styling, responsive prefixes, custom configuration extenders, and dark-mode modules.',
          projects: ['Saqib Visuals web hub', 'Interactive cyber dashboards']
        },
        { 
          name: 'Sass', 
          badge: 'S', 
          level: 88, 
          status: 'Expert', 
          desc: 'Modular stylesheet structures, custom variables, mixins, nested functions, and high-scale architecture.',
          projects: ['Legacy cinematic gallery portfolio', 'Symmetric bento templates']
        },
        { 
          name: 'PostCSS', 
          badge: 'PC', 
          level: 85, 
          status: 'Stable', 
          desc: 'Automated prefixing, pre-compilation, minification, and visual design integration flows.',
          projects: ['Highly optimized asset bundlers']
        }
      ]
    },
    {
      id: 'collaboration',
      phase: 3,
      title: 'VERSION CONTROL & COLLABORATION',
      category: 'Core',
      color: 'border-l-4 border-l-emerald-500',
      skills: [
        { 
          name: 'Git', 
          badge: 'G', 
          level: 92, 
          status: 'Expert', 
          desc: 'Branch management, merge conflict resolution, complex rebase actions, and clean commit history practices.',
          projects: ['Multi-developer active sync flows', 'Automated code backups']
        },
        { 
          name: 'GitHub', 
          badge: 'GH', 
          level: 94, 
          status: 'Master', 
          desc: 'Cloud repository hosting, Pull Requests, collaborative code reviews, GitHub Pages, and CI/CD actions.',
          projects: ['Open source modules', 'Saqib Visuals digital vault']
        },
        { 
          name: 'GitLab', 
          badge: 'GL', 
          level: 80, 
          status: 'Stable', 
          desc: 'Continuous Integration pipelines, task runners, secure group boards, and automated server triggers.',
          projects: ['Enterprise client backup systems']
        }
      ]
    },
    {
      id: 'frameworks',
      phase: 4,
      title: 'FRONTEND FRAMEWORKS & LIBRARIES',
      category: 'Frontend',
      color: 'border-l-4 border-l-cyan-500',
      skills: [
        { 
          name: 'React.js', 
          badge: 'R', 
          level: 95, 
          status: 'Master', 
          desc: 'Declarative component-driven states, hooks, synthetic events, performance memoization, and dynamic rendering.',
          projects: ['Saqib Visuals Interactive Portal', 'Digital Twin AI Chat console']
        },
        { 
          name: 'Next.js', 
          badge: 'N', 
          level: 91, 
          status: 'Expert', 
          desc: 'Server-side rendering (SSR), static site generation (SSG), file-system API routers, and optimized image loaders.',
          projects: ['Dynamic techai.zone.id', 'High-performance corporate portals']
        },
        { 
          name: 'Redux', 
          badge: 'RX', 
          level: 86, 
          status: 'Advanced', 
          desc: 'Global centralized stores, slices, middleware hooks, and asynchronous actions with Redux Toolkit.',
          projects: ['Complex administrative asset trackers']
        },
        { 
          name: 'Context API', 
          badge: 'C', 
          level: 94, 
          status: 'Master', 
          desc: 'Native state providers, lightweight state management, clean custom hooks, and context-driven themes.',
          projects: ['Theme controllers', 'User preference matrix states']
        }
      ]
    },
    {
      id: 'backend',
      phase: 5,
      title: 'BACKEND DEVELOPMENT (NODE.JS)',
      category: 'Backend',
      color: 'border-l-4 border-l-yellow-500',
      skills: [
        { 
          name: 'Node.js', 
          badge: 'N', 
          level: 90, 
          status: 'Expert', 
          desc: 'Chrome V8 engine runtime, event loops, file-system handlers, and scalable server-side environments.',
          projects: ['Custom API routers', 'Realtime asset proxy engines']
        },
        { 
          name: 'Express.js', 
          badge: 'E', 
          level: 92, 
          status: 'Master', 
          desc: 'HTTP route handlers, middleware pipelines, CORS configurations, rate limiters, and RESTful web servers.',
          projects: ['Digital twin backend engine', 'Interactive secure controllers']
        },
        { 
          name: 'RESTful APIs', 
          badge: 'AP', 
          level: 94, 
          status: 'Master', 
          desc: 'JSON payload transmissions, status codes optimization, safe headers, and highly secured authentication keys.',
          projects: ['Gemini API server proxy', 'Contact form telemetry controllers']
        },
        { 
          name: 'GraphQL', 
          badge: 'Q', 
          level: 82, 
          status: 'Stable', 
          desc: 'Declarative query languages, graph schemas, resolvers development, and efficient data payload fetches.',
          projects: ['High-flexibility content schemas']
        }
      ]
    },
    {
      id: 'databases',
      phase: 6,
      title: 'DATABASES',
      category: 'Database',
      color: 'border-l-4 border-l-red-500',
      skills: [
        { 
          name: 'MongoDB', 
          badge: 'M', 
          level: 87, 
          status: 'Advanced', 
          desc: 'NoSQL document storage, complex aggregates, schema modeling with Mongoose, and dynamic collection indexes.',
          projects: ['User metadata registries', 'Content feeds collections']
        },
        { 
          name: 'PostgreSQL', 
          badge: 'P', 
          level: 89, 
          status: 'Expert', 
          desc: 'ACID transactional databases, SQL query optimization, primary key indexing, and relational schemas.',
          projects: ['Financial log systems', 'Relational identity metrics']
        },
        { 
          name: 'Firebase', 
          badge: 'F', 
          level: 93, 
          status: 'Master', 
          desc: 'Realtime Document Firestore, client authentication integrations, cloud functions, and security rules configurations.',
          projects: ['Collaborative real-time whiteboards', 'Synchronized message matrix']
        }
      ]
    },
    {
      id: 'deployment',
      phase: 7,
      title: 'DEPLOYMENT & DEVOPS',
      category: 'DevOps',
      color: 'border-l-4 border-l-pink-500',
      skills: [
        { 
          name: 'Docker', 
          badge: 'D', 
          level: 84, 
          status: 'Advanced', 
          desc: 'Micro-service image containers, multi-stage Dockerfiles, compose network layers, and fast sandbox deployments.',
          projects: ['Isolated server containers', 'Production server runtimes']
        },
        { 
          name: 'AWS', 
          badge: 'A', 
          level: 86, 
          status: 'Expert', 
          desc: 'Amazon Web Services S3 static file buckets, secure EC2 hosting nodes, and Route53 DNS portal links.',
          projects: ['High-scale image CDN storage']
        },
        { 
          name: 'Heroku', 
          badge: 'H', 
          level: 88, 
          status: 'Stable', 
          desc: 'Platform-as-a-Service agile app deployments, dynamic environment variables, and automatic GitHub sync triggers.',
          projects: ['Development API sandbox runtimes']
        },
        { 
          name: 'Netlify', 
          badge: 'NL', 
          level: 94, 
          status: 'Master', 
          desc: 'Hyper-fast global static CDN deployment, custom domain setup, redirect systems, and form processing integrations.',
          projects: ['Saqib static portfolio mirrors', 'Sleek design testbeds']
        }
      ]
    },
    {
      id: 'best-practices',
      phase: 8,
      title: 'CONTINUOUS LEARNING & BEST PRACTICES',
      category: 'Best Practices',
      color: 'border-l-4 border-l-slate-600',
      skills: [
        { 
          name: 'Testing', 
          badge: 'T', 
          level: 85, 
          status: 'Expert', 
          desc: 'Jest unit assertions, Cypress visual integration testing, client-side coverage reports, and syntax lint validations.',
          projects: ['Form validator test suites']
        },
        { 
          name: 'Web Security', 
          badge: 'S', 
          level: 91, 
          status: 'Master', 
          desc: 'HTTPS setups, secure CORS headers, cross-site scripting (XSS) guards, and environment variables isolation.',
          projects: ['Secure digital twin API endpoints', 'Encrypted database pipelines']
        },
        { 
          name: 'Performance Optimization', 
          badge: 'O', 
          level: 93, 
          status: 'Master', 
          desc: 'Vite code-splitting, heavy image lazy loading, component-level caching, and high-performance paint structures.',
          projects: ['Interactive image gallery pre-loaders']
        },
        { 
          name: 'Accessibility', 
          badge: 'A', 
          level: 89, 
          status: 'Advanced', 
          desc: 'W3C accessibility checklist compliance, screen reader compatibility, semantic tags, and high-contrast styling guides.',
          projects: ['Public-facing web portals', 'Personal landing decks']
        }
      ]
    }
  ], []);

  // Filter nodes according to search query
  const filteredNodes = useMemo(() => {
    if (!searchQuery.trim()) return roadmapNodes;
    const lowerQuery = searchQuery.toLowerCase();
    return roadmapNodes.filter(node => 
      node.title.toLowerCase().includes(lowerQuery) || 
      node.skills.some(skill => skill.name.toLowerCase().includes(lowerQuery) || skill.desc.toLowerCase().includes(lowerQuery))
    );
  }, [searchQuery, roadmapNodes]);

  // Selected node
  const activeNode = useMemo(() => {
    return roadmapNodes.find(node => node.id === selectedNodeId) || roadmapNodes[0];
  }, [selectedNodeId, roadmapNodes]);

  const [activeSkill, setActiveSkill] = useState<SubSkill>(activeNode.skills[0]);

  // When node changes, select first skill automatically
  const handleNodeSelect = (nodeId: string) => {
    setSelectedNodeId(nodeId);
    const node = roadmapNodes.find(n => n.id === nodeId);
    if (node && node.skills.length > 0) {
      setActiveSkill(node.skills[0]);
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Frontend':
        return <Globe className="w-4 h-4 text-[#ff8e94]" />;
      case 'Backend':
        return <Server className="w-4 h-4 text-[#ff8e94]" />;
      case 'Database':
        return <Database className="w-4 h-4 text-[#ff8e94]" />;
      case 'DevOps':
        return <Cloud className="w-4 h-4 text-[#ff8e94]" />;
      case 'Best Practices':
        return <BookOpen className="w-4 h-4 text-[#ff8e94]" />;
      default:
        return <Cpu className="w-4 h-4 text-[#ff8e94]" />;
    }
  };

  const triggerDiagnostic = () => {
    if (diagnosing) return;
    setDiagnosing(true);
    setDiagnosticsLog([]);

    const logStatements = [
      `Initializing system trace for: ${activeSkill.name}...`,
      `Pinging Node Node Connection Ingress... Status: [OK]`,
      `Analyzing codebase dependencies: verified standard ES Modules.`,
      `Core skill rating metrics verified: ${activeSkill.level}% proficiency.`,
      `Tracing live projects... Found: "${activeSkill.projects.join('", "')}".`,
      `Compiling performance metrics... stable average response is < 14ms.`,
      `Diagnostic successfully completed. System integrity is: EXTREMELY HIGH.`
    ];

    logStatements.forEach((statement, idx) => {
      setTimeout(() => {
        setDiagnosticsLog(prev => [...prev, `▶ ${statement}`]);
        if (idx === logStatements.length - 1) {
          setDiagnosing(false);
        }
      }, (idx + 1) * 350);
    });
  };

  return (
    <section id="skills" className="relative py-20 px-4 md:px-8 bg-dark-void">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="mb-12 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 neu-inset-sm rounded-full font-mono text-xs text-slate-600 tracking-wider mb-3">
            <Cpu className="w-3.5 h-3.5 text-[#ff8e94] animate-pulse" />
            <span>LEARNING PATHWAY</span>
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-black tracking-tighter text-slate-800 uppercase col-span-full">
            FULL STACK WEB <span className="text-stroke inline-block">ROADMAP</span>
          </h2>
          <p className="text-slate-500 font-sans mt-2 max-w-xl text-sm min-h-[1.5rem]">
            <ScrollTypewriter text="Explore Muhammad Saqib's comprehensive engineering pathway, directly aligned with his current stack competencies." delay={300} speed={25} />
          </p>
        </div>

        {/* Neumorphic Search Bar (Direct layout match to First Image!) */}
        <div className="max-w-2xl mx-auto mb-12 flex gap-3">
          <div className="flex-1 relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for masterpieces or roadmap nodes..."
              className="w-full neu-inset bg-slate-100 focus:outline-none rounded-full px-6 py-4 pl-12 text-sm text-slate-800 placeholder-slate-400"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          </div>
          <button 
            onClick={() => setSearchQuery('')}
            className="neu-raised px-6 py-4 rounded-full font-mono text-xs font-bold uppercase text-slate-500 hover:text-slate-800 transition-all shrink-0 cursor-pointer"
          >
            Clear
          </button>
        </div>

        {/* Main Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Column 1: Interactive Roadmap Graph (Occupies 2 Columns) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="neu-flat p-6 md:p-8 rounded-[32px]">
              
              {/* Header Bar */}
              <div className="flex justify-between items-center mb-8 border-b border-slate-200 pb-4">
                <h3 className="font-display text-lg font-black text-slate-800 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#ff8e94]" />
                  <span>ACTIVE SECTIONS MATRIX</span>
                </h3>
                <span className="font-mono text-[9px] text-[#ff8e94] tracking-widest bg-[#ff8e94]/5 px-2.5 py-1 rounded-full border border-[#ff8e94]/15 font-bold">
                  {filteredNodes.length} OF 8 ROADMAP BLOCKS STABLE
                </span>
              </div>

              {/* Vertical connected flowchart steps layout */}
              <div className="space-y-6 relative pl-4 md:pl-8">
                {/* SVG Connecting Vertical Line for timeline flow */}
                <div className="absolute left-[38px] md:left-[60px] top-6 bottom-6 w-1 bg-gradient-to-b from-[#ff8e94]/60 via-purple-300 to-slate-200 rounded-full z-0 pointer-events-none" />

                {filteredNodes.map((node, nodeIdx) => (
                  <motion.div
                    key={node.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: (nodeIdx % 4) * 0.08 }}
                    whileHover={{ scale: 1.005, transition: { duration: 0.2 } }}
                    className="relative z-10 group"
                  >
                    {/* Node Visual Selector wrapper */}
                    <div className="flex gap-4 md:gap-6 items-start">
                      
                      {/* Step Number Round Indicator */}
                      <button
                        onClick={() => handleNodeSelect(node.id)}
                        className={`w-11 h-11 md:w-14 md:h-14 rounded-full flex items-center justify-center font-display text-sm font-black transition-all duration-300 shrink-0 cursor-pointer ${
                          selectedNodeId === node.id
                            ? 'bg-[#ff8e94] text-white shadow-[0_0_15px_#ff8e94/50] scale-105 border-4 border-white'
                            : 'bg-slate-200 text-slate-500 border-2 border-white hover:bg-slate-300/40 hover:text-slate-800'
                        }`}
                      >
                        {node.phase}
                      </button>

                      {/* Content Card */}
                      <div
                        onClick={() => handleNodeSelect(node.id)}
                        className={`flex-1 p-5 rounded-2xl transition-all duration-300 cursor-pointer ${
                          selectedNodeId === node.id
                            ? 'neu-inset text-slate-800 scale-[0.99] border-l-4 border-l-[#ff8e94]'
                            : 'neu-raised hover:bg-slate-200/20'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                          <div className="flex items-center gap-2">
                            {getCategoryIcon(node.category)}
                            <span className="font-mono text-[9px] uppercase tracking-widest font-bold text-slate-400">
                              PHASE_0{node.phase} // {node.category}
                            </span>
                          </div>
                          
                          <div className="flex items-center gap-1.5 self-start sm:self-auto bg-slate-200/60 px-2 py-0.5 rounded-full border border-white text-[9px] font-mono font-bold text-slate-500">
                            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                            <span>NODE_VERIFIED</span>
                          </div>
                        </div>

                        <h4 className="font-display text-sm md:text-base font-black text-slate-800 tracking-tight mb-4 uppercase">
                          {node.title}
                        </h4>

                        {/* Badges and Sub-Skills grid (Directly matching style of circles in the user's first image!) */}
                        <div className="flex flex-wrap gap-2.5">
                          {node.skills.map((skill) => (
                            <button
                              key={skill.name}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleNodeSelect(node.id);
                                setActiveSkill(skill);
                              }}
                              className={`px-3 py-1.5 rounded-xl font-mono text-[10px] tracking-wider transition-all duration-300 flex items-center gap-1.5 font-bold uppercase group relative ${
                                activeSkill.name === skill.name && selectedNodeId === node.id
                                    ? 'bg-[#ff8e94] text-white shadow-sm font-black'
                                    : 'neu-raised bg-slate-100 text-slate-600 hover:text-slate-800 hover:scale-[1.02]'
                              }`}
                            >
                              <span className={`w-2 h-2 rounded-full border border-white shrink-0 ${
                                activeSkill.name === skill.name && selectedNodeId === node.id
                                  ? 'bg-white shadow-[0_0_8px_white]'
                                  : 'bg-slate-400/60'
                              }`} />
                              <span>{skill.name}</span>
                              <span className={`text-[8px] font-black ${
                                activeSkill.name === skill.name && selectedNodeId === node.id
                                  ? 'text-white/80'
                                  : 'text-[#ff8e94]'
                              }`}>
                                {skill.level}%
                              </span>

                              {/* Tooltip for skill description */}
                              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2.5 bg-slate-800 text-white text-[10px] rounded-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-[60] normal-case font-sans font-medium text-center shadow-lg pointer-events-none border border-slate-700 leading-relaxed">
                                {skill.desc}
                                <div className="absolute top-full left-1/2 -translate-x-1/2 border-[5px] border-transparent border-t-slate-800"></div>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>

                    </div>

                    {/* Desktop Connector Arrows (Except last item) */}
                    {nodeIdx < filteredNodes.length - 1 && (
                      <div className="hidden md:flex justify-center my-2 h-0 relative">
                        <div className="absolute md:left-[52px] -top-2 text-[#ff8e94]/40">
                          <ArrowDown className="w-4 h-4 animate-bounce" />
                        </div>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>

            </div>
          </motion.div>

          {/* Column 2: Diagnostic HUD Console (Occupies 1 Column) */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="neu-flat p-6 rounded-[32px] border-r-4 border-r-[#ff8e94] sticky top-24 h-full flex flex-col justify-between">
              
              {/* Header HUD Info */}
              <div>
                <div className="flex items-center gap-2 border-b border-slate-200 pb-4 mb-6">
                  <div className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff8e94] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-[#ff8e94]"></span>
                  </div>
                  <h3 className="font-mono text-xs uppercase tracking-widest text-[#ff8e94] font-bold">
                    STACK INGRESS DIAL
                  </h3>
                </div>

                {/* Simulated Telemetry Readout */}
                <div className="space-y-4">
                  <div className="font-mono text-[9px] text-slate-400 font-bold">SELECTED STACK ELEMENT</div>
                  <div className="font-display text-xl font-black text-slate-800 leading-tight flex items-center gap-2">
                    <span className="w-8 h-8 rounded-xl bg-slate-200 border border-white flex items-center justify-center font-mono text-[10px] text-[#ff8e94] font-black shrink-0 shadow-sm">
                      {activeSkill.badge}
                    </span>
                    <span>{activeSkill.name}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div>
                      <div className="font-mono text-[9px] text-slate-400 font-bold">INTEGRATED RATING</div>
                      <div className="font-display text-xl text-[#ff8e94] font-black mt-0.5">
                        {activeSkill.level}%
                      </div>
                    </div>
                    <div>
                      <div className="font-mono text-[9px] text-slate-400 font-bold">MODULE STATUS</div>
                      <div className="font-sans text-xs text-emerald-500 font-bold uppercase tracking-wider mt-1 flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" />
                        <span>{activeSkill.status}</span>
                      </div>
                    </div>
                  </div>

                  {/* Rating Slider (Direct layout match to the slider bar in the first image!) */}
                  <div>
                    <div className="flex justify-between font-mono text-[9px] text-slate-400 mb-1.5 font-bold">
                      <span>LOAD CAPACITY</span>
                      <span>{activeSkill.level}% LOADED</span>
                    </div>
                    <div className="relative w-full h-4 bg-slate-200/80 rounded-full p-1 shadow-inner overflow-hidden flex items-center">
                      <div
                        className="h-2 bg-gradient-to-r from-[#ff8e94] to-[#ff7c82] rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${activeSkill.level}%` }}
                      />
                      <div 
                        className="absolute w-3.5 h-3.5 bg-white border border-[#ff8e94] rounded-full shadow-md transition-all duration-1000 ease-out"
                        style={{ left: `calc(${activeSkill.level}% - 14px)` }}
                      />
                    </div>
                  </div>

                  <div className="font-mono text-[9px] text-slate-400 font-bold pt-1">ENGINE DESCRIPTION</div>
                  <p className="font-sans text-xs text-slate-600 leading-relaxed neu-inset-sm p-4 rounded-2xl bg-white/30">
                    {activeSkill.desc}
                  </p>

                  <div className="font-mono text-[9px] text-slate-400 font-bold pt-1">SAQIB'S ACTIVE WORKFLOWS</div>
                  <div className="space-y-1.5">
                    {activeSkill.projects.map((proj, idx) => (
                      <div 
                        key={idx}
                        className="text-xs text-slate-700 font-medium font-sans flex items-center gap-2 bg-slate-200/40 border border-white rounded-lg px-3 py-1.5"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-[#ff8e94]" />
                        <span className="truncate">{proj}</span>
                      </div>
                    ))}
                  </div>

                  {/* Run Diagnostic Button (Pill button with circular visual indicators!) */}
                  <div className="pt-2">
                    <button
                      onClick={triggerDiagnostic}
                      disabled={diagnosing}
                      className="w-full py-3 rounded-xl neu-raised hover:bg-slate-200/20 transition-all font-mono text-xs uppercase tracking-widest font-black text-slate-700 flex items-center justify-center gap-2 disabled:opacity-40 cursor-pointer"
                    >
                      {diagnosing ? (
                        <RefreshCw className="w-3.5 h-3.5 text-[#ff8e94] animate-spin" />
                      ) : (
                        <Play className="w-3.5 h-3.5 text-[#ff8e94]" />
                      )}
                      <span>SYSTEM DIAGNOSTIC RUN</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Bottom Decorative HUD Terminal Box */}
              <div className="mt-6 neu-inset bg-slate-100 p-4 rounded-2xl font-mono text-[10px] text-slate-500 space-y-1 overflow-hidden h-40 select-none">
                <div className="flex justify-between text-slate-400 border-b border-slate-200 pb-1 mb-1 font-bold">
                  <span>TERMINAL FEEDER</span>
                  <Wifi className="w-3.5 h-3.5 text-[#ff8e94] animate-pulse" />
                </div>
                {diagnosticsLog.length > 0 ? (
                  <div className="space-y-1 overflow-y-auto max-h-[100px] scrollbar-none transition-all duration-300">
                    {diagnosticsLog.map((log, idx) => (
                      <div key={idx} className={idx === diagnosticsLog.length - 1 ? 'text-[#ff8e94] font-bold' : ''}>
                        {log}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-slate-400 italic">
                    <div>▶ AWAITING COMMAND DIAGNOSTICS INITIATION...</div>
                    <div>▶ READY FOR TRACING COGNITIVE NODE SETS.</div>
                    <div>▶ PRESS "SYSTEM DIAGNOSTIC RUN" BUTTON.</div>
                  </div>
                )}
              </div>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
