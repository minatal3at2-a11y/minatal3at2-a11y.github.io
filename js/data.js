/**
 * Portfolio Configuration & Bilingual Content (AR / EN)
 * -----------------------------------------------------
 * Edit this file to customize your name, bio, skills, projects, and contact info.
 */

window.PORTFOLIO_DATA = {
  profile: {
    brandMark: "MT.",
    email: "mina.tal3at@example.com",
    location: {
      ar: "القاهرة، مصر",
      en: "Cairo, Egypt"
    },
    availability: {
      ar: "متاح لمشاريع جديدة وفرص عمل",
      en: "Available for new projects & roles"
    },
    socials: [
      { name: "GitHub", url: "https://github.com/minatal3at2-a11y", icon: "github" },
      { name: "LinkedIn", url: "https://linkedin.com/", icon: "linkedin" },
      { name: "X / Twitter", url: "https://x.com/", icon: "twitter" }
    ]
  },

  i18n: {
    ar: {
      metaTitle: "مينا طلعت | مطور برمجيات وتطبيقات ويب وموبايل",
      nav: {
        about: "نبذة عني",
        skills: "المهارات",
        projects: "الأعمال",
        experience: "الخبرات",
        contact: "تواصل معي"
      },
      hero: {
        greeting: "أهلاً بك، أنا",
        name: "مينا طلعت",
        roles: [
          "مطور برمجيات متكامل (Full-Stack)",
          "مطور تطبيقات ويب وموبايل",
          "مصمم تجارب تفاعلية ورسوميات ثلاثية الأبعاد"
        ],
        summary:
          "أصمّم وأبني منتجات رقمية هادئة، سريعة، ومرتبة — تجمع بين هندسة البرمجيات الدقيقة وتفاصيل التفاعل السلسة على الويب، الموبايل، وسطح المكتب.",
        ctaPrimary: "استعرض أعمالي",
        ctaSecondary: "تواصل معي",
        cardTitle: "ملف المطور",
        cardStatus: "تركيز حالي",
        cardFocus: "بناء واجهات وتطبيقات عالية الأداء",
        stats: [
          { value: "3+", label: "سنوات خبرة" },
          { value: "18+", label: "مشروع مكتمل" },
          { value: "99%", label: "اهتمام بالتفاصيل" }
        ]
      },
      about: {
        eyebrow: "01 / نبذة عني",
        title: "أحوّل الأفكار المعقدة إلى برمجيات بسيطة وواضحة",
        lead:
          "أؤمن بأن البرمجيات الممتازة لا تحتاج إلى ضجيج بصري؛ بل إلى بنية نظيفة، أداء سريع، وتفاعلات طبيعية تخدم المستخدم بذكاء.",
        paragraphs: [
          "أعمل على تطوير تطبيقات الويب الحديثة، تطبيقات الموبايل متعددة المنصات بـ Flutter، وتطبيقات سطح المكتب التفاعلية، مع شغف خاص ببناء محركات الألعاب الخفيفة وتجارب الـ WebGL وواجهات المستخدم السلسة.",
          "أهتم طوال دورة التطوير بنظافة الكود، قابلية الصيانة، ودعم اللغتين العربية والإنجليزية بنفس المستوى من الاتقان البصري."
        ],
        highlights: [
          {
            title: "هندسة نظيفة",
            desc: "كود منظم وقابل للتوسع يسهل تطويره وصيانته."
          },
          {
            title: "تفاعل هادئ ومدروس",
            desc: "حركات ناعمة واستجابة فورية لكل لمسة وضغطة."
          },
          {
            title: "تعدد المنصات",
            desc: "حلول متكاملة تعمل على الويب، أندرويد، وسطح المكتب."
          }
        ]
      },
      skills: {
        eyebrow: "02 / القدرات التقنية",
        title: "الأدوات والتقنيات التي أعتمد عليها",
        subtitle: "اختر أي تقنية لاستكشاف تفاصيل استخدامها في مشاريعي.",
        groups: [
          {
            id: "web",
            title: "تطوير الويب والواجهات",
            items: [
              { name: "HTML5 / CSS3", level: "متقدم", note: "تصميم متجاوب، CSS Grid/Flex، ودعم RTL/LTR احترافي" },
              { name: "JavaScript (ES6+)", level: "متقدم", note: "بناء تفاعلات سلسة وإدارة الحالة بدون تعقيد" },
              { name: "TypeScript", level: "متقدم", note: "كتابة شيفرة آمنة الأنواع للمشاريع متوسطة وكبيرة الحجم" },
              { name: "React / Next.js", level: "متقدم", note: "بناء واجهات SPA و SSR سريعة ومنظمة" },
              { name: "PWA & Service Workers", level: "متقدم", note: "تطبيقات ويب تعمل بدون إنترنت وقابلة للتثبيت" }
            ]
          },
          {
            id: "mobile",
            title: "الموبايل وسطح المكتب",
            items: [
              { name: "Flutter & Dart", level: "متقدم", note: "تطبيقات موبايل وسطح مكتب بواجهة واحدة سلسة" },
              { name: "Python", level: "متقدم", note: "بناء خوادم REST API وأدوات أتمتة وتطبيقات سطح مكتب" },
              { name: "C# / .NET", level: "متوسط", note: "بناء مشغّلات ومثبّتات تطبيقات ويندوز" },
              { name: "Android Packaging", level: "متوسط", note: "تهيئة التطبيقات والألعاب للعمل على أجهزة أندرويد" }
            ]
          },
          {
            id: "interactive",
            title: "الرسوميات والتفاعل",
            items: [
              { name: "Three.js & WebGL", level: "متقدم", note: "مشاهد ثلاثية الأبعاد، إضاءة، وكاميرات متعددة" },
              { name: "HTML5 Canvas", level: "متقدم", note: "أنظمة جسيمات وحلقات رسم 60 إطاراً في الثانية" },
              { name: "Web Audio API", level: "متقدم", note: "توليد مؤثرات صوتية تفاعلية برمجياً دون ملفات ثقيلة" },
              { name: "UI Motion Design", level: "متقدم", note: "تحريك مدروس يراعي راحة العين والأداء" }
            ]
          }
        ]
      },
      projects: {
        eyebrow: "03 / مختارات من أعمالي",
        title: "مشاريع مبنية بعناية وشغف",
        subtitle: "اضغط على أي مشروع لعرض التفاصيل المعمارية والمميزات التقنية.",
        filters: [
          { id: "all", label: "الكل" },
          { id: "web", label: "ويب و PWA" },
          { id: "mobile", label: "موبايل وسطح مكتب" },
          { id: "games", label: "ثلاثي الأبعاد وألعاب" }
        ],
        viewDetails: "تفاصيل المشروع",
        modalFeatures: "أبرز المميزات",
        modalStack: "التقنيات المستخدمة",
        modalPlatform: "بيئة التشغيل",
        modalOpenLink: "عرض المشروع",
        modalClose: "إغلاق"
      },
      experience: {
        eyebrow: "04 / المسار والخبرة",
        title: "خطوات عملية في بناء البرمجيات",
        items: [
          {
            period: "2025 — الآن",
            role: "مطور برمجيات مستقل (Full-Stack & Mobile)",
            place: "عمل حر ومشاريع خاصة",
            summary:
              "تطوير تطبيقات ويب تفاعلية ومشاريع متعددة المنصات تجمع بين Python و JavaScript و Flutter مع تركيز خاص على جودة التجربة البصرية."
          },
          {
            period: "2024 — 2025",
            role: "مطور تطبيقات الويب التفاعلية و PWA",
            place: "مشاريع هندسية وتطبيقات متصفح",
            summary:
              "بناء تطبيقات تعمل دون اتصال عبر Service Workers وتطوير محركات ألعاب خفيفة باستخدام Canvas و Three.js و Web Audio API."
          },
          {
            period: "2023 — 2024",
            role: "بناء الأساسيات وتطبيقات سطح المكتب",
            place: "تطوير أنظمة محلية وأدوات مساعدة",
            summary:
              "تصميم برمجيات سطح مكتب بـ Python و C# مع واجهات واضحة وهيكلة بيانات محلية سريعة."
          }
        ]
      },
      contact: {
        eyebrow: "05 / تواصل معي",
        title: "لنصنع شيئاً مميزاً وهادئاً معاً",
        subtitle:
          "سواء كان لديك مشروع جديد، فكرة تطبيق، أو فرصة تعاون — يسعدني دائماً سماع تفاصيل فكرتك.",
        copyEmail: "نسخ البريد الإلكتروني",
        copied: "تم نسخ البريد بنجاح!",
        form: {
          nameLabel: "الاسم",
          namePlaceholder: "اكتب اسمك الكريم",
          emailLabel: "البريد الإلكتروني",
          emailPlaceholder: "name@example.com",
          messageLabel: "تفاصيل الرسالة",
          messagePlaceholder: "أخبرني باختصار عن مشروعك أو استفسارك...",
          submit: "إرسال الرسالة",
          sending: "جارٍ الإرسال...",
          sentTitle: "تم استلام رسالتك!",
          sentDesc: "شكراً لتواصلك، سأرد عليك في أقرب وقت ممكن.",
          sendAnother: "إرسال رسالة أخرى"
        }
      },
      footer: {
        rights: "صُمّم وبُني بعناية وهدوء.",
        backToTop: "العودة للأعلى"
      }
    },

    en: {
      metaTitle: "Mina Talaat | Software, Web & Mobile Developer",
      nav: {
        about: "About",
        skills: "Skills",
        projects: "Projects",
        experience: "Experience",
        contact: "Contact"
      },
      hero: {
        greeting: "Hello, I'm",
        name: "Mina Talaat",
        roles: [
          "Full-Stack Software Developer",
          "Web & Mobile App Engineer",
          "Interactive UI & 3D WebGL Builder"
        ],
        summary:
          "I design and engineer calm, fast, and well-structured digital products — combining clean software architecture with tactile, purposeful interactions across web, mobile, and desktop.",
        ctaPrimary: "Explore Work",
        ctaSecondary: "Get in Touch",
        cardTitle: "Developer Profile",
        cardStatus: "Current Focus",
        cardFocus: "High-craft interfaces & cross-platform apps",
        stats: [
          { value: "3+", label: "Years Experience" },
          { value: "18+", label: "Shipped Builds" },
          { value: "99%", label: "Detail Obsession" }
        ]
      },
      about: {
        eyebrow: "01 / About",
        title: "Turning complex ideas into calm, dependable software",
        lead:
          "I believe great software doesn't shout for attention — it feels effortless through clean structure, responsive speed, and quiet attention to detail.",
        paragraphs: [
          "I build modern web applications, cross-platform Flutter experiences, and interactive desktop tools, alongside a deep interest in lightweight 3D WebGL scenes and synthesized browser audio.",
          "Across every project, I prioritize maintainable code, accessible typography, and seamless bilingual Arabic (RTL) and English (LTR) experiences."
        ],
        highlights: [
          {
            title: "Clean Architecture",
            desc: "Modular, readable code built to evolve smoothly over time."
          },
          {
            title: "Tactile Calm Motion",
            desc: "Subtle transitions and crisp feedback on every hover and click."
          },
          {
            title: "Cross-Platform",
            desc: "Cohesive delivery across modern browsers, Android, and desktop."
          }
        ]
      },
      skills: {
        eyebrow: "02 / Capabilities",
        title: "Tools & technologies I work with",
        subtitle: "Select any technology pill to inspect how I apply it in real builds.",
        groups: [
          {
            id: "web",
            title: "Web & Frontend Engineering",
            items: [
              { name: "HTML5 / CSS3", level: "Advanced", note: "Responsive layouts, CSS Grid/Flex, and native RTL/LTR support" },
              { name: "JavaScript (ES6+)", level: "Advanced", note: "Clean interactive state, observers, and zero-bloat DOM craft" },
              { name: "TypeScript", level: "Advanced", note: "Type-safe architecture for scalable web applications" },
              { name: "React / Next.js", level: "Advanced", note: "Fast component-driven interfaces and SSR architectures" },
              { name: "PWA & Service Workers", level: "Advanced", note: "Offline-first caching and installable web experiences" }
            ]
          },
          {
            id: "mobile",
            title: "Mobile & Desktop",
            items: [
              { name: "Flutter & Dart", level: "Advanced", note: "Smooth cross-platform mobile and desktop applications" },
              { name: "Python", level: "Advanced", note: "REST API servers, automation scripts, and desktop launchers" },
              { name: "C# / .NET", level: "Intermediate", note: "Native Windows launchers and custom desktop installers" },
              { name: "Android Packaging", level: "Intermediate", note: "Mobile-ready builds with touch & haptic-friendly controls" }
            ]
          },
          {
            id: "interactive",
            title: "Graphics & Motion",
            items: [
              { name: "Three.js & WebGL", level: "Advanced", note: "Real-time 3D scenes, dynamic lighting, and camera rigs" },
              { name: "HTML5 Canvas", level: "Advanced", note: "Particle systems and fluid 60fps rendering loops" },
              { name: "Web Audio API", level: "Advanced", note: "Procedural sound synthesis without heavy audio assets" },
              { name: "UI Motion Design", level: "Advanced", note: "GPU-friendly easing curves that respect reduced motion" }
            ]
          }
        ]
      },
      projects: {
        eyebrow: "03 / Selected Work",
        title: "Projects crafted with care",
        subtitle: "Click any card to explore its architecture, features, and tech stack.",
        filters: [
          { id: "all", label: "All" },
          { id: "web", label: "Web & PWA" },
          { id: "mobile", label: "Mobile & Desktop" },
          { id: "games", label: "3D & Games" }
        ],
        viewDetails: "Project Details",
        modalFeatures: "Key Highlights",
        modalStack: "Tech Stack",
        modalPlatform: "Target Platforms",
        modalOpenLink: "View Project",
        modalClose: "Close"
      },
      experience: {
        eyebrow: "04 / Journey",
        title: "Hands-on engineering progression",
        items: [
          {
            period: "2025 — Present",
            role: "Independent Software Developer (Full-Stack & Mobile)",
            place: "Freelance & Product Builds",
            summary:
              "Architecting responsive web apps, Flutter tools, and interactive desktop experiences using Python, modern JavaScript, and WebGL."
          },
          {
            period: "2024 — 2025",
            role: "Interactive Web & PWA Builder",
            place: "Browser & Offline-First Apps",
            summary:
              "Engineered installable PWAs with Service Workers, Canvas particle engines, Three.js 3D scenes, and procedural Web Audio synthesizers."
          },
          {
            period: "2023 — 2024",
            role: "Desktop Utilities & Foundations",
            place: "Local Systems & Tooling",
            summary:
              "Built Python local servers, JSON persistence layers, and C# Windows installers with clean user-facing launchers."
          }
        ]
      },
      contact: {
        eyebrow: "05 / Contact",
        title: "Let's build something calm and remarkable",
        subtitle:
          "Whether you have a new product idea, need a developer on your team, or want to collaborate — feel free to reach out.",
        copyEmail: "Copy Email",
        copied: "Email copied to clipboard!",
        form: {
          nameLabel: "Name",
          namePlaceholder: "Your name",
          emailLabel: "Email",
          emailPlaceholder: "name@example.com",
          messageLabel: "Message",
          messagePlaceholder: "Tell me briefly about your project or inquiry...",
          submit: "Send Message",
          sending: "Sending...",
          sentTitle: "Message received!",
          sentDesc: "Thank you for reaching out. I'll get back to you shortly.",
          sendAnother: "Send another message"
        }
      },
      footer: {
        rights: "Designed & built with quiet precision.",
        backToTop: "Back to top"
      }
    }
  },

  projects: [
    {
      id: "car-race-3d",
      categories: ["games", "web", "mobile"],
      accent: "#2dd4bf",
      themeType: "3d",
      year: "2026",
      platform: "WebGL • Python • Android",
      repoUrl: "",
      stack: ["Python", "Three.js", "WebGL", "Web Audio API", "Android", "PWA"],
      ar: {
        categoryLabel: "ثلاثي الأبعاد • ويب • أندرويد",
        title: "Car Race 3D — محرك سباقات ثلاثي الأبعاد",
        shortDesc:
          "لعبة سباق ثلاثية الأبعاد متكاملة تعمل على المتصفح، الكمبيوتر، والهاتف مع ذكاء اصطناعي للمنافسين وورشة تعديل تفاعلية.",
        longDesc:
          "مشروع هندسي يجمع بين خادم Python خلفي ومحرك رسوميات Three.js في الواجهة الأمامية. يدعم اللعب المزدوج بلوحة المفاتيح على الكمبيوتر أو بدائرة تحكم لمسية مخصصة للهاتف عبر الشبكة المحلية، مع محرك أصوات تخليقي بالكامل.",
        features: [
          "صالة عرض 3D بزاوية 360 درجة لتخصيص 5 سيارات وترقية أدائها",
          "ذكاء اصطناعي للمنافسين مع تجاوز الحارات وتأثير تيار الهواء (Drafting)",
          "محرك صوتي برمجي عبر Web Audio API لأصوات المحرك والنيترو والإطارات",
          "دعم أوضاع لعب متعددة مع وضع عشوائي وتخزين التقدم محلياً في JSON"
        ]
      },
      en: {
        categoryLabel: "3D • Web • Android",
        title: "Car Race 3D — Cross-Platform Racing Engine",
        shortDesc:
          "A full 3D racing experience running across PC, web browsers, and mobile with AI opponents, nitro physics, and an interactive 3D garage.",
        longDesc:
          "An end-to-end build pairing a Python REST server with a Three.js & WebGL frontend. Features dual input modes (keyboard on desktop, virtual drag circle on mobile over local Wi-Fi) and a procedural Web Audio synthesizer.",
        features: [
          "360° 3D turntable garage to customize and upgrade 5 distinct vehicles",
          "AI racing opponents with lane switching and slipstream drafting physics",
          "Zero-asset procedural sound synthesizer built with the Web Audio API",
          "Multiple race modes, dynamic weather presets, and local JSON persistence"
        ]
      }
    },
    {
      id: "snake-neo-pwa",
      categories: ["web", "mobile", "games"],
      accent: "#38bdf8",
      themeType: "pwa",
      year: "2026",
      platform: "PWA • Web Canvas • Windows",
      repoUrl: "",
      stack: ["HTML5 Canvas", "JavaScript", "PWA", "Service Worker", "C#"],
      ar: {
        categoryLabel: "تطبيق ويب PWA • سطح مكتب",
        title: "Modern Snake Neo — تجربة أركيد وتثبيت أصلي",
        shortDesc:
          "تطبيق ويب تقدمي (PWA) مع نظام جسيمات ناعم ومؤثرات صوتية مدمجة ومثبت أصلي لنظام ويندوز بلغة C#.",
        longDesc:
          "إعادة تصور هادئة وعصرية للعبة الكلاسيكية باستخدام HTML5 Canvas بسرعة 60 إطاراً في الثانية، مع دعم التثبيت المباشر على المتصفح والعمل بدون إنترنت عبر Service Worker بالإضافة إلى حزمة تشغيل مستقلة لسطح المكتب.",
        features: [
          "محرك جسيمات (Particles) وتأثيرات بصرية ناعمة على Canvas",
          "تطبيق PWA كامل مع manifest و Service Worker للعمل دون اتصال",
          "مشغّل ومثبّت مخصص لسطح مكتب ويندوز مكتوب بلغة C#",
          "نظام صوتي تفاعلي خفيف وسريع الاستجابة"
        ]
      },
      en: {
        categoryLabel: "PWA • Desktop Utility",
        title: "Modern Snake Neo — Offline PWA & Desktop App",
        shortDesc:
          "An installable Progressive Web App featuring a 60fps Canvas particle engine, synthesized audio, and a native C# Windows installer.",
        longDesc:
          "A modern re-engineering of the classic arcade experience with smooth HTML5 Canvas rendering, offline-first Service Worker caching, and custom C# desktop launcher and setup executables.",
        features: [
          "Fluid 60fps HTML5 Canvas rendering with custom particle effects",
          "Full offline-ready Progressive Web App (PWA) with install prompt",
          "Custom C# desktop launcher and Windows installer workflow",
          "Lightweight synthesized audio feedback with instant mute toggle"
        ]
      }
    },
    {
      id: "flutter-mobile-suite",
      categories: ["mobile"],
      accent: "#818cf8",
      themeType: "mobile",
      year: "2026",
      platform: "Android • iOS • Cross-Platform",
      repoUrl: "",
      stack: ["Flutter", "Dart", "Material Design", "State Management"],
      ar: {
        categoryLabel: "تطبيق موبايل • Flutter",
        title: "Cross-Platform Mobile App — تطبيق موبايل بـ Flutter",
        shortDesc:
          "تطبيق هاتف متعدد المنصات مبني بإطار Flutter لتقديم أداء قريب من الأصلي وحركات انتقال سلسة.",
        longDesc:
          "مشروع يركز على بناء تجربة هاتف موحدة تعمل بسلاسة على Android و iOS من قاعدة شيفرة واحدة باستخدام Dart و Flutter، مع تصميم متوازن وتنظيم واضح للمكونات.",
        features: [
          "واجهة مستخدم متجاوبة تتكيف مع مختلف مقاسات الشاشات",
          "حركات انتقال ناعمة واستجابة فورية للمس والسحب",
          "فصل واضح لمنطق التطبيق عن طبقة العرض (Clean UI Layer)",
          "جاهز للتوسع وربطه بخدمات API خارجية"
        ]
      },
      en: {
        categoryLabel: "Mobile App • Flutter",
        title: "Cross-Platform Mobile App — Flutter Experience",
        shortDesc:
          "A smooth cross-platform mobile application built with Flutter and Dart focusing on native-like transitions and clean layout.",
        longDesc:
          "Focused on delivering a unified mobile experience across Android and iOS from a single Dart codebase, featuring adaptive layouts, gesture responsiveness, and modular widget architecture.",
        features: [
          "Adaptive layouts tailored for multiple smartphone screen densities",
          "Fluid page transitions and tactile touch interaction feedback",
          "Clean separation between business logic and presentation widgets",
          "Structured architecture ready for REST or GraphQL API integration"
        ]
      }
    },
    {
      id: "calm-workspace-dashboard",
      categories: ["web"],
      accent: "#a78bfa",
      themeType: "web",
      year: "2025",
      platform: "Web SaaS • Responsive UI",
      repoUrl: "",
      stack: ["React", "TypeScript", "Tailwind CSS", "REST API"],
      ar: {
        categoryLabel: "تطبيق ويب • لوحة تحكم",
        title: "Pulse Board — لوحة تحكم وإدارة مشاريع هادئة",
        shortDesc:
          "واجهة ويب لإدارة المهام والبيانات التحليلية بتصميم بسيط يدعم الوضع الداكن والفاتح واللغتين العربية والإنجليزية.",
        longDesc:
          "نموذج تطبيقي متكامل للوحات التحكم الحديثة، يركز على الوضوح البصري وتقليل التشتت عبر بطاقات منظمة، فلاتر فورية، واختصارات لوحة المفاتيح لإنجاز العمل بسرعة.",
        features: [
          "تبديل فوري بين الوضعين الداكن والفاتح وتغيير اتجاه RTL/LTR",
          "تصفية وبحث لحظي داخل الجداول والبطاقات بدون إعادة تحميل",
          "مؤشرات أداء واضحة وتصميم منظم يحافظ على راحة العين",
          "تجربة متجاوبة بالكامل على الحاسوب والتابلت والهاتف"
        ]
      },
      en: {
        categoryLabel: "Web App • Dashboard UI",
        title: "Pulse Board — Calm SaaS Workspace Dashboard",
        shortDesc:
          "A distraction-free analytics and task workspace featuring instant filtering, dark/light themes, and full bilingual RTL/LTR support.",
        longDesc:
          "A clean SaaS interface blueprint designed around visual calm and clarity—combining crisp typography, organized card hierarchies, instant client-side filtering, and responsive navigation.",
        features: [
          "Instant Dark/Light theme switching with full RTL and LTR parity",
          "Zero-reload search and category filtering across workspace items",
          "Structured data hierarchy designed to minimize visual fatigue",
          "Fully responsive layout across desktop, tablet, and mobile"
        ]
      }
    }
  ]
};
