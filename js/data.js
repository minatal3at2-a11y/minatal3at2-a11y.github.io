/**
 * Portfolio Configuration & Bilingual Content (AR / EN)
 * -----------------------------------------------------
 * Edit this file to customize your name, bio, skills, projects, and contact info.
 */

window.PORTFOLIO_DATA = {
  profile: {
    brandMark: "MT.",
    email: "minatal3at2@gmail.com",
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
      { name: "LinkedIn", url: "https://www.linkedin.com/in/mina-tal3at-0808483b7", icon: "linkedin" }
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
          "طالب نظم معلومات إدارية",
          "بابني تطبيقات ويب وألعاب بالمتصفح",
          "بتعلم بايثون وقواعد البيانات"
        ],
        summary:
          "بابني تطبيقات ويب وألعاب بالمتصفح، وبستخدم أدوات الذكاء الاصطناعي عشان أحوّل الأفكار لشغل حقيقي. بدرس نظم معلومات إدارية، وبكمّل طريقي في بايثون وقواعد البيانات.",
        ctaPrimary: "استعرض أعمالي",
        ctaSecondary: "تواصل معي",
        cardTitle: "ملف المطور",
        cardStatus: "تركيز حالي",
        cardFocus: "تطبيقات ويب وألعاب بالمتصفح",
        stats: [
          { value: "2", label: "مشروع منشور" },
          { value: "MIS", label: "التخصص" },
          { value: "2027", label: "التخرج" }
        ]
      },
      about: {
        eyebrow: "01 / نبذة عني",
        title: "أحوّل الأفكار المعقدة إلى برمجيات بسيطة وواضحة",
        lead:
          "أؤمن بأن البرمجيات الممتازة لا تحتاج إلى ضجيج بصري؛ بل إلى بنية نظيفة، أداء سريع، وتفاعلات طبيعية تخدم المستخدم بذكاء.",
        paragraphs: [
          "بطوّر تطبيقات ويب وألعاب بالمتصفح، وبتعلم بايثون وقواعد البيانات ضمن خطة واضحة لحد التخرج.",
          "بستخدم أدوات الذكاء الاصطناعي في الشغل، وبحاول أفهم اللي بيحصل جوه الكود مش بس أطلب وأستلم. كل مشروع بيكبر معايا: أول نسخة بتبقى بسيطة، وبعدها بضيف حاجة جديدة كل مرة."
        ],
        highlights: [
          { title: "تعلّم مستمر", desc: "ببدأ من الأساسيات وبكبّر المشروع خطوة خطوة." },
          { title: "واجهة مرتبة", desc: "بحب الشكل يبقى نضيف وسريع وواضح على الموبايل." },
          { title: "شغل تقدر تجربه", desc: "مشاريع منشورة تقدر تفتحها وتجربها بنفسك." }
        ]
      },
      skills: {
        eyebrow: "02 / القدرات التقنية",
        title: "الأدوات والتقنيات التي أعتمد عليها",
        subtitle: "اختر أي تقنية لاستكشاف تفاصيل استخدامها في مشاريعي.",
        groups: [
          {
            id: "web",
            title: "تطوير الويب",
            items: [
              { name: "HTML5 / CSS3", level: "متوسط", note: "بناء صفحات متجاوبة ودعم العربية والإنجليزية" },
              { name: "JavaScript (ES6+)", level: "مبتدئ", note: "تفاعلات أساسية وتعديل على أكواد المشاريع" },
              { name: "Git & GitHub", level: "مبتدئ", note: "رفع المشاريع ونشر الموقع على GitHub Pages" }
            ]
          },
          {
            id: "prog",
            title: "البرمجة وقواعد البيانات",
            items: [
              { name: "Python", level: "مبتدئ", note: "المتغيرات، الشروط، الحلقات، القوائم" },
              { name: "SQL", level: "بتعلمها", note: "الخطوة الجاية بعد بايثون" },
              { name: "Microsoft Excel", level: "مبتدئ", note: "جداول ودوال أساسية" }
            ]
          },
          {
            id: "ai",
            title: "أدوات الذكاء الاصطناعي",
            items: [
              { name: "Google AI Studio", level: "متوسط", note: "بناء وتعديل لعبة سباق ثلاثية الأبعاد بالمتصفح" },
              { name: "Google Antigravity", level: "مبتدئ", note: "بناء الموقع ده من الصفر" },
              { name: "Prompt Engineering", level: "متوسط", note: "وصف المطلوب بدقة ومراجعة الناتج خطوة بخطوة" }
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
          { id: "mobile", label: "موبايل" },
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
            period: "2023 — الآن",
            role: "طالب نظم معلومات إدارية",
            place: "معهد الألسن العالي — القاهرة",
            summary:
              "بدرس نظم المعلومات الإدارية، وبدأت أطبّق اللي بتعلمه على مشاريع حقيقية بدل ما أفضل نظري بس."
          },
          {
            period: "2026",
            role: "أول مشروع منشور — City Rush",
            place: "مشروع شخصي",
            summary:
              "لعبة سباق ثلاثية الأبعاد بتشتغل من المتصفح على الموبايل والكمبيوتر، بنيتها وطوّرتها بأدوات الذكاء الاصطناعي وبتضيف عليها كل فترة."
          },
          {
            period: "2026 — الآن",
            role: "بتعلم بايثون وقواعد البيانات",
            place: "تعلم ذاتي",
            summary:
              "بدأت بأساسيات بايثون (المتغيرات، الشروط، الحلقات، القوائم)، والخطوة الجاية SQL، مع خطة واضحة لحد التخرج."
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
          sentTitle: "خطوة واحدة كمان",
          sentDesc: "فتحنا لك الرسالة جاهزة في برنامج البريد عندك، دوس إرسال وخلاص.",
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
          "MIS Student",
          "Web Apps & Browser Games",
          "Learning Python & Databases"
        ],
        summary:
          "I build web apps and browser games, using AI-assisted development to turn ideas into working products. I'm studying Management Information Systems and growing my skills in Python and databases.",
        ctaPrimary: "Explore Work",
        ctaSecondary: "Get in Touch",
        cardTitle: "Developer Profile",
        cardStatus: "Current Focus",
        cardFocus: "Web apps & browser games",
        stats: [
          { value: "2", label: "Live Projects" },
          { value: "MIS", label: "Major" },
          { value: "2027", label: "Graduating" }
        ]
      },
      about: {
        eyebrow: "01 / About",
        title: "Turning complex ideas into calm, dependable software",
        lead:
          "I believe great software doesn't shout for attention — it feels effortless through clean structure, responsive speed, and quiet attention to detail.",
        paragraphs: [
          "I build web apps and browser games, and I'm working through a clear plan in Python and databases up to graduation.",
          "I use AI tools to build, but I try to understand what happens inside the code rather than just asking and shipping. Every project grows with me: the first version is simple, then I add one new thing each round."
        ],
        highlights: [
          { title: "Always learning", desc: "Start from the basics and grow the project one step at a time." },
          { title: "Tidy interfaces", desc: "Clean, fast, and readable on mobile." },
          { title: "Work you can try", desc: "Live projects you can open and use yourself." }
        ]
      },
      skills: {
        eyebrow: "02 / Capabilities",
        title: "Tools & technologies I work with",
        subtitle: "Select any technology pill to inspect how I apply it in real builds.",
        groups: [
          {
            id: "web",
            title: "Web Development",
            items: [
              { name: "HTML5 / CSS3", level: "Intermediate", note: "Responsive layouts with Arabic and English support" },
              { name: "JavaScript (ES6+)", level: "Beginner", note: "Core interactions and hands-on project edits" },
              { name: "Git & GitHub", level: "Beginner", note: "Versioning projects and publishing this site" }
            ]
          },
          {
            id: "prog",
            title: "Programming & Data",
            items: [
              { name: "Python", level: "Beginner", note: "Variables, conditions, loops, and lists" },
              { name: "SQL", level: "Learning", note: "Next step after Python" },
              { name: "Microsoft Excel", level: "Beginner", note: "Tables and core functions" }
            ]
          },
          {
            id: "ai",
            title: "AI Tooling",
            items: [
              { name: "Google AI Studio", level: "Intermediate", note: "Building and iterating a 3D browser racing game" },
              { name: "Google Antigravity", level: "Beginner", note: "Built this portfolio with it" },
              { name: "Prompt Engineering", level: "Intermediate", note: "Describing the goal clearly and reviewing the output step by step" }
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
          { id: "mobile", label: "Mobile" },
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
            period: "2023 — Now",
            role: "Management Information Systems Student",
            place: "Al-Alsun Higher Institute — Cairo",
            summary:
              "Studying MIS, and putting what I learn into real projects instead of keeping it theoretical."
          },
          {
            period: "2026",
            role: "First published project — City Rush",
            place: "Personal project",
            summary:
              "A 3D browser racing game that runs on mobile and desktop, built and iterated with AI tools and still growing."
          },
          {
            period: "2026 — Now",
            role: "Learning Python & Databases",
            place: "Self-taught",
            summary:
              "Started with Python fundamentals (variables, conditions, loops, lists), with SQL next, on a clear plan up to graduation."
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
          sentTitle: "One more step",
          sentDesc: "Your mail app should open with the message ready. Just hit send.",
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
      id: "city-rush",
      categories: ["games", "web", "mobile"],
      coverImage: "images/cityrush-cover.jpg",
      accent: "#2dd4bf",
      themeType: "3d",
      year: "2026",
      platform: "Web • Mobile Browser",
      repoUrl: "https://city-rush-street-mina-tal3at-3d.ai.studio/",
      stack: ["HTML", "CSS", "TypeScript", "Google AI Studio"],
      ar: {
        categoryLabel: "لعبة ويب ثلاثية الأبعاد",
        title: "City Rush — لعبة سباق ثلاثية الأبعاد",
        shortDesc:
          "لعبة سباق بتفتح من المتصفح على الموبايل والكمبيوتر، فيها خرائط وأوضاع لعب متعددة وعربية BMW M4.",
        longDesc:
          "بنيتها وطوّرتها بأدوات الذكاء الاصطناعي، وكل تحديث بيضيف خرائط وأوضاع جديدة. اللعبة شغالة من اللينك مباشرة من غير تحميل.",
        features: [
          "خرائط وأوضاع سباق متعددة",
          "عربية BMW M4 بتصميم ثلاثي الأبعاد",
          "شغالة على الموبايل من المتصفح",
          "تحديثات مستمرة على نفس اللينك"
        ]
      },
      en: {
        categoryLabel: "3D Browser Game",
        title: "City Rush — 3D Racing Game",
        shortDesc:
          "A browser racing game that runs on mobile and desktop, with multiple maps and race modes built around a BMW M4.",
        longDesc:
          "Built and iterated with AI tools, adding new maps and modes with each update. It plays straight from the link with nothing to install.",
        features: [
          "Multiple maps and race modes",
          "3D BMW M4",
          "Playable on mobile browsers",
          "Ongoing updates on the same link"
        ]
      }
    },
    {
      id: "snake-neo",
      categories: ["games", "web"],
      coverImage: "images/snake-cover.jpg",
      accent: "#38bdf8",
      themeType: "pwa",
      year: "2026",
      platform: "Web",
      repoUrl: "",
      stack: ["HTML5 Canvas", "JavaScript"],
      ar: {
        categoryLabel: "لعبة ويب",
        title: "Snake Neo — لعبة الثعبان",
        shortDesc:
          "نسخة حديثة من لعبة الثعبان الكلاسيكية بالمتصفح، بتحكم بسيط وسرعة بتزيد مع كل أكل.",
        longDesc:
          "لعبة صغيرة بنيتها عشان أتدرب على منطق الحركة والاصطدام بالكود، وبتكبر معايا كل مرة أضيف فيها حاجة جديدة.",
        features: [
          "تحكم بالكيبورد واللمس",
          "سرعة بتزيد مع النقاط",
          "نهاية اللعبة عند الاصطدام",
          "شغالة على الموبايل والكمبيوتر"
        ]
      },
      en: {
        categoryLabel: "Browser Game",
        title: "Snake Neo",
        shortDesc:
          "A modern take on classic Snake in the browser, with simple controls and speed that rises as you eat.",
        longDesc:
          "A small game I built to practise movement and collision logic, growing with each feature I add.",
        features: [
          "Keyboard and touch controls",
          "Speed increases with score",
          "Game over on collision",
          "Runs on mobile and desktop"
        ]
      }
    }
  ]
};
