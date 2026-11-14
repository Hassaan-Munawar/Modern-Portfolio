/* ==========================================================================
   PORTFOLIO CONFIGURATION & DATA SOURCE
   Easily customize identity, projects, skills, timeline, and endorsements
   ========================================================================== */

const PORTFOLIO_CONFIG = {
  profile: {
    name: "Alex Vance",
    firstName: "Alex",
    role: "Senior Creative Technologist & Full-Stack Architect",
    tagline: "Engineering high-performance web systems, immersive 3D experiences, and intelligent human-computer interfaces.",
    availability: "Available for Q1/Q2 2027 Strategic Roles & Consults",
    location: "Tokyo / San Francisco / Remote",
    timezone: "Asia/Tokyo (UTC+9)",
    email: "alex.vance@craft.dev",
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    x: "https://x.com",
    discord: "alexvance#0001",
    statusText: "SYSTEM OPERATIONAL // ALL CLUSTERS ACTIVE",
    stats: [
      { number: "7+", label: "Years Experience" },
      { number: "48+", label: "Projects Shipped" },
      { number: "99.99%", label: "Uptime Reliability" },
      { number: "1.4M+", label: "Users Impacted" }
    ]
  },

  projects: [
    {
      id: "hyper-neural",
      title: "HyperNeural Engine",
      category: "AI & WebGL",
      featured: true,
      badge: "Award Winner",
      shortDesc: "Real-time browser-based neural network architecture visualizer with WebGL tensor flow graphics and sub-millisecond audio telemetry.",
      fullDesc: "HyperNeural Engine reimagines how machine learning engineers and researchers inspect neural networks. By rendering complex multi-layer perceptrons, attention heads, and diffusion latent spaces in 60fps WebGL, users can interactively manipulate tensor weights and observe activation gradients live in the browser.",
      tags: ["WebGL", "TypeScript", "Three.js", "Web Audio API", "WebAssembly"],
      metrics: ["60 FPS at 100k nodes", "Sub-10ms inference feedback", "24k GitHub Stars"],
      color: "from-purple-600 to-indigo-600",
      accent: "#8b5cf6",
      liveUrl: "https://example.com/hyper-neural",
      githubUrl: "https://github.com/example/hyper-neural",
      architecture: [
        "Custom GLSL fragment shaders for gradient flow rendering",
        "Web Workers pipeline for offloading tensor graph math",
        "Synthesized spatial audio feedback for latent space traversal"
      ]
    },
    {
      id: "nexus-cloud",
      title: "Nexus Global Edge",
      category: "Full-Stack",
      featured: true,
      badge: "Production System",
      shortDesc: "Autonomous distributed edge orchestration platform supporting multi-region canary deployments with zero-downtime routing.",
      fullDesc: "Nexus Global Edge provides instant global routing for microservices. Built with a Rust-based proxy and a modern Node/React control plane, it allows engineering teams to deploy canary clusters across 35 edge regions with real-time DDoS mitigation and automated health self-healing.",
      tags: ["Rust", "Node.js", "React", "Docker", "GraphQL", "Redis"],
      metrics: ["42% Latency Reduction", "99.999% SLA Uptime", "$180k/yr Cloud Savings"],
      color: "from-cyan-500 to-blue-600",
      accent: "#06b6d4",
      liveUrl: "https://example.com/nexus-cloud",
      githubUrl: "https://github.com/example/nexus-cloud",
      architecture: [
        "Rust core proxy with low-overhead asynchronous Tokio runtime",
        "WebSocket streaming control telemetry to unified dashboard",
        "Zero-allocation memory pipeline for 100k req/sec throughput"
      ]
    },
    {
      id: "lumina-studio",
      title: "Lumina Creative Studio",
      category: "Creative Tools",
      featured: true,
      badge: "Featured on Product Hunt",
      shortDesc: "Next-generation procedural shader studio and generative SVG vector design tool built for modern web designers and game artists.",
      fullDesc: "Lumina Studio enables non-technical designers to generate organic mathematics-based textures, procedural grain animations, and responsive vector patterns. Exports ready-to-use CSS, GLSL shaders, or SVG vector code with one click.",
      tags: ["HTML5 Canvas", "GLSL", "JavaScript", "SVG Engine", "PWA"],
      metrics: ["140k+ Active Creators", "4.9/5 Rating", "FWA of the Day"],
      color: "from-pink-500 to-rose-600",
      accent: "#f43f5e",
      liveUrl: "https://example.com/lumina-studio",
      githubUrl: "https://github.com/example/lumina-studio",
      architecture: [
        "Raymarched procedural SDF shapes in canvas",
        "Deterministic PRNG seed engine for infinite variations",
        "Zero-dependency offline-first ServiceWorker architecture"
      ]
    },
    {
      id: "aegis-sentinel",
      title: "Aegis Sentinel OSINT",
      category: "Full-Stack",
      featured: false,
      badge: "Security Core",
      shortDesc: "Enterprise threat intelligence graph platform mapping infrastructure vulnerabilities and attack surfaces in real-time.",
      fullDesc: "Aegis Sentinel ingests millions of telemetry signals per hour to identify shadow IT, exposed cryptographic secrets, and DNS anomalies. Features an interactive force-directed graph UI that lets SOC analysts trace exploit pathways effortlessly.",
      tags: ["TypeScript", "D3.js", "Go", "PostgreSQL", "Kafka"],
      metrics: ["3.2M Events/sec Ingest", "Mean Detection < 4 mins", "SOC2 Type II"],
      color: "from-emerald-500 to-teal-600",
      accent: "#10b981",
      liveUrl: "https://example.com/aegis",
      githubUrl: "https://github.com/example/aegis",
      architecture: [
        "Go ingestion daemon with zero-copy stream processing",
        "WebGPU-accelerated force-directed threat topology graph",
        "Role-based multi-tenant security architecture"
      ]
    },
    {
      id: "vortex-audio",
      title: "Vortex Spatial Sound",
      category: "AI & WebGL",
      featured: false,
      badge: "Open Source",
      shortDesc: "3D binaural spatial audio engine for the open web, simulating acoustic room impulse responses in real-time.",
      fullDesc: "Vortex Audio brings studio-grade HRTF (Head-Related Transfer Function) spatial audio to web browsers. Developers can position sound emitters in 3D coordinate space, configure wall materials (wood, marble, glass), and create immersive soundscapes.",
      tags: ["Web Audio API", "WebAssembly", "C++", "JavaScript"],
      metrics: ["< 4ms Audio Buffer", "Used in 80+ Web Games", "12k npm weekly dl"],
      color: "from-amber-500 to-orange-600",
      accent: "#f59e0b",
      liveUrl: "https://example.com/vortex-audio",
      githubUrl: "https://github.com/example/vortex-audio",
      architecture: [
        "Wasm-compiled audio convolution reverb DSP engine",
        "Dynamic Doppler effect calculation based on camera velocity",
        "Fallback stereo crossfeed for legacy hardware"
      ]
    },
    {
      id: "flux-pay",
      title: "Flux Global Payments",
      category: "Creative Tools",
      featured: false,
      badge: "Fintech",
      shortDesc: "Cross-border payment checkout UI and developer SDK with frictionless biometric authentication and micro-animations.",
      fullDesc: "Flux Pay transforms the checkout experience into a work of art. Featuring physics-based micro-interactions, automatic card issuer detection, and multi-currency conversion, it increases checkout conversion rates by 18%.",
      tags: ["JavaScript", "CSS3 Animations", "WebAuthn", "REST API"],
      metrics: ["+18% Conversion Lift", "Sub-second Auth", "100% PCI-DSS Compliant"],
      color: "from-blue-500 to-cyan-500",
      accent: "#3b82f6",
      liveUrl: "https://example.com/flux-pay",
      githubUrl: "https://github.com/example/flux-pay",
      architecture: [
        "Card morphing 3D effect responding to sensor orientation",
        "Biometric passkey authentication via WebAuthn API",
        "Ultra-lightweight 12kb bundle size"
      ]
    }
  ],

  skillCategories: {
    frontend: [
      { name: "Modern JavaScript / TypeScript", level: 98, note: "ESNext, Typings, Web Workers, Metaprogramming" },
      { name: "WebGL / Three.js / Canvas 2D", level: 92, note: "GLSL Shaders, Procedural Graphics, 60fps Optimization" },
      { name: "React, Next.js & Vue", level: 95, note: "Server Components, State Machines, Micro-frontends" },
      { name: "CSS Architecture & Animations", level: 96, note: "Custom Properties, Houdini, Fluid Typography, A11y" }
    ],
    backend: [
      { name: "Node.js, Go & Rust", level: 90, note: "High-concurrency services, Tokio, Zero-allocation DSP" },
      { name: "Distributed Systems & APIs", level: 94, note: "gRPC, GraphQL, WebSocket, Event-Driven Kafka" },
      { name: "Cloud & Infrastructure", level: 88, note: "Docker, Kubernetes, AWS, Cloudflare Workers, Terraform" },
      { name: "Databases & Caching", level: 91, note: "PostgreSQL, Redis, ClickHouse, Vector Embeddings" }
    ],
    creative: [
      { name: "Web Audio API & Sound Design", level: 89, note: "Synthetic oscillators, HRTF, procedural synthesis" },
      { name: "UI/UX & Interactive Design", level: 94, note: "Figma design systems, micro-physics, typography" },
      { name: "Performance Engineering", level: 97, note: "Core Web Vitals, memory leak profiling, DOM virtualization" },
      { name: "Generative Art & Math", level: 88, note: "Perlin noise, cellular automata, fractal geometry" }
    ]
  },

  synergyMatrix: [
    {
      combo: ["Three.js", "Web Audio API"],
      title: "Audio-Reactive 3D Worlds",
      description: "Generates reactive geometric meshes that pulse, deform, and ripple in harmonic synchrony with browser audio frequencies."
    },
    {
      combo: ["TypeScript", "Rust"],
      title: "Ultra High-Throughput Micro-Engines",
      description: "Combines strict compile-time type safety with bare-metal Wasm memory speed for real-time edge telemetry."
    },
    {
      combo: ["WebGL", "CSS Animations"],
      title: "Award-Winning Luxury Editorial UIs",
      description: "Fuses buttery smooth CSS physics with custom GPU shader backdrops for breathtaking interactive brand experiences."
    },
    {
      combo: ["Web Workers", "Canvas 2D"],
      title: "Thread-Isolated Generative Simulators",
      description: "Executes 50,000 particle physics simulations off the main UI thread, maintaining rock-solid 60 FPS even under heavy load."
    }
  ],

  timeline: [
    {
      period: "2024 — PRESENT",
      role: "Lead Creative Technologist & Systems Architect",
      company: "Kinetix Digital Labs",
      location: "San Francisco / Remote",
      achievements: [
        "Architected enterprise WebGL visualization suites servicing 500,000+ daily telemetry feeds.",
        "Pioneered in-house generative UI framework reducing frontend build times by 45%.",
        "Mentored a team of 14 senior engineers across distributed systems and modern web standards."
      ]
    },
    {
      period: "2021 — 2024",
      role: "Senior Full-Stack Engineer",
      company: "Aetheria Interactive",
      location: "Tokyo, Japan",
      achievements: [
        "Spearheaded redesign of flagship web platform, boosting Core Web Vitals to 99/100 across mobile and desktop.",
        "Built distributed real-time audio and canvas collaboration engine with WebSockets and Redis.",
        "Delivered award-winning interactive landing pages recognized by Awwwards and CSS Design Awards."
      ]
    },
    {
      period: "2019 — 2021",
      role: "Frontend & Graphics Developer",
      company: "Voxelcraft Media",
      location: "Remote",
      achievements: [
        "Developed custom 2D canvas physics engines for interactive web campaigns.",
        "Implemented micro-interaction systems and accessibility standards across 20+ client portals.",
        "Decreased initial JavaScript bundle sizes by 62% through code-splitting and asset streaming."
      ]
    }
  ],

  testimonials: [
    {
      quote: "Alex has a rare dual superpower: immaculate engineering rigor paired with the aesthetic sensitivity of a master art director. The WebGL engine he shipped surpassed all expectations.",
      author: "Elena Rostova",
      role: "VP of Engineering, Horizon AI",
      avatarText: "ER"
    },
    {
      quote: "Working with Alex was transformative for our product. He took a sluggish, complex dashboard and turned it into a silky, lightning-fast experience that our customers rave about.",
      author: "Marcus Chen",
      role: "Chief Technology Officer, EdgeScale",
      avatarText: "MC"
    },
    {
      quote: "The animations and micro-interactions Alex built for our launch campaign directly contributed to our highest-converting week in company history. Exceptional talent.",
      author: "Sarah Lindqvist",
      role: "Head of Product Design, Studio Form",
      avatarText: "SL"
    },
    {
      quote: "Alex writes the cleanest, most modular code I have seen in years. Reliable, forward-thinking, and an absolute joy to collaborate with.",
      author: "David K.",
      role: "Staff Infrastructure Architect, Veloce Labs",
      avatarText: "DK"
    }
  ]
};
