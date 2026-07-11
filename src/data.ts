import { GalleryItem, Skill, SocialLink } from './types';

export const PERSONAL_INFO = {
  fullName: "Muhammad Saqib",
  brandName: "Saqib Visuals",
  age: 17,
  profession: "Creative Visual Artist | Content Creator | Tech Enthusiast",
  location: "Faisalabad (FSD), Pakistan",
  phone: "+92 348 3239440",
  email: "mrsaqib242242@gmail.com",
  brandMotto: "Success is not just what you accomplish in your life, it's about what you inspire others to do.",
  profileImages: [
    "https://ik.imagekit.io/shaban/SHABAN-1768573425069_nIPVZQOaT.jpg",
    "https://ik.imagekit.io/shaban/SHABAN-1768575063823_VKv0h9E-k.jpg"
  ],
  bio: "I am a passionate and motivated visual developer and AI enthusiast based in Faisalabad, Pakistan. At just 17 years old, I am deeply engrossed in bridging the gap between futuristic visual designs, computer graphics, immersive technologies, and artificial intelligence architectures. Through Saqib Visuals, I create high-impact cinematic aesthetics, complex computer designs, and custom AI agents that inspire others.",
  websites: {
    portfolio: "https://mrsaqib242.vercel.app/",
    main: "https://saqib.zone.id/"
  }
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "WhatsApp",
    platform: "WhatsApp",
    url: "https://wa.me/923483239440",
    username: "+92 348 3239440",
    color: "from-emerald-600 to-green-500",
    iconName: "Phone"
  },
  {
    name: "Instagram",
    platform: "Instagram",
    url: "https://www.instagram.com/mr_saqib242",
    username: "@mr_saqib242",
    color: "from-pink-600 to-purple-500",
    iconName: "Instagram"
  },
  {
    name: "TikTok",
    platform: "TikTok",
    url: "https://www.tiktok.com/@mr_saqib_242",
    username: "@mr_saqib_242",
    color: "bg-black text-white border border-white/20 shadow-[0_0_15px_rgba(255,255,255,0.2)]",
    iconName: "TikTok"
  },
  {
    name: "Snapchat",
    platform: "Snapchat",
    url: "https://www.snapchat.com/add/mrsaqib242",
    username: "mrsaqib242",
    color: "bg-[#FFFC00] text-black shadow-[0_0_15px_rgba(255,252,0,0.3)]",
    iconName: "Snapchat"
  },
  {
    name: "Facebook",
    platform: "Facebook",
    url: "https://www.facebook.com/profile.php?id=100085188689033",
    username: "Saqib Visuals",
    color: "from-blue-600 to-indigo-500",
    iconName: "Facebook"
  }
];

export const SKILLS_DATA: Skill[] = [
  {
    id: "ai-1",
    name: "AI Tooling & Prompt Architecture",
    percentage: 95,
    category: "Core AI",
    description: "Orchestrating multi-model systems, advanced prompt alignment with Claude/Gemini, and deploying custom vision pipelines."
  },
  {
    id: "ai-2",
    name: "AI Agent Development",
    percentage: 88,
    category: "Core AI",
    description: "Developing intelligent agents using semantic reasoning, memory stores, and integration APIs."
  },
  {
    id: "dev-1",
    name: "Web Infrastructure (React & Node)",
    percentage: 92,
    category: "Development",
    description: "Building responsive modern single-page applications and custom servers utilizing tailwind styling and Vite compilation."
  },
  {
    id: "dev-2",
    name: "Interactive Graphics (Three.js / WebGL)",
    percentage: 85,
    category: "Development",
    description: "Creating GPU-powered client-side 3D rendering canvases, custom GLSL shaders, and complex interactive models."
  },
  {
    id: "creative-1",
    name: "Cinema Edit & Color Grading",
    percentage: 96,
    category: "Creative Mastery",
    description: "Expert level cinematic video post-processing, high-fidelity color styling, motion FX, and dynamic masking."
  },
  {
    id: "creative-2",
    name: "Graphic & UI Art",
    percentage: 94,
    category: "Creative Mastery",
    description: "Futuristic brand visual assets, vector layouts, glassmorphic HUD interfaces, and dark cyber designs."
  },
  {
    id: "strat-1",
    name: "Digital Brand Formulation",
    percentage: 90,
    category: "Strategy",
    description: "Strategic design concepts, viral content strategies, and cross-channel marketing frameworks."
  },
  {
    id: "strat-2",
    name: "Creative Visionary Guidance",
    percentage: 93,
    category: "Strategy",
    description: "Ideating high-concept aesthetics, inspiring communities, and continuous technology research."
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Celestial Portal Key visual",
    category: "Photorealistic",
    url: "https://ik.imagekit.io/shaban/SHABAN-1768573425069_nIPVZQOaT.jpg",
    description: "A cosmic digital portrait showcasing futuristic lighting controls, advanced color tuning, and an glowing light leak aesthetic."
  },
  {
    id: "gal-2",
    title: "Neon Cybernetic Mindscape",
    category: "Visual FX",
    url: "https://ik.imagekit.io/shaban/SHABAN-1768573550507_ArSSmUT0tW.jpg",
    description: "Intense light contrasts with overlay masks, incorporating abstract tech elements for a high-concept graphic design vibe."
  },
  {
    id: "gal-3",
    title: "Chroma Shift Horizon",
    category: "Photorealistic",
    url: "https://ik.imagekit.io/shaban/SHABAN-1768573642529_UEEpMXFEkV.jpg",
    description: "Advanced digital styling representing Saqib's custom rendering pipeline. Bright neon accents colliding with deep space shadows."
  },
  {
    id: "gal-4",
    title: "Singularity AI Terminal",
    category: "Tech AI",
    url: "https://ik.imagekit.io/shaban/SHABAN-1768573647809_L4RIsxMgI.jpg",
    description: "A cyber-styled visual composition focusing on smart software integration, AI tools, and virtual dashboard frames."
  },
  {
    id: "gal-5",
    title: "Vivid Pulse Editorial",
    category: "Editorial",
    url: "https://ik.imagekit.io/shaban/SHABAN-1768573652854__LqIeAU47.jpg",
    description: "High-end visual marketing portrait featuring custom digital gradients, rich highlights, and sharp focus styling."
  },
  {
    id: "gal-6",
    title: "Prismatic Wave Motion",
    category: "Visual FX",
    url: "https://ik.imagekit.io/shaban/SHABAN-1768573659591_abaSpAF-y.jpg",
    description: "Motion FX mockups simulating deep-space liquid crystal glass. Highly dynamic spectral chromatic aberration."
  },
  {
    id: "gal-7",
    title: "Synthetic Identity Node",
    category: "Tech AI",
    url: "https://ik.imagekit.io/shaban/SHABAN-1768573669146_5z2ap9EbK.jpg",
    description: "Conceptualization of robotic self-identity. Smooth glossy textures combined with dense technical overlays."
  },
  {
    id: "gal-8",
    title: "Holograph Core Vector",
    category: "Tech AI",
    url: "https://ik.imagekit.io/shaban/SHABAN-1768573674849_RvEzQQfNI.jpg",
    description: "Technological projection UI. Idealistic grid alignment with interactive floating neon visual data blocks."
  },
  {
    id: "gal-9",
    title: "Liquid Glass Matrix",
    category: "Visual FX",
    url: "https://ik.imagekit.io/shaban/SHABAN-1768573679202_aZrkl8hRt.jpg",
    description: "Render representing floating translucent droplets with deep distortion filters, creating an immersive liquid glass feeling."
  },
  {
    id: "gal-10",
    title: "Amethyst Nebula Spark",
    category: "Photorealistic",
    url: "https://ik.imagekit.io/shaban/SHABAN-1768573689483_NnwuSUKqm.jpg",
    description: "Stretches of dark purple ambient lights overlaying metallic hardware frames, demonstrating supreme modern product aesthetics."
  },
  {
    id: "gal-11",
    title: "Ethereal Ghost Portrait",
    category: "Editorial",
    url: "https://ik.imagekit.io/shaban/SHABAN-1768573697274_CP3034fDP.jpg",
    description: "Soft focus, dramatic backlighting, and intricate high-frequency details optimized for futuristic visual profiles."
  },
  {
    id: "gal-12",
    title: "Glitch Vector Core",
    category: "Visual FX",
    url: "https://ik.imagekit.io/shaban/SHABAN-1768573705488_jYpVaM2u0.jpg",
    description: "Abstract digital disruption study portraying broken signal frequencies and glowing fiber optic streams."
  },
  {
    id: "gal-13",
    title: "Titanium Cyber-Visage",
    category: "Photorealistic",
    url: "https://ik.imagekit.io/shaban/SHABAN-1768575063823_VKv0h9E-k.jpg",
    description: "A dark cyberpunk photo edit showing complex facial scanning meshes, neon wiring, and micro-circuit imagery."
  },
  {
    id: "gal-14",
    title: "Liquid Neon Flow",
    category: "Visual FX",
    url: "https://ik.imagekit.io/shaban/SHABAN-1768575091370_Eff9-yBbl.jpg",
    description: "A glowing blue and magenta fluid simulation with smooth gradients and dark deep empty borders."
  },
  {
    id: "gal-15",
    title: "Cyber Void Monolithic",
    category: "Tech AI",
    url: "https://ik.imagekit.io/shaban/SHABAN-1768575128883_e-W-AMj3q.jpg",
    description: "Glowing geometric structure in an endless futuristic room, showcasing pristine hard-surface visual modeling."
  },
  {
    id: "gal-16",
    title: "Refractive Lens Sphere",
    category: "Photorealistic",
    url: "https://ik.imagekit.io/shaban/SHABAN-1768575146572_S9cSoOYEd.jpg",
    description: "Perfect crystal glass sphere reflecting a neon cityscape, displaying complex raytracing edit precision."
  },
  {
    id: "gal-17",
    title: "Spectral Frequency Edit",
    category: "Editorial",
    url: "https://ik.imagekit.io/shaban/SHABAN-1768575153097_cNAjcwYjl.jpg",
    description: "Modern brand photography utilizing chromatic contrast and futuristic overlays."
  },
  {
    id: "gal-18",
    title: "Obsidian Core Shards",
    category: "Visual FX",
    url: "https://ik.imagekit.io/shaban/SHABAN-1768575206893_2JJlY1Wm0.jpg",
    description: "Exploding glassy obsidian crystals hovering in mid-air with soft dust and volumetric light rays."
  },
  {
    id: "gal-19",
    title: "Bio-Tech Fiber Network",
    category: "Tech AI",
    url: "https://ik.imagekit.io/shaban/SHABAN-1768575218262_6SqMS7ijo.jpg",
    description: "Close-up render of glowing bio-synthetic neurological cords transferring server information."
  },
  {
    id: "gal-20",
    title: "Void Station Portal",
    category: "Photorealistic",
    url: "https://ik.imagekit.io/shaban/SHABAN-1768575233008_FM9BCgwYX.jpg",
    description: "An infinite deep galactic sci-fi tunnel illuminated by orange warning lights and neon laser relays."
  },
  {
    id: "gal-21",
    title: "Radiant Pulse Waveguide",
    category: "Visual FX",
    url: "https://ik.imagekit.io/shaban/SHABAN-1768575235727_gOIsiMEMW.jpg",
    description: "Sound visualization design showing layered glowing rings drifting over an infinite metallic ocean."
  },
  {
    id: "gal-22",
    title: "Hologram Interface HUD",
    category: "Tech AI",
    url: "https://ik.imagekit.io/shaban/SHABAN-1768575240340_5tz9dWXNo.jpg",
    description: "Full viewport futuristic user interface mockup showing diagnostic logs, battery levels, and telemetry dials."
  },
  {
    id: "gal-23",
    title: "Chroma Flare Editorial",
    category: "Editorial",
    url: "https://ik.imagekit.io/shaban/SHABAN-1768575245369_aFwAR5G1A.jpg",
    description: "A bright cyan flare crossing a polished glass visor, making it look incredibly realistic and organic."
  },
  {
    id: "gal-24",
    title: "Molten Mercury Core",
    category: "Visual FX",
    url: "https://ik.imagekit.io/shaban/SHABAN-1768575256985_nCso21_yg.jpg",
    description: "Highly reflective silver metallic fluid swirling gracefully in a dark void. Excellent liquid reflection study."
  },
  {
    id: "gal-25",
    title: "Luminescent Spire",
    category: "Photorealistic",
    url: "https://ik.imagekit.io/shaban/SHABAN-1768575261320_xDKXsGy9j.jpg",
    description: "An isolated glowing glass monolithic structure beaming an intense blue light straight up into a starry atmosphere."
  },
  {
    id: "gal-26",
    title: "Deconstructed Circuitry",
    category: "Tech AI",
    url: "https://ik.imagekit.io/shaban/SHABAN-1768575265565_APidCqJd2.jpg",
    description: "An intricate micro-chip configuration suspended in space, with miniature power lanes emitting warm copper streams."
  },
  {
    id: "gal-27",
    title: "Hyper-Focus Portrait Studio",
    category: "Editorial",
    url: "https://ik.imagekit.io/shaban/SHABAN-1768575273776_12t6fSWUNF.jpg",
    description: "Professional creative photography session portraying Muhammad Saqib's sleek dark digital branding."
  },
  {
    id: "gal-28",
    title: "Atmospheric Heat Vent",
    category: "Visual FX",
    url: "https://ik.imagekit.io/shaban/SHABAN-1768575281292_KWCWQm1tp.jpg",
    description: "Heatwave thermal distortion editing showing red, yellow, and deep navy blue thermal profiles."
  },
  {
    id: "gal-29",
    title: "Sub-Zero Crypt Storage",
    category: "Tech AI",
    url: "https://ik.imagekit.io/shaban/SHABAN-1768575289386_Ohy6x5nR7.jpg",
    description: "A cold blue sci-fi server vault with frozen ice mist and bright white circular diagnostic rings."
  },
  {
    id: "gal-30",
    title: "Aura Diffusion Filter",
    category: "Editorial",
    url: "https://ik.imagekit.io/shaban/SHABAN-1768575387302_iPzMxeVnf.jpg",
    description: "A gorgeous pastel colors splash showing smooth peach and lavender gradients, blended with film grain vectors."
  },
  {
    id: "gal-31",
    title: "Quantum Computer Node",
    category: "Tech AI",
    url: "https://ik.imagekit.io/shaban/SHABAN-1768575391677_bsAlvqZL9.jpg",
    description: "Complex sub-atomic network computing lines colliding in a central hyper-dense light processor."
  },
  {
    id: "gal-32",
    title: "Infinite Mirror Horizon",
    category: "Photorealistic",
    url: "https://ik.imagekit.io/shaban/SHABAN-1768575400809_AMhNzr8n3.jpg",
    description: "Reflective dark obsidian floor reflecting multiple glowing neon rods that extend to infinity."
  },
  {
    id: "gal-33",
    title: "Fluid Mercury Swarm",
    category: "Visual FX",
    url: "https://ik.imagekit.io/shaban/SHABAN-1768575407874_LewPrAdHC.jpg",
    description: "Glossy floating metallic spheres grouped to form a complex interactive mechanical sculpture in dark blue airspace."
  },
  {
    id: "gal-34",
    title: "Cybernetic Eyes Vision",
    category: "Tech AI",
    url: "https://ik.imagekit.io/shaban/SHABAN-1768575415857_lNqkpn9Iz.jpg",
    description: "Close up graphic design of an advanced lens array emitting glowing tracking matrices and laser lines."
  }
];
