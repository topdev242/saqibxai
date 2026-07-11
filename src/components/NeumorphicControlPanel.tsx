import { useState } from 'react';
import { 
  Search, Share2, MapPin, Heart, Play, ChevronRight, ChevronLeft, Bookmark,
  User, Video, Code, Sparkles, CheckCircle
} from 'lucide-react';

export default function NeumorphicControlPanel() {
  const [activeTab, setActiveTab] = useState(2); // 1, 2, 3, 4, 5
  const [searchText, setSearchText] = useState('');
  const [sliderValue, setSliderValue] = useState(65);
  const [isToggled, setIsToggled] = useState(true);
  const [selectedTheme, setSelectedTheme] = useState('Coral'); // 'Coral', 'Graphite', 'Pacific'
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [goClickedCount, setGoClickedCount] = useState(0);
  const [heartLiked, setHeartLiked] = useState(true);
  const [shareStatus, setShareStatus] = useState('Share');
  const [locationSaved, setLocationSaved] = useState(false);
  const [selectedTopBox, setSelectedTopBox] = useState<number>(4); // Default active is 4 (the DEV node)

  const themeStyles = {
    Coral: {
      text: 'text-[#ff8e94]',
      bg: 'bg-[#ff8e94]',
      shadow: 'shadow-[0_0_6px_#ff8e94]',
      border: 'border-t-[#ff8e94] border-r-[#ff8e94]/55',
      gradient: 'from-[#ff8e94] to-[#ff7c82]',
      fill: 'fill-[#ff8e94]',
      ring: 'focus:ring-[#ff8e94]/45',
      bgAlpha: 'bg-[#ff8e94]/10',
      bgAlpha20: 'bg-[#ff8e94]/20',
    },
    Graphite: {
      text: 'text-slate-600',
      bg: 'bg-slate-600',
      shadow: 'shadow-[0_0_6px_#475569]',
      border: 'border-t-slate-600 border-r-slate-600/55',
      gradient: 'from-slate-600 to-slate-500',
      fill: 'fill-slate-600',
      ring: 'focus:ring-slate-600/45',
      bgAlpha: 'bg-slate-600/10',
      bgAlpha20: 'bg-slate-600/20',
    },
    Pacific: {
      text: 'text-blue-500',
      bg: 'bg-blue-500',
      shadow: 'shadow-[0_0_6px_#3b82f6]',
      border: 'border-t-blue-500 border-r-blue-500/55',
      gradient: 'from-blue-500 to-blue-400',
      fill: 'fill-blue-500',
      ring: 'focus:ring-blue-500/45',
      bgAlpha: 'bg-blue-500/10',
      bgAlpha20: 'bg-blue-500/20',
    }
  };

  const currentTheme = themeStyles[selectedTheme as keyof typeof themeStyles] || themeStyles.Coral;

  // Messages triggered on click
  const goPhrases = [
    "Muhammad Saqib's Art Engine: ACTIVE!",
    "Neumorphic design initialized.",
    "Commissions status: OPEN!",
    `Systems calibrated to ${selectedTheme} Mode.`,
    "Portfolio state: MASTERPIECE!"
  ];

  // Top Info Boxes mapping Saqib's personal info & work details
  const topInfoBoxes = [
    {
      id: 1,
      title: 'Age Metric',
      value: '17 Years',
      subtitle: 'AGE',
      desc: 'Age Matrix Verified // Muhammad Saqib status: Stable at 17 years old.',
      icon: <User className={`w-3.5 h-3.5 ${currentTheme.text}`} />,
    },
    {
      id: 2,
      title: 'Geoloc PK',
      value: 'Faisalabad',
      subtitle: 'FSD',
      desc: 'Geographic Node: Faisalabad, Punjab, Pakistan network actively mapped.',
      icon: <MapPin className={`w-3.5 h-3.5 ${currentTheme.text}`} />,
    },
    {
      id: 3,
      title: 'Creative Art',
      value: 'VFX / CGI',
      subtitle: 'VFX',
      desc: 'Visual FX Engine: Crafting high-end CGI, Photoshop manipulations & video edits.',
      icon: <Video className={`w-3.5 h-3.5 ${currentTheme.text}`} />,
    },
    {
      id: 4,
      title: 'Full-Stack Dev',
      value: 'React & Next',
      subtitle: 'DEV',
      desc: 'Development core: Structuring custom Neumorphic UI systems with React, TS, and Tailwind.',
      icon: <Code className={`w-3.5 h-3.5 ${currentTheme.text}`} />,
    },
    {
      id: 5,
      title: 'AI Smart Core',
      value: 'Gemini AI',
      subtitle: 'AI',
      desc: 'Cognitive Layer: Deploying server-side Google Gemini APIs and autonomous agents.',
      icon: <Sparkles className={`w-3.5 h-3.5 ${currentTheme.text}`} />,
    },
    {
      id: 6,
      title: 'Commissions',
      value: 'Accepting',
      subtitle: 'WORK',
      desc: 'Commissions Status: Active & Open! Reach out on WhatsApp to lock in slots.',
      icon: <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />,
    }
  ];

  const handleShare = () => {
    setShareStatus('Copied Link!');
    navigator.clipboard.writeText(window.location.href);
    setTimeout(() => setShareStatus('Share'), 2000);
  };

  return (
    <div className="w-full max-w-lg mx-auto neu-flat p-6 md:p-8 rounded-[32px] space-y-6 text-slate-800">
      
      {/* Top Section: Neumorphic Rounded Square Indicators */}
      <div className="grid grid-cols-6 gap-2.5">
        {topInfoBoxes.map((box) => (
          <button 
            key={box.id} 
            onClick={() => {
              setSelectedTopBox(box.id);
              setGoClickedCount(0); // Reset GO message to show box description
            }}
            className={`aspect-square rounded-2xl flex flex-col items-center justify-between transition-all duration-300 p-2 cursor-pointer select-none relative group ${
              selectedTopBox === box.id 
                ? `neu-inset ${currentTheme.text}`
                : 'neu-raised hover:scale-105 active:scale-95 text-slate-500'
            }`}
            title={box.title}
          >
            {/* Miniature Icon */}
            <div className="mt-0.5">
              {box.icon}
            </div>
            
            {/* Micro value display */}
            <span className="font-mono text-[9px] font-black text-slate-800 tracking-tighter leading-none mb-1.5 uppercase">
              {box.subtitle}
            </span>

            {/* Glowing active indicator dot */}
            <div className={`w-1.5 h-1.5 rounded-full absolute bottom-1 transition-all duration-300 ${
              selectedTopBox === box.id 
                ? `${currentTheme.bg} ${currentTheme.shadow}`
                : 'bg-slate-300/40'
            }`} />
          </button>
        ))}
      </div>

      {/* Row 2: Selectors & Toggles */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        
        {/* Tab Selectors (1-5) & Radio/Checkboxes */}
        <div className="md:col-span-6 space-y-5">
          {/* Numbers Bar (1 2 3 4 5) */}
          <div className="neu-inset-sm p-1.5 rounded-[18px] flex justify-between items-center">
            {[1, 2, 3, 4, 5].map((num) => (
              <button
                key={num}
                onClick={() => setActiveTab(num)}
                className={`w-8 h-8 rounded-full text-xs font-semibold transition-all duration-200 flex items-center justify-center ${
                  activeTab === num 
                    ? `neu-raised ${currentTheme.text} font-bold scale-105`
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {num}
              </button>
            ))}
          </div>

          {/* Radio Buttons & Checkboxes Row */}
          <div className="flex justify-around items-center py-2">
            {/* Custom Radios */}
            <div className="flex gap-3">
              {[1, 2, 3].map((r) => (
                <button
                  key={r}
                  onClick={() => setIsToggled(r === 1)}
                  className="w-6 h-6 rounded-full neu-raised flex items-center justify-center transition-all active:scale-90"
                >
                  <div className={`w-2.5 h-2.5 rounded-full transition-all ${
                    (r === 1 && isToggled) || (r === 2 && !isToggled)
                      ? `${currentTheme.bg} ${currentTheme.shadow}`
                      : 'bg-transparent'
                  }`} />
                </button>
              ))}
            </div>

            {/* Custom Checkboxes */}
            <div className="flex gap-3">
              {[1, 2, 3].map((c) => (
                <button
                  key={c}
                  onClick={() => setIsToggled(!isToggled)}
                  className={`w-6 h-6 rounded-lg neu-raised flex items-center justify-center ${currentTheme.text} transition-all active:scale-90`}
                >
                  {isToggled && c % 2 === 1 && <span className="text-[10px] font-bold">✓</span>}
                  {!isToggled && c % 2 === 0 && <span className="text-[10px] font-bold">✓</span>}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right side Selector Dropdown & Preset buttons */}
        <div className="md:col-span-6 space-y-3">
          
          {/* Dropdown Menu */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="w-full py-2.5 px-4 neu-raised rounded-xl text-left text-sm text-slate-600 flex justify-between items-center transition-all hover:scale-[1.01]"
            >
              <span>{selectedTheme} Mode</span>
              <span className="text-xs text-slate-400">▼</span>
            </button>
            {dropdownOpen && (
              <div className="absolute top-12 left-0 w-full neu-raised rounded-xl p-1.5 z-30 space-y-1">
                {['Coral', 'Graphite', 'Pacific'].map((t) => (
                  <button
                    key={t}
                    onClick={() => {
                      setSelectedTheme(t);
                      setDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 rounded-lg text-xs transition-colors ${
                      selectedTheme === t ? `${themeStyles[t as keyof typeof themeStyles].bgAlpha20} ${themeStyles[t as keyof typeof themeStyles].text} font-semibold` : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {t} Blue
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Theme Pill Presets */}
          <button 
            onClick={() => setSelectedTheme('Graphite')}
            className={`w-full py-2.5 text-center text-sm rounded-xl transition-all font-medium ${
              selectedTheme === 'Graphite' 
                ? `neu-inset ${themeStyles.Graphite.text} font-bold`
                : 'neu-raised text-slate-500 hover:text-slate-800'
            }`}
          >
            Graphite
          </button>
          
          <button 
            onClick={() => setSelectedTheme('Pacific')}
            className={`w-full py-2.5 text-center text-sm rounded-xl transition-all font-medium ${
              selectedTheme === 'Pacific' 
                ? `neu-inset ${themeStyles.Pacific.text} font-bold`
                : 'neu-raised text-slate-500 hover:text-slate-800'
            }`}
          >
            Pacific Blue
          </button>

        </div>
      </div>

      {/* Row 3: Search bar & "GO" button */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        {/* Neumorphic Search Bar */}
        <div className="md:col-span-8 relative">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            placeholder="Search for masterpieces..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className={`w-full py-3 pl-11 pr-4 neu-inset-sm rounded-2xl text-sm text-slate-700 placeholder-slate-400 outline-none focus:ring-1 ${currentTheme.ring} transition-all`}
          />
        </div>

        {/* GO Button */}
        <button
          onClick={() => setGoClickedCount(goClickedCount + 1)}
          className="md:col-span-4 py-3 neu-btn rounded-2xl font-bold text-xs uppercase tracking-widest text-slate-700 active:scale-95"
        >
          GO
        </button>
      </div>

      {/* Interactive feedback output for "GO" button or top info boxes */}
      <div className={`neu-inset-sm p-3.5 rounded-xl text-center font-mono text-[11px] ${currentTheme.text} bg-white/30 min-h-[48px] flex items-center justify-center transition-all duration-300`}>
        {goClickedCount > 0 
          ? goPhrases[goClickedCount % goPhrases.length]
          : topInfoBoxes[selectedTopBox - 1]?.desc || "Click any top box to audit Muhammad Saqib's system stats."
        }
      </div>

      {/* Row 4: Slider with dynamic display & Popup Bubble */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        {/* Soft Coral Pink Neumorphic Slider */}
        <div className="md:col-span-8 flex items-center gap-3">
          <div className="flex-1 h-3 neu-inset rounded-full relative flex items-center">
            {/* Filled Progress area with smooth coral gradient */}
            <div 
              style={{ width: `${sliderValue}%` }} 
              className={`h-2.5 bg-gradient-to-r ${currentTheme.gradient} rounded-full transition-all duration-100`}
            />
            {/* Rounded Neumorphic Slider thumb */}
            <input
              type="range"
              min="0"
              max="100"
              value={sliderValue}
              onChange={(e) => setSliderValue(Number(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
          </div>
          <span className={`font-mono text-xs font-bold ${currentTheme.text} min-w-[32px]`}>
            {sliderValue}%
          </span>
        </div>

        {/* Hello Speech Bubble */}
        <div className="md:col-span-4 flex justify-center">
          <div className="relative py-2.5 px-6 neu-raised rounded-2xl text-sm font-semibold text-slate-600 bg-white/40">
            {/* Tiny bubble tip */}
            <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-l border-t border-slate-200/50 rotate-45" />
            Hello!
          </div>
        </div>
      </div>

      {/* Row 5: Action Button controls (Play, Arrows, Share, Toggle) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        
        {/* Media controls (Left, Play, Right) */}
        <div className="md:col-span-6 flex gap-4 justify-between">
          <button className="flex-1 py-3 neu-btn rounded-xl flex items-center justify-center text-slate-500 active:scale-95">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button className="flex-1 py-3 neu-btn rounded-xl flex items-center justify-center text-slate-700 active:scale-95">
            <Play className="w-4 h-4 fill-slate-700" />
          </button>
          <button className="flex-1 py-3 neu-btn rounded-xl flex items-center justify-center text-slate-500 active:scale-95">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Share, Save, and Toggle Switch */}
        <div className="md:col-span-6 flex gap-3 justify-between items-center">
          {/* Share button */}
          <button
            onClick={handleShare}
            className="flex-1 py-2.5 neu-raised rounded-xl flex items-center justify-center gap-1.5 text-xs text-slate-600 font-semibold hover:text-slate-800 transition-colors active:scale-95"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{shareStatus}</span>
          </button>

          {/* Bookmark / Saved button */}
          <button
            onClick={() => setLocationSaved(!locationSaved)}
            className={`w-10 h-10 neu-raised rounded-xl flex items-center justify-center transition-colors active:scale-90 ${
              locationSaved ? currentTheme.text : 'text-slate-400'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${locationSaved ? currentTheme.fill : ''}`} />
          </button>

          {/* Neumorphic switch ON / OFF */}
          <button
            onClick={() => setIsToggled(!isToggled)}
            className={`w-[68px] h-10 rounded-full p-1 transition-all duration-300 relative flex items-center justify-between ${
              isToggled ? 'neu-inset' : 'neu-raised'
            }`}
          >
            <span className={`text-[9px] font-bold absolute ${isToggled ? 'left-2.5 text-slate-500' : 'right-2.5 text-slate-400'}`}>
              {isToggled ? 'ON' : 'OFF'}
            </span>
            <div 
              className={`w-8 h-8 rounded-full transition-all duration-300 flex items-center justify-center shadow-md ${
                isToggled 
                  ? `bg-gradient-to-tr ${currentTheme.gradient} text-white translate-x-[26px]`
                  : 'bg-white text-slate-400 translate-x-0'
              }`}
            />
          </button>
        </div>

      </div>

      {/* Row 6: Double Ring Loading Indicator, Heart like, Location */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        
        {/* Neumorphic dial progress indicator */}
        <div className="md:col-span-4 flex justify-around items-center">
          {/* Double ring */}
          <div className="relative w-16 h-16 rounded-full neu-raised flex items-center justify-center">
            {/* Outer coral border circle */}
            <div className="absolute inset-1.5 rounded-full border-[3px] border-slate-200" />
            <div className={`absolute inset-1.5 rounded-full border-[3px] ${currentTheme.border} border-b-transparent border-l-transparent animate-spin duration-1000`} />
            <span className="font-mono text-[10px] text-slate-500 font-bold">LIVE</span>
          </div>

          {/* Dot Dial loader (matches the dotted dial in the reference image) */}
          <div className="relative w-16 h-16 flex items-center justify-center">
            {[0, 1, 2, 3, 4, 5, 6, 7].map((dot) => (
              <div
                key={dot}
                style={{ transform: `rotate(${dot * 45}deg) translateY(-20px)` }}
                className={`absolute w-2 h-3.5 rounded-full transition-colors ${
                  dot < 4 ? currentTheme.bg : 'bg-slate-300'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Location badge */}
        <div className="md:col-span-5 flex justify-center">
          <div className="w-full py-2.5 px-4 neu-raised rounded-xl flex items-center justify-center gap-2 text-xs font-semibold text-slate-600 bg-white/30">
            <MapPin className={`w-4 h-4 ${currentTheme.text}`} />
            <span>Faisalabad, Pakistan</span>
          </div>
        </div>

        {/* Heart like button */}
        <div className="md:col-span-3 flex justify-center">
          <button
            onClick={() => setHeartLiked(!heartLiked)}
            className={`w-11 h-11 neu-raised rounded-full flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-90 ${
              heartLiked ? `${currentTheme.bgAlpha} ${currentTheme.text}` : 'text-slate-400'
            }`}
          >
            <Heart className={`w-5 h-5 transition-all ${heartLiked ? currentTheme.fill : ''}`} />
          </button>
        </div>

      </div>

    </div>
  );
}

