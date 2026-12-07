/* =============================================================================
   PORTFOLIO DATA — the only file you need to edit to change the site's content.
   Every visible text is written in two languages: { en: "...", ar: "..." }.
   (A plain string is shown as-is in both languages, e.g. technology names.)

   QUICK GUIDE
   - config.githubUsername : your real GitHub username (the set-username script
                             fills this in for you). While it still holds the
                             placeholder, the site hides the GitHub link.
   - config.email          : add the address and an email card appears.
   - config.cvFile         : put the PDF in assets/ and set e.g. "assets/Sarah-Khaled-CV.pdf"
                             and a "Download CV" button appears.
   - Certifications        : add `date` and `url` to a certificate ONLY once verified.
   - Project screenshots   : add image files to assets/previews/ and set
                             `image: "assets/previews/<file>"` on the project.
   - Project code link     : set `repo: "https://github.com/<user>/<repo>"` ONLY when
                             the repository really exists.

   HOW TO ADD A NEW PROJECT: copy one object from the `projects` array, give it a
   new unique `id` (letters, digits and dashes), and fill in the fields. Optional
   fields (details, facts, contribution, results, highlights, tech, links, repo,
   image) can be removed when you have nothing to show for them.
   ============================================================================= */

window.PORTFOLIO_DATA = {

  /* ---------------------------------------------------------------- CONFIG */
  config: {
    githubUsername: "sarah-ai-dev",
    linkedin: "https://linkedin.com/in/sarah-khaled-2004ok",
    previousPortfolio: "https://sarahfolio-9xncmtvy.manus.space/",
    email: "",     // e.g. "name@example.com" — left empty until provided
    cvFile: "assets/Sarah-Khaled-CV.pdf"   // the Download CV button appears while this is set
  },

  /* --------------------------------------------------------------- PROFILE */
  profile: {
    name: { en: "Sarah Khaled", ar: "سارة خالد" },
    fullName: {
      en: "Sarah Khaled Dhafer Al-Shahrani",
      ar: "سارة خالد ظافر الشهراني"
    },
    headline: {
      en: "AI Graduate · Aspiring AI Engineer · Machine Learning Enthusiast",
      ar: "خريجة ذكاء اصطناعي · مهندسة ذكاء اصطناعي طموحة · شغوفة بتعلّم الآلة"
    },
    tagline: {
      en: "I build practical intelligent solutions with machine learning and computer vision.",
      ar: "أبني حلولاً ذكية عملية باستخدام تعلّم الآلة والرؤية الحاسوبية."
    },
    location: {
      en: "Bisha, Asir, Saudi Arabia",
      ar: "بيشة، عسير، المملكة العربية السعودية"
    },
    bio: {
      en: [
        "I am an Artificial Intelligence graduate from the University of Bisha, College of Computing and Information Technology. I graduated with First Class Honors and a GPA of 4.90/5.00.",
        "I am passionate about Artificial Intelligence, Machine Learning, Deep Learning and Computer Vision. I enjoy developing practical intelligent solutions, exploring new technologies, and combining analytical thinking with creativity to solve real-world problems."
      ],
      ar: [
        "أنا خريجة ذكاء اصطناعي من جامعة بيشة – كلية الحوسبة وتقنية المعلومات، تخرجت بمرتبة الشرف الأولى ومعدل تراكمي 4.90 من 5.00.",
        "أهتم بالذكاء الاصطناعي وتعلّم الآلة والتعلّم العميق والرؤية الحاسوبية، وأستمتع ببناء حلول ذكية عملية واستكشاف التقنيات الحديثة، وأجمع بين التفكير التحليلي والإبداع لحل مشكلات واقعية."
      ]
    },
    interests: {
      en: ["AI Research", "Intelligent Applications", "Digital Transformation", "Machine Learning Development", "Computer Vision", "Deep Learning"],
      ar: ["أبحاث الذكاء الاصطناعي", "التطبيقات الذكية", "التحول الرقمي", "تطوير نماذج تعلّم الآلة", "الرؤية الحاسوبية", "التعلّم العميق"]
    },
    languages: [
      { name: { en: "Arabic", ar: "العربية" }, level: { en: "Native", ar: "اللغة الأم" } },
      { name: { en: "English", ar: "الإنجليزية" }, level: { en: "Advanced / Proficient", ar: "متقدمة / متمكنة" } }
    ],
    stats: [
      { value: "4.90/5.00", label: { en: "GPA", ar: "المعدل التراكمي" } },
      { value: { en: "First Class", ar: "الأولى" }, label: { en: "Honors", ar: "مرتبة الشرف" } },
      { value: "2026", label: { en: "Graduation year", ar: "سنة التخرج" } }
    ]
  },

  /* ------------------------------------------------------------- EDUCATION */
  education: {
    degree: { en: "Bachelor's Degree in Artificial Intelligence", ar: "بكالوريوس في الذكاء الاصطناعي" },
    university: {
      en: "University of Bisha — College of Computing and Information Technology",
      ar: "جامعة بيشة – كلية الحوسبة وتقنية المعلومات"
    },
    graduation: { en: "June 2026", ar: "يونيو 2026" },
    gpa: "4.90 / 5.00",
    honors: { en: "First Class Honors", ar: "مرتبة الشرف الأولى" },
    achievements: {
      en: [
        "Graduated with First Class Honors and a GPA of 4.90/5.00",
        "A+ in the graduation project defense (KidsMoodDetection)"
      ],
      ar: [
        "التخرج بمرتبة الشرف الأولى ومعدل تراكمي 4.90 من 5.00",
        "تقدير A+ في مناقشة مشروع التخرج (KidsMoodDetection)"
      ]
    }
  },

  /* -------------------------------------------------------------- TRAINING */
  training: {
    title: { en: "AI and Digital Transformation Trainee", ar: "متدرّبة في الذكاء الاصطناعي والتحول الرقمي" },
    organization: {
      en: "Fourteenth Primary School, Bisha, Saudi Arabia",
      ar: "المدرسة الابتدائية الرابعة عشرة، بيشة، المملكة العربية السعودية"
    },
    field: { en: "Artificial Intelligence and Digital Transformation", ar: "الذكاء الاصطناعي والتحول الرقمي" },
    note: { en: "Practical training (not paid employment)", ar: "تدريب عملي (وليس وظيفة مدفوعة)" },
    activities: {
      en: [
        "Exploring AI applications in education",
        "Supporting digital transformation initiatives",
        "Working with educational digital platforms",
        "Supporting digital content development",
        "Using Microsoft Forms and educational tools",
        "Exploring Python and AI educational applications",
        "Preparing digital documentation and reports"
      ],
      ar: [
        "استكشاف تطبيقات الذكاء الاصطناعي في التعليم",
        "دعم مبادرات التحول الرقمي",
        "العمل مع المنصات الرقمية التعليمية",
        "دعم تطوير المحتوى الرقمي",
        "استخدام Microsoft Forms والأدوات التعليمية",
        "استكشاف Python وتطبيقات الذكاء الاصطناعي التعليمية",
        "إعداد التوثيق والتقارير الرقمية"
      ]
    }
  },

  /* ---------------------------------------------------------------- SKILLS */
  skills: [
    {
      title: { en: "Programming & Systems", ar: "البرمجة والأنظمة" },
      items: [
        "Python", "Java", "C++", "SQL",
        { name: "R", level: { en: "Basic", ar: "أساسي" } },
        "Linux"
      ]
    },
    {
      title: { en: "AI & Machine Learning", ar: "الذكاء الاصطناعي وتعلّم الآلة" },
      items: [
        { en: "Artificial Intelligence", ar: "الذكاء الاصطناعي" },
        { en: "Machine Learning", ar: "تعلّم الآلة" },
        { en: "Deep Learning", ar: "التعلّم العميق" },
        { en: "Artificial Neural Networks (ANN)", ar: "الشبكات العصبية الاصطناعية (ANN)" },
        { en: "Computer Vision", ar: "الرؤية الحاسوبية" },
        { en: "Image Classification", ar: "تصنيف الصور" },
        { en: "Object Detection", ar: "اكتشاف الأجسام" },
        { en: "Generative AI Fundamentals", ar: "أساسيات الذكاء الاصطناعي التوليدي" }
      ]
    },
    {
      title: { en: "Models, Frameworks & Tools", ar: "النماذج والأطر والأدوات" },
      items: ["YOLOv8", "ResNet50", "MobileNet", "Google Colab", "Microsoft Office", "Canva"]
    },
    {
      title: { en: "Professional Skills", ar: "المهارات المهنية" },
      items: [
        { en: "Analytical Thinking", ar: "التفكير التحليلي" },
        { en: "Problem Solving", ar: "حل المشكلات" },
        { en: "Research", ar: "البحث" },
        { en: "Data Analysis", ar: "تحليل البيانات" },
        { en: "Project Evaluation", ar: "تقييم المشاريع" },
        { en: "Technical Documentation", ar: "التوثيق التقني" },
        { en: "Creative Thinking", ar: "التفكير الإبداعي" },
        { en: "Team Collaboration", ar: "العمل الجماعي" }
      ]
    }
  ],

  /* -------------------------------------------------------------- PROJECTS
     kind  : "technical" (AI / software) or "creative" (educational products)
     group : "ai" | "software" | "creative"  — used by the filter buttons
     ------------------------------------------------------------------------ */
  projects: [
    {
      id: "kidsmooddetection",
      kind: "technical",
      group: "ai",
      category: { en: "Deep Learning / Computer Vision", ar: "التعلّم العميق / الرؤية الحاسوبية" },
      type: { en: "Graduation Project", ar: "مشروع تخرج" },
      title: "KidsMoodDetection",
      summary: {
        en: "An AI-based system that analyzes children's drawings and classifies their emotional expressions.",
        ar: "نظام قائم على الذكاء الاصطناعي يحلّل رسومات الأطفال ويصنّف تعبيراتها العاطفية."
      },
      details: {
        en: [
          "The project explores how computer vision and deep learning can identify emotional patterns in children's drawings.",
          "The team explored multiple deep learning architectures and used an ensemble approach. The final classification focused on two classes: Happy and Sad."
        ],
        ar: [
          "يستكشف المشروع كيف يمكن توظيف الرؤية الحاسوبية والتعلّم العميق في التعرّف على الأنماط العاطفية في رسومات الأطفال.",
          "جرّب الفريق عدة معماريات للتعلّم العميق واعتمد أسلوب الدمج (Ensemble)، وركّز التصنيف النهائي على فئتين: سعيد (Happy) وحزين (Sad)."
        ]
      },
      tech: ["Python", "Google Colab", "ResNet50", "MobileNet", "YOLOv8", { en: "Deep Learning", ar: "التعلّم العميق" }],
      results: [
        {
          label: { en: "Final model — Happy / Sad", ar: "النموذج النهائي — سعيد / حزين" },
          value: "≈ 90%",
          note: { en: "Final reported accuracy · two classes · ensemble approach", ar: "الدقة النهائية المُعلنة · فئتان · أسلوب الدمج" }
        },
        {
          label: { en: "Earlier experiment — four classes", ar: "تجربة سابقة — أربع فئات" },
          value: "≈ 60%",
          note: { en: "Earlier four-class experiment", ar: "تجربة سابقة بأربع فئات" }
        }
      ],
      facts: [
        { label: { en: "Dataset", ar: "مجموعة البيانات" }, value: { en: "Turkish children's drawings dataset", ar: "مجموعة بيانات لرسومات أطفال أتراك" } },
        { label: { en: "Team", ar: "الفريق" }, value: { en: "10 female students", ar: "10 طالبات" } },
        { label: { en: "Achievement", ar: "الإنجاز" }, value: { en: "A+ graduation project defense", ar: "تقدير A+ في مناقشة مشروع التخرج" } }
      ],
      contribution: {
        en: ["Model evaluation", "Results analysis", "Reviewing and exporting experimental results", "Participation in the graduation project"],
        ar: ["تقييم النماذج", "تحليل النتائج", "مراجعة النتائج التجريبية وتصديرها", "المشاركة في مشروع التخرج"]
      },
      links: [],
      repo: null,
      image: null
    },
    {
      id: "allergen-safe-recommendation",
      kind: "technical",
      group: "ai",
      category: { en: "Artificial Intelligence / Machine Learning", ar: "الذكاء الاصطناعي / تعلّم الآلة" },
      title: { en: "Allergen-Safe Recommendation System", ar: "نظام التوصية الآمن من مسببات الحساسية" },
      summary: {
        en: "An intelligent recommendation system that helps users identify food choices while considering allergen-related restrictions.",
        ar: "نظام توصية ذكي يساعد المستخدمين على اختيار أطعمة مناسبة مع مراعاة القيود المرتبطة بمسببات الحساسية."
      },
      details: {
        en: ["The objective is to explore personalized and safer food recommendation using AI."],
        ar: ["الهدف هو استكشاف كيف يمكن للذكاء الاصطناعي تقديم توصيات غذائية مخصّصة وأكثر أماناً."]
      },
      tech: ["Python", { en: "Artificial Neural Networks (ANN)", ar: "الشبكات العصبية الاصطناعية (ANN)" }, { en: "Machine Learning", ar: "تعلّم الآلة" }],
      links: [],
      repo: null,
      image: null
    },
    {
      id: "titanic-survival-prediction",
      kind: "technical",
      group: "ai",
      category: { en: "Machine Learning / Data Analysis", ar: "تعلّم الآلة / تحليل البيانات" },
      title: { en: "Titanic Survival Prediction", ar: "التنبؤ بالنجاة في التايتانك" },
      summary: {
        en: "A predictive machine learning project using the Titanic dataset to explore passenger survival patterns.",
        ar: "مشروع تعلّم آلة تنبؤي يستخدم بيانات سفينة تايتانك لاستكشاف أنماط نجاة الركّاب."
      },
      tech: ["Python", { en: "Data Analysis", ar: "تحليل البيانات" }, { en: "Artificial Neural Networks", ar: "الشبكات العصبية الاصطناعية" }],
      links: [],
      repo: null,
      image: null
    },
    {
      id: "fitness-chatbot",
      kind: "technical",
      group: "ai",
      category: { en: "AI / Chatbot Development", ar: "الذكاء الاصطناعي / تطوير روبوتات المحادثة" },
      title: { en: "Fitness Chatbot", ar: "روبوت محادثة اللياقة" },
      summary: {
        en: "A chatbot project focused on fitness-related interactions and conversational experiences.",
        ar: "مشروع روبوت محادثة يركّز على التفاعلات والتجارب الحوارية المتعلقة باللياقة البدنية."
      },
      tech: [],
      links: [],
      repo: null,
      image: null
    },
    {
      id: "python-habit-tracker",
      kind: "technical",
      group: "software",
      category: { en: "Software Development", ar: "تطوير البرمجيات" },
      title: { en: "Python Habit Tracker", ar: "متتبّع العادات بلغة Python" },
      summary: {
        en: "A Python application designed to help users organize and track daily habits.",
        ar: "تطبيق بلغة Python يساعد المستخدمين على تنظيم عاداتهم اليومية وتتبّعها."
      },
      tech: ["Python"],
      links: [],
      repo: null,
      image: null
    },
    {
      id: "java-calculator",
      kind: "technical",
      group: "software",
      category: { en: "Software Development", ar: "تطوير البرمجيات" },
      title: { en: "Java Calculator", ar: "آلة حاسبة بلغة Java" },
      summary: {
        en: "A calculator application developed in Java to practice programming fundamentals and application logic.",
        ar: "تطبيق آلة حاسبة مطوّر بلغة Java لتطبيق أساسيات البرمجة ومنطق التطبيقات."
      },
      tech: ["Java"],
      links: [],
      repo: null,
      image: null
    },

    /* ----- Creative educational products (shown in their own section) ----- */
    {
      id: "souz-digital",
      kind: "creative",
      group: "creative",
      category: { en: "Creative Digital Initiative", ar: "مبادرة رقمية إبداعية" },
      title: "Souz Digital",
      summary: {
        en: "A creative digital initiative focused on educational digital products and interactive learning experiences.",
        ar: "مبادرة رقمية إبداعية تركّز على المنتجات الرقمية التعليمية وتجارب التعلّم التفاعلية."
      },
      highlights: {
        title: { en: "Areas", ar: "المجالات" },
        items: {
          en: ["Interactive educational games", "Digital learning websites", "Educational presentations", "Digital strategies", "Creative digital content"],
          ar: ["ألعاب تعليمية تفاعلية", "مواقع تعلّم رقمية", "عروض تقديمية تعليمية", "استراتيجيات رقمية", "محتوى رقمي إبداعي"]
        }
      },
      links: [],
      repo: null,
      image: null
    },
    {
      id: "spongear",
      kind: "creative",
      group: "creative",
      category: { en: "Interactive Educational Website", ar: "موقع تعليمي تفاعلي" },
      title: "SpongeAR",
      summary: {
        en: "An interactive educational website about sponges featuring an AR-style educational video experience.",
        ar: "موقع تعليمي تفاعلي عن الإسفنج يتضمن تجربة فيديو تعليمي بأسلوب الواقع المعزز (AR-style)."
      },
      highlights: {
        title: { en: "Features", ar: "الميزات" },
        items: {
          en: ["19-second educational AR-style video", "360-degree sponge-related visual content", "Three educational key terms", "Interactive learning experience"],
          ar: ["فيديو تعليمي بأسلوب الواقع المعزز مدته 19 ثانية", "محتوى بصري بزاوية 360 درجة متعلق بالإسفنج", "ثلاثة مصطلحات تعليمية رئيسية", "تجربة تعلّم تفاعلية"]
        }
      },
      links: [
        { label: { en: "Open live website", ar: "فتح الموقع المباشر" }, url: "https://spongear-hmnc7ryq.manus.space/" }
      ],
      repo: null,
      image: null
    },
    {
      id: "secret-vault",
      kind: "creative",
      group: "creative",
      category: { en: "Educational Escape-Room Game", ar: "لعبة تعليمية بأسلوب غرف الهروب" },
      title: "Secret Vault",
      summary: {
        en: "An interactive educational escape-room game with team-based challenges.",
        ar: "لعبة تعليمية تفاعلية بأسلوب غرف الهروب (Escape Room) وتحديات جماعية."
      },
      highlights: {
        title: { en: "Features", ar: "الميزات" },
        items: {
          en: ["42-slide interactive presentation", "Five initial educational questions", "Team-based challenges", "Adaptable to different subjects and languages"],
          ar: ["عرض تفاعلي من 42 شريحة", "خمسة أسئلة تعليمية أولية", "تحديات جماعية قائمة على الفرق", "قابلة للتكيّف مع مواد ولغات مختلفة"]
        }
      },
      links: [],
      repo: null,
      image: null
    }
  ],

  /* -------------------------------------------------------- CERTIFICATIONS
     Add `date: "..."` and `url: "https://..."` to an item ONLY after verifying.
     Example: { title: "Granite Models", date: "2026", url: "https://..." }
     ------------------------------------------------------------------------ */
  certifications: [
    {
      title: "IBM",
      items: [
        { title: "IBM Granite Professional Certifications" },
        { title: "Granite Code Generation and Optimization" },
        { title: "Data Classification and Summarization" },
        { title: "Granite Models" },
        { title: "Generative AI for Software Development" },
        { title: "IBM AI Fundamentals Guided Learning" },
        { title: "AI Fundamentals Capstone" },
        { title: "AI Concepts and Advanced Applications" }
      ]
    },
    {
      title: { en: "Other Certifications & Learning", ar: "شهادات ودورات أخرى" },
      items: [
        { title: "Python Language Fundamentals" },
        { title: "Fundamentals of Artificial Intelligence" },
        { title: "Big Data" },
        { title: "Job Search Skills for Remote Work" },
        { title: "Digital Video Production" },
        { title: "Microsoft Outlook" },
        { title: "Microsoft Office courses" }
      ]
    }
  ],

  /* ------------------------------------------------------------ UI STRINGS */
  ui: {
    en: {
      skip: "Skip to content",
      nav_about: "About", nav_skills: "Skills", nav_projects: "Projects",
      nav_education: "Education", nav_certs: "Certifications", nav_contact: "Contact",
      aria_lang: "Switch language", aria_theme: "Toggle light / dark theme",
      aria_menu: "Open menu", aria_close: "Close", aria_main: "Main navigation",
      lang_switch: "عربي",
      hero_eyebrow: "Hello, I'm",
      cta_projects: "View projects", cta_contact: "Get in touch", cta_cv: "Download CV",
      about_title: "About Me", about_sub: "AI graduate from the University of Bisha",
      skills_title: "Skills", skills_sub: "Technologies and strengths, grouped by area",
      projects_title: "Projects", projects_sub: "Academic and practical work in AI, machine learning and software",
      creative_title: "Creative Educational Products", creative_sub: "Interactive educational work, separate from my AI projects",
      education_title: "Education & Training", education_sub: "Academic background and practical training",
      certs_title: "Certifications", certs_sub: "Professional certifications and courses",
      contact_title: "Contact", contact_sub: "Let's connect",
      contact_text: "I'm happy to connect about internships, graduate opportunities and AI projects.",
      footer_text: "Designed and built by Sarah Khaled", back_top: "Back to top",
      interests: "Areas of interest", activities: "Activities", achievements: "Academic achievements",
      training_title: "Practical training",
      f_fullname: "Full name", f_location: "Location", f_degree: "Degree", f_university: "University",
      f_gpa: "GPA", f_languages: "Languages", f_graduation: "Graduation", f_honors: "Honors",
      view_project: "View Project", more: "more",
      filter_all: "All", filter_ai: "AI & ML", filter_software: "Software",
      no_projects: "No projects in this category yet.",
      preview_soon: "Preview coming soon",
      results: "Experimental results", contribution: "My contribution", technologies: "Technologies",
      view_code: "View code", view_credential: "View credential",
      c_prev: "Previous portfolio", c_email: "Email", c_github: "GitHub", c_linkedin: "LinkedIn",
      doc_title: "AI Graduate"
    },
    ar: {
      skip: "تخطَّ إلى المحتوى",
      nav_about: "نبذة", nav_skills: "المهارات", nav_projects: "المشاريع",
      nav_education: "التعليم", nav_certs: "الشهادات", nav_contact: "تواصل",
      aria_lang: "تبديل اللغة", aria_theme: "تبديل الوضع الفاتح / الداكن",
      aria_menu: "فتح القائمة", aria_close: "إغلاق", aria_main: "التنقل الرئيسي",
      lang_switch: "EN",
      hero_eyebrow: "مرحباً، أنا",
      cta_projects: "استعرض المشاريع", cta_contact: "تواصل معي", cta_cv: "تحميل السيرة الذاتية",
      about_title: "نبذة عني", about_sub: "خريجة ذكاء اصطناعي من جامعة بيشة",
      skills_title: "المهارات", skills_sub: "التقنيات ونقاط القوة مصنّفة حسب المجال",
      projects_title: "المشاريع", projects_sub: "أعمال أكاديمية وعملية في الذكاء الاصطناعي وتعلّم الآلة والبرمجيات",
      creative_title: "المنتجات التعليمية الإبداعية", creative_sub: "أعمال تعليمية تفاعلية، منفصلة عن مشاريع الذكاء الاصطناعي",
      education_title: "التعليم والتدريب", education_sub: "الخلفية الأكاديمية والتدريب العملي",
      certs_title: "الشهادات", certs_sub: "شهادات ودورات مهنية",
      contact_title: "التواصل", contact_sub: "يسعدني التواصل",
      contact_text: "يسعدني التواصل بخصوص فرص التدريب والتوظيف للخريجين ومشاريع الذكاء الاصطناعي.",
      footer_text: "تصميم وتطوير سارة خالد", back_top: "العودة للأعلى",
      interests: "مجالات الاهتمام", activities: "الأنشطة", achievements: "الإنجازات الأكاديمية",
      training_title: "التدريب العملي",
      f_fullname: "الاسم الكامل", f_location: "الموقع", f_degree: "الدرجة العلمية", f_university: "الجامعة",
      f_gpa: "المعدل التراكمي", f_languages: "اللغات", f_graduation: "التخرج", f_honors: "التقدير",
      view_project: "عرض المشروع", more: "أخرى",
      filter_all: "الكل", filter_ai: "ذكاء اصطناعي", filter_software: "برمجيات",
      no_projects: "لا توجد مشاريع في هذه الفئة بعد.",
      preview_soon: "المعاينة قريباً",
      results: "النتائج التجريبية", contribution: "مساهمتي", technologies: "التقنيات",
      view_code: "عرض الكود", view_credential: "عرض الشهادة",
      c_prev: "الملف السابق", c_email: "البريد الإلكتروني", c_github: "GitHub", c_linkedin: "LinkedIn",
      doc_title: "خريجة ذكاء اصطناعي"
    }
  }
};
