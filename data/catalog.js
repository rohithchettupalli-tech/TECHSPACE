/* =========================================================
   TECHSPACE MASTER CATALOG
   Single source of truth for Categories, Technologies,
   Career Roadmaps, and the Project Library.
   ========================================================= */

window.TECHSPACE_CATEGORIES = [
    { id: "Programming Languages", icon: "{ }", desc: "Core general-purpose, systems, scripting, and functional programming languages." },
    { id: "Frontend Development", icon: "</>", desc: "HTML, CSS, JavaScript frameworks, and responsive user interface engineering." },
    { id: "Backend Development", icon: "API", desc: "Server-side frameworks, REST/GraphQL APIs, authentication, and business logic." },
    { id: "Full-Stack Development", icon: "FS", desc: "End-to-end web architecture combining frontend, backend, and databases." },
    { id: "Databases", icon: "DB", desc: "Relational SQL engines, NoSQL document stores, indexing, and data modeling." },
    { id: "Artificial Intelligence", icon: "AI", desc: "Search, reasoning, neural architectures, NLP, and computer vision." },
    { id: "Generative AI", icon: "Gen", desc: "Large language models, prompt engineering, RAG pipelines, and multimodal AI." },
    { id: "Machine Learning", icon: "ML", desc: "Supervised/unsupervised learning, feature engineering, TensorFlow, and PyTorch." },
    { id: "Data Science", icon: "DS", desc: "NumPy, Pandas, visualization libraries, statistical analysis, and notebooks." },
    { id: "Cybersecurity", icon: "SEC", desc: "Threat detection rules, log analytics, shell automation, and network defense." },
    { id: "Cloud Computing", icon: "CLD", desc: "Cloud infrastructure, serverless architecture, IAM, and Infrastructure as Code." },
    { id: "DevOps", icon: "OPS", desc: "Containers, orchestration, CI/CD pipelines, Git workflows, and automation." },
    { id: "App Development", icon: "APP", desc: "Cross-platform and native mobile apps for Android and iOS." },
    { id: "Game Development", icon: "GM", desc: "Real-time 2D/3D game engines, physics loops, scripting, and rendering." },
    { id: "Embedded Systems", icon: "MCU", desc: "Microcontrollers, IoT protocols, RTOS concepts, HDL, and industrial PLC." }
];

window.TECHSPACE_TECHS = [
    // Programming Languages (Preserved + Difficulty + Category)
    { id: "python", name: "Python", icon: "Py", category: "Programming Languages", tags: ["Backend Development", "Data Science", "Artificial Intelligence"], difficulty: "Beginner", featured: true, desc: "Learn programming for automation, web development, data science, and AI." },
    { id: "javascript", name: "JavaScript", icon: "JS", category: "Programming Languages", tags: ["Frontend Development", "Full-Stack Development"], difficulty: "Beginner", featured: true, desc: "Create interactive websites and modern web applications." },
    { id: "typescript", name: "TypeScript", icon: "TS", category: "Programming Languages", tags: ["Frontend Development", "Full-Stack Development"], difficulty: "Intermediate", featured: true, desc: "Build reliable JavaScript applications with static types." },
    { id: "java", name: "Java", icon: "Ja", category: "Programming Languages", tags: ["Backend Development", "App Development"], difficulty: "Intermediate", featured: true, desc: "Develop object-oriented, enterprise, backend, and Android applications." },
    { id: "c", name: "C Programming", icon: "C", category: "Programming Languages", tags: ["Embedded Systems"], difficulty: "Beginner", desc: "Learn programming fundamentals, memory management, and systems concepts." },
    { id: "cpp", name: "C++", icon: "C++", category: "Programming Languages", tags: ["Game Development"], difficulty: "Intermediate", desc: "Build high-performance software, games, and competitive programming solutions." },
    { id: "csharp", name: "C#", icon: "C#", category: "Programming Languages", tags: ["Game Development", "Backend Development"], difficulty: "Intermediate", desc: "Create desktop apps, web services, enterprise software, and games." },
    { id: "go", name: "Go", icon: "Go", category: "Programming Languages", tags: ["Backend Development", "Cloud Computing", "DevOps"], difficulty: "Intermediate", desc: "Build efficient backend services and distributed applications." },
    { id: "rust", name: "Rust", icon: "Rs", category: "Programming Languages", tags: ["Backend Development", "Embedded Systems"], difficulty: "Advanced", desc: "Write fast, memory-safe systems software." },
    { id: "kotlin", name: "Kotlin", icon: "Kt", category: "Programming Languages", tags: ["App Development", "Backend Development"], difficulty: "Intermediate", desc: "Develop modern Android and multiplatform applications." },
    { id: "swift", name: "Swift", icon: "Sw", category: "Programming Languages", tags: ["App Development"], difficulty: "Intermediate", desc: "Create apps for iOS and Apple's other platforms." },
    { id: "php", name: "PHP", icon: "PHP", category: "Programming Languages", tags: ["Backend Development"], difficulty: "Beginner", desc: "Build dynamic websites and server-side applications." },
    { id: "ruby", name: "Ruby", icon: "Rb", category: "Programming Languages", tags: ["Backend Development"], difficulty: "Beginner", desc: "Create readable applications and web services." },
    { id: "dart", name: "Dart", icon: "Da", category: "Programming Languages", tags: ["App Development"], difficulty: "Beginner", desc: "Build cross-platform apps, commonly with Flutter." },
    { id: "r", name: "R Programming", icon: "R", category: "Data Science", tags: ["Programming Languages"], difficulty: "Intermediate", desc: "Analyze data and create statistical visualizations." },

    // Frontend Development
    { id: "html", name: "HTML", icon: "H5", category: "Frontend Development", tags: ["Full-Stack Development"], difficulty: "Beginner", featured: true, desc: "Structure pages with headings, links, images, forms, and semantic elements." },
    { id: "css", name: "CSS", icon: "C3", category: "Frontend Development", tags: ["Full-Stack Development"], difficulty: "Beginner", featured: true, desc: "Style websites with responsive layouts, colors, and animations." },
    { id: "react", name: "React.js", icon: "Re", category: "Frontend Development", tags: ["Full-Stack Development"], difficulty: "Intermediate", featured: true, desc: "Build reusable components and interactive user interfaces." },
    { id: "nextjs", name: "Next.js", icon: "Nx", category: "Full-Stack Development", tags: ["Frontend Development", "Backend Development"], difficulty: "Intermediate", desc: "Build React applications with routing and server rendering." },
    { id: "angular", name: "Angular", icon: "Ng", category: "Frontend Development", tags: [], difficulty: "Intermediate", desc: "Develop structured, feature-rich web applications." },
    { id: "vue", name: "Vue.js", icon: "Vu", category: "Frontend Development", tags: [], difficulty: "Intermediate", desc: "Create interactive interfaces with a flexible component framework." },
    { id: "tailwind", name: "Tailwind CSS", icon: "Tw", category: "Frontend Development", tags: [], difficulty: "Beginner", desc: "Style responsive interfaces using utility classes." },
    { id: "bootstrap", name: "Bootstrap", icon: "Bs", category: "Frontend Development", tags: [], difficulty: "Beginner", desc: "Create responsive websites with a grid and ready-made UI components." },

    // Backend & Full-Stack Development
    { id: "nodejs", name: "Node.js", icon: "Nj", category: "Backend Development", tags: ["Full-Stack Development"], difficulty: "Intermediate", featured: true, desc: "Run JavaScript on servers and build APIs and network services." },
    { id: "express", name: "Express.js", icon: "Ex", category: "Backend Development", tags: ["Full-Stack Development"], difficulty: "Intermediate", desc: "Create backend routes, REST APIs, and web servers." },
    { id: "django", name: "Django", icon: "Dj", category: "Backend Development", tags: ["Full-Stack Development"], difficulty: "Intermediate", desc: "Build secure, database-driven web applications with Python." },
    { id: "flask", name: "Flask", icon: "Fl", category: "Backend Development", tags: [], difficulty: "Beginner", desc: "Create lightweight Python web apps and APIs." },
    { id: "fastapi", name: "FastAPI", icon: "Fa", category: "Backend Development", tags: ["Artificial Intelligence"], difficulty: "Intermediate", desc: "Build modern Python APIs with type hints and automatic documentation." },
    { id: "graphql", name: "GraphQL", icon: "GQL", category: "Backend Development", tags: ["Full-Stack Development"], difficulty: "Intermediate", desc: "Design APIs that let clients request the data they need." },
    { id: "mern-fullstack", name: "Full-Stack Web (MERN)", icon: "MERN", category: "Full-Stack Development", tags: ["Frontend Development", "Backend Development", "Databases"], difficulty: "Intermediate", featured: true, desc: "Connect React, Node.js, Express, and MongoDB into production web apps." },
    { id: "json", name: "JSON", icon: "JSON", category: "Full-Stack Development", tags: ["Backend Development"], difficulty: "Beginner", desc: "Represent structured data for APIs and applications." },
    { id: "xml", name: "XML", icon: "XML", category: "Backend Development", tags: [], difficulty: "Beginner", desc: "Represent structured data and configuration information." },

    // Data Science
    { id: "numpy", name: "NumPy", icon: "Np", category: "Data Science", tags: ["Machine Learning"], difficulty: "Beginner", desc: "Perform numerical calculations with multidimensional arrays." },
    { id: "pandas", name: "Pandas", icon: "Pd", category: "Data Science", tags: ["Machine Learning"], difficulty: "Beginner", featured: true, desc: "Clean, transform, and analyze structured datasets." },
    { id: "matplotlib", name: "Matplotlib", icon: "Mp", category: "Data Science", tags: [], difficulty: "Beginner", desc: "Create charts, plots, and graphs in Python." },
    { id: "seaborn", name: "Seaborn", icon: "Sb", category: "Data Science", tags: [], difficulty: "Beginner", desc: "Create statistical charts to discover patterns in data." },
    { id: "scipy", name: "SciPy", icon: "Sp", category: "Data Science", tags: [], difficulty: "Intermediate", desc: "Solve scientific problems using optimization and numerical tools." },
    { id: "plotly", name: "Plotly", icon: "Pl", category: "Data Science", tags: [], difficulty: "Intermediate", desc: "Create interactive charts and data dashboards." },
    { id: "jupyter", name: "Jupyter", icon: "Ju", category: "Data Science", tags: ["Machine Learning"], difficulty: "Beginner", desc: "Explore data in interactive notebooks that combine code and notes." },
    { id: "julia", name: "Julia", icon: "Jl", category: "Data Science", tags: ["Programming Languages"], difficulty: "Intermediate", desc: "Develop mathematical models and numerical applications." },
    { id: "scala", name: "Scala", icon: "Sc", category: "Data Science", tags: ["Programming Languages", "Backend Development"], difficulty: "Advanced", desc: "Build distributed data-processing and JVM applications." },

    // AI, Generative AI, Machine Learning
    { id: "ai", name: "Artificial Intelligence", icon: "AI", category: "Artificial Intelligence", tags: ["Machine Learning"], difficulty: "Beginner", featured: true, desc: "Explore computer systems that perform reasoning and problem-solving tasks." },
    { id: "machine-learning", name: "Machine Learning", icon: "ML", category: "Machine Learning", tags: ["Data Science"], difficulty: "Intermediate", featured: true, desc: "Train models to learn patterns and make predictions from data." },
    { id: "deep-learning", name: "Deep Learning", icon: "DL", category: "Machine Learning", tags: ["Artificial Intelligence"], difficulty: "Advanced", desc: "Use multilayer neural networks for complex tasks." },
    { id: "generative-ai", name: "Generative AI", icon: "Gen", category: "Generative AI", tags: ["Artificial Intelligence"], difficulty: "Intermediate", featured: true, desc: "Explore models that generate text, images, audio, and code." },
    { id: "tensorflow", name: "TensorFlow", icon: "TF", category: "Machine Learning", tags: ["Artificial Intelligence"], difficulty: "Intermediate", desc: "Build, train, and deploy machine-learning models." },
    { id: "pytorch", name: "PyTorch", icon: "PT", category: "Machine Learning", tags: ["Artificial Intelligence", "Generative AI"], difficulty: "Intermediate", desc: "Experiment with and develop deep-learning models." },
    { id: "scikit-learn", name: "Scikit-learn", icon: "Sk", category: "Machine Learning", tags: ["Data Science"], difficulty: "Beginner", desc: "Apply classification, regression, clustering, and model evaluation." },
    { id: "neural-networks", name: "Neural Networks", icon: "NN", category: "Artificial Intelligence", tags: ["Machine Learning"], difficulty: "Intermediate", desc: "Understand artificial neurons and learned data representations." },
    { id: "nlp", name: "Natural Language Processing", icon: "NLP", category: "Artificial Intelligence", tags: ["Generative AI"], difficulty: "Intermediate", desc: "Build systems that analyze and generate human language." },
    { id: "computer-vision", name: "Computer Vision", icon: "CV", category: "Artificial Intelligence", tags: ["Machine Learning"], difficulty: "Intermediate", desc: "Develop systems that analyze images and videos." },

    // App Development
    { id: "flutter", name: "Flutter", icon: "Flt", category: "App Development", tags: ["Frontend Development"], difficulty: "Beginner", desc: "Build cross-platform mobile applications from a shared codebase." },
    { id: "react-native", name: "React Native", icon: "RN", category: "App Development", tags: ["Frontend Development"], difficulty: "Intermediate", desc: "Create Android and iOS applications with React and JavaScript." },
    { id: "objective-c", name: "Objective-C", icon: "OC", category: "App Development", tags: ["Programming Languages"], difficulty: "Advanced", desc: "Understand Apple application development and legacy iOS code." },

    // Databases
    { id: "sql", name: "SQL", icon: "SQL", category: "Databases", tags: ["Backend Development", "Data Science"], difficulty: "Beginner", featured: true, desc: "Query and manage data in relational databases." },
    { id: "mongodb", name: "MongoDB", icon: "Mg", category: "Databases", tags: ["Backend Development", "Full-Stack Development"], difficulty: "Beginner", desc: "Store and query flexible document-based data." },
    { id: "postgresql", name: "PostgreSQL", icon: "Pg", category: "Databases", tags: ["Backend Development"], difficulty: "Intermediate", desc: "Use a powerful relational database with advanced query features." },

    // Cybersecurity
    { id: "bash", name: "Bash Scripting", icon: "SH", category: "Cybersecurity", tags: ["DevOps"], difficulty: "Beginner", desc: "Automate Linux tasks and process system logs." },
    { id: "powershell", name: "PowerShell", icon: "PS", category: "Cybersecurity", tags: ["DevOps"], difficulty: "Beginner", desc: "Automate Windows administration and support investigations." },
    { id: "yara", name: "YARA Rules", icon: "YR", category: "Cybersecurity", tags: [], difficulty: "Intermediate", desc: "Create pattern-matching rules to identify suspicious files." },
    { id: "sigma", name: "Sigma Rules", icon: "SG", category: "Cybersecurity", tags: [], difficulty: "Intermediate", desc: "Write portable rules to detect suspicious events in logs." },
    { id: "kql", name: "Kusto Query Language", icon: "KQL", category: "Cybersecurity", tags: ["Databases"], difficulty: "Intermediate", desc: "Query security telemetry in platforms that support KQL." },
    { id: "regex", name: "Regular Expressions", icon: ".*", category: "Cybersecurity", tags: ["Programming Languages"], difficulty: "Beginner", desc: "Match text patterns and search logs efficiently." },
    { id: "network-security", name: "Network Security & Ethical Hacking", icon: "SEC", category: "Cybersecurity", tags: [], difficulty: "Intermediate", desc: "Learn TCP/IP defense, vulnerability assessment, and ethical security testing." },

    // Cloud Computing & DevOps
    { id: "yaml", name: "YAML", icon: "YML", category: "DevOps", tags: ["Cloud Computing"], difficulty: "Beginner", desc: "Write readable configuration files for deployment and automation." },
    { id: "hcl", name: "HCL", icon: "HCL", category: "Cloud Computing", tags: ["DevOps"], difficulty: "Intermediate", desc: "Define cloud infrastructure configurations and automation." },
    { id: "docker", name: "Docker", icon: "Dck", category: "DevOps", tags: ["Cloud Computing", "Backend Development"], difficulty: "Beginner", featured: true, desc: "Package applications and dependencies into portable containers." },
    { id: "kubernetes", name: "Kubernetes", icon: "K8s", category: "Cloud Computing", tags: ["DevOps"], difficulty: "Advanced", desc: "Orchestrate containerized workloads, scaling, and service discovery." },
    { id: "aws-cloud", name: "AWS Cloud", icon: "AWS", category: "Cloud Computing", tags: ["DevOps"], difficulty: "Intermediate", desc: "Design and deploy scalable applications on Amazon Web Services." },
    { id: "git-github", name: "Git & GitHub", icon: "Git", category: "DevOps", tags: ["Full-Stack Development"], difficulty: "Beginner", desc: "Master version control, branching, pull requests, and CI workflows." },
    { id: "linux-admin", name: "Linux Administration", icon: "Lnx", category: "DevOps", tags: ["Cybersecurity", "Cloud Computing"], difficulty: "Beginner", desc: "Manage Linux filesystems, permissions, systemd services, and networking." },

    // Game Development
    { id: "lua", name: "Lua", icon: "Lu", category: "Game Development", tags: ["Programming Languages", "Embedded Systems"], difficulty: "Beginner", desc: "Use lightweight scripting for games and embedded applications." },
    { id: "unity-csharp", name: "Unity & C# Game Dev", icon: "Uni", category: "Game Development", tags: ["App Development"], difficulty: "Intermediate", desc: "Build 2D and 3D games with Unity scenes, physics, and C# scripts." },
    { id: "godot", name: "Godot Engine", icon: "Gdt", category: "Game Development", tags: [], difficulty: "Beginner", desc: "Create open-source 2D/3D games using scenes, signals, and GDScript." },

    // Systems, Specialized & Blockchain
    { id: "assembly", name: "Assembly Language", icon: "ASM", category: "Programming Languages", tags: ["Embedded Systems", "Cybersecurity"], difficulty: "Advanced", desc: "Understand machine instructions and processor architecture." },
    { id: "perl", name: "Perl", icon: "Pl", category: "Programming Languages", tags: ["Cybersecurity"], difficulty: "Intermediate", desc: "Process text, automate tasks, and analyze logs." },
    { id: "solidity", name: "Solidity", icon: "Sol", category: "Programming Languages", tags: ["Full-Stack Development"], difficulty: "Intermediate", desc: "Write smart contracts for blockchain applications." },
    { id: "elixir", name: "Elixir", icon: "El", category: "Backend Development", tags: ["Programming Languages"], difficulty: "Advanced", desc: "Create concurrent, fault-tolerant applications." },
    { id: "fortran", name: "Fortran", icon: "F", category: "Programming Languages", tags: ["Data Science"], difficulty: "Intermediate", desc: "Perform numerical modeling and engineering simulations." },

    // Embedded Systems & Hardware
    { id: "embedded-c", name: "Embedded C", icon: "EC", category: "Embedded Systems", tags: ["Programming Languages"], difficulty: "Intermediate", desc: "Program microcontrollers, sensors, and resource-constrained devices." },
    { id: "micropython", name: "MicroPython", icon: "MP", category: "Embedded Systems", tags: ["Programming Languages"], difficulty: "Beginner", desc: "Use Python on supported microcontrollers and IoT devices." },
    { id: "matlab", name: "MATLAB", icon: "MAT", category: "Embedded Systems", tags: ["Data Science"], difficulty: "Intermediate", desc: "Perform numerical calculations, signal processing, and simulations." },
    { id: "verilog", name: "Verilog", icon: "V", category: "Embedded Systems", tags: [], difficulty: "Advanced", desc: "Describe and simulate digital circuits for FPGA design." },
    { id: "vhdl", name: "VHDL", icon: "VHDL", category: "Embedded Systems", tags: [], difficulty: "Advanced", desc: "Model and verify digital hardware and controllers." },
    { id: "systemverilog", name: "SystemVerilog", icon: "SV", category: "Embedded Systems", tags: [], difficulty: "Advanced", desc: "Describe hardware and verify complex electronic designs." },
    { id: "ladder-logic", name: "Ladder Logic", icon: "PLC", category: "Embedded Systems", tags: [], difficulty: "Intermediate", desc: "Program industrial controllers for machines and motors." },
    { id: "structured-text", name: "Structured Text", icon: "ST", category: "Embedded Systems", tags: [], difficulty: "Intermediate", desc: "Write control programs for programmable logic controllers." },
    { id: "labview", name: "LabVIEW G", icon: "LV", category: "Embedded Systems", tags: [], difficulty: "Intermediate", desc: "Create graphical programs for testing and data acquisition." },
    { id: "mqtt", name: "MQTT", icon: "MQ", category: "Embedded Systems", tags: ["Cloud Computing"], difficulty: "Beginner", desc: "Exchange lightweight messages between connected devices." },
    { id: "tcl", name: "Tcl", icon: "Tcl", category: "Embedded Systems", tags: ["Programming Languages"], difficulty: "Intermediate", desc: "Automate workflows in electronic design and verification tools." }
];

window.TECHSPACE_ROADMAPS = [
    {
        id: "frontend",
        title: "Frontend Developer",
        duration: "12–16 Weeks",
        level: "Beginner to Job-Ready",
        summary: "Design and build responsive, accessible, interactive web interfaces from scratch to modern React and Next.js applications.",
        prerequisites: ["Basic computer literacy", "Curiosity for UI layout and browser behavior"],
        skills: ["Semantic HTML5", "Modern CSS (Flexbox & Grid)", "JavaScript ES6+", "TypeScript", "React.js & State Management", "Accessibility & Performance"],
        sequence: [
            { step: 1, title: "Web Structure with HTML", techId: "html", note: "Semantic tags, forms, tables, and SEO-friendly markup." },
            { step: 2, title: "Responsive Styling with CSS & Tailwind", techId: "css", note: "Box model, Flexbox, CSS Grid, media queries, and animations." },
            { step: 3, title: "Core JavaScript & DOM", techId: "javascript", note: "Variables, closures, async/await, Fetch API, and DOM events." },
            { step: 4, title: "Version Control with Git & GitHub", techId: "git-github", note: "Branching, pull requests, and deploying on GitHub Pages." },
            { step: 5, title: "Type-Safe UI with TypeScript", techId: "typescript", note: "Interfaces, generics, and strict component props." },
            { step: 6, title: "Component Architecture with React.js", techId: "react", note: "Hooks, state lifting, routing, and API integration." },
            { step: 7, title: "Production React with Next.js", techId: "nextjs", note: "App Router, SSR/SSG, and full-stack optimization." }
        ],
        projects: ["Responsive Developer Portfolio", "Weather & Movie Explorer Dashboard", "Full-Featured Task & Kanban Board"],
        careerGuidance: "Focus on semantic HTML, browser rendering fundamentals, async JS, clean component composition, and 3 deployed projects with live demos and clean READMEs."
    },
    {
        id: "backend",
        title: "Backend Developer",
        duration: "14–18 Weeks",
        level: "Beginner to Intermediate",
        summary: "Architect reliable server-side APIs, relational/NoSQL databases, authentication, caching, and containerized deployments.",
        prerequisites: ["Basic programming logic in Python, JavaScript, or Java"],
        skills: ["REST & GraphQL APIs", "SQL & Database Modeling", "Authentication & Security", "Node.js / Python / Go", "Docker & Linux"],
        sequence: [
            { step: 1, title: "Choose Core Backend Language (Python or Node.js)", techId: "python", note: "Data structures, modules, error handling, and async I/O." },
            { step: 2, title: "Server Frameworks (Express.js or FastAPI)", techId: "express", note: "Routing, middleware, validation, and structured error responses." },
            { step: 3, title: "Relational Databases with SQL & PostgreSQL", techId: "postgresql", note: "Schema normalization, joins, indexes, and transactions." },
            { step: 4, title: "Document Databases with MongoDB", techId: "mongodb", note: "Flexible schemas, aggregation pipelines, and indexing." },
            { step: 5, title: "GraphQL API Design", techId: "graphql", note: "Schemas, resolvers, and avoiding N+1 queries." },
            { step: 6, title: "Containers & Linux Basics", techId: "docker", note: "Dockerfiles, compose stacks, environment secrets, and logs." }
        ],
        projects: ["JWT Auth & Role-Based REST API", "URL Shortener with Analytics", "E-Commerce Order & Inventory Backend"],
        careerGuidance: "Be ready to explain HTTP status codes, database indexing, SQL injection prevention, password hashing (bcrypt/Argon2), and API rate limiting."
    },
    {
        id: "fullstack",
        title: "Full-Stack Developer",
        duration: "18–24 Weeks",
        level: "Beginner to Advanced",
        summary: "Own the complete product lifecycle—from pixel-accurate frontend components to database schemas, APIs, and cloud deployment.",
        prerequisites: ["HTML, CSS, and basic programming fundamentals"],
        skills: ["React / Next.js", "Node.js & Express", "PostgreSQL & MongoDB", "Auth & Security", "Docker & CI/CD"],
        sequence: [
            { step: 1, title: "Frontend Core (HTML, CSS, JavaScript)", techId: "javascript", note: "Build responsive layouts and interactive browser logic." },
            { step: 2, title: "React.js + TypeScript", techId: "react", note: "Component architecture, custom hooks, and type safety." },
            { step: 3, title: "Backend APIs with Node.js & Express", techId: "nodejs", note: "RESTful architecture, validation, and middleware." },
            { step: 4, title: "Databases (PostgreSQL + MongoDB)", techId: "sql", note: "Model relational and document data cleanly." },
            { step: 5, title: "End-to-End MERN Integration", techId: "mern-fullstack", note: "Connect frontend state, protected routes, and persistent DB." },
            { step: 6, title: "Docker & Production Deployment", techId: "docker", note: "Containerize frontend + API and automate CI/CD." }
        ],
        projects: ["EdTech Learning Platform Clone", "Real-Time Issue Tracker", "Multi-User SaaS Notes Workspace"],
        careerGuidance: "Showcase full-stack projects with architecture diagrams, API documentation, environment-variable safety, and deployed live URLs."
    },
    {
        id: "ai-engineer",
        title: "AI Engineer",
        duration: "16–22 Weeks",
        level: "Intermediate to Advanced",
        summary: "Build intelligent applications combining Python, neural networks, NLP, Generative AI, RAG pipelines, and FastAPI services.",
        prerequisites: ["Python programming", "High-school linear algebra and probability"],
        skills: ["Python & FastAPI", "Neural Networks", "NLP & Transformers", "Generative AI & RAG", "PyTorch", "Evaluation & Guardrails"],
        sequence: [
            { step: 1, title: "Python Engineering Foundations", techId: "python", note: "OOP, typing, virtual environments, and async APIs." },
            { step: 2, title: "Artificial Intelligence Fundamentals", techId: "ai", note: "Search, heuristics, reasoning, and agent architectures." },
            { step: 3, title: "Neural Networks & PyTorch", techId: "pytorch", note: "Tensors, autograd, training loops, and fine-tuning." },
            { step: 4, title: "Natural Language Processing", techId: "nlp", note: "Tokenization, embeddings, attention, and text classification." },
            { step: 5, title: "Generative AI & LLM Systems", techId: "generative-ai", note: "Prompt design, structured outputs, vector search, and RAG." },
            { step: 6, title: "Serving AI Models with FastAPI", techId: "fastapi", note: "Wrap inference endpoints with validation and streaming." }
        ],
        projects: ["Document Q&A RAG Assistant", "AI Code Reviewer API", "Semantic Search Engine with Embeddings"],
        careerGuidance: "Employers look for practical evaluation metrics, latency/cost awareness, prompt injection defense, and clean FastAPI/Docker deployment."
    },
    {
        id: "ml-engineer",
        title: "Machine Learning Engineer",
        duration: "18–24 Weeks",
        level: "Intermediate to Advanced",
        summary: "Train, evaluate, optimize, and deploy classical and deep machine learning models into reliable production pipelines.",
        prerequisites: ["Python", "Basic statistics and calculus"],
        skills: ["NumPy & Pandas", "Scikit-learn", "Feature Engineering", "Deep Learning", "TensorFlow / PyTorch", "Model Serving"],
        sequence: [
            { step: 1, title: "Numerical Python (NumPy & Pandas)", techId: "numpy", note: "Vectorized array math and dataframe pipelines." },
            { step: 2, title: "Classical ML with Scikit-learn", techId: "scikit-learn", note: "Regression, trees, clustering, cross-validation, and pipelines." },
            { step: 3, title: "Core Machine Learning Theory", techId: "machine-learning", note: "Bias-variance tradeoff, regularization, ROC-AUC, and tuning." },
            { step: 4, title: "Deep Learning Foundations", techId: "deep-learning", note: "CNNs, RNNs, normalization, and optimization." },
            { step: 5, title: "Frameworks (TensorFlow & PyTorch)", techId: "tensorflow", note: "Build and export scalable training pipelines." },
            { step: 6, title: "Computer Vision & Deployment", techId: "computer-vision", note: "Image classification, object detection, and FastAPI/Docker." }
        ],
        projects: ["House Price Prediction Pipeline", "Customer Churn Classifier with SHAP", "Image Defect Detector API"],
        careerGuidance: "Demonstrate leakage-free train/test splits, error analysis, baseline comparisons, and reproducible experiment tracking."
    },
    {
        id: "data-scientist",
        title: "Data Scientist",
        duration: "14–18 Weeks",
        level: "Beginner to Intermediate",
        summary: "Turn raw messy datasets into clear statistical insights, predictive models, and compelling interactive visualizations.",
        prerequisites: ["Basic math & spreadsheets"],
        skills: ["Python or R", "SQL Analytics", "Pandas & NumPy", "Matplotlib, Seaborn & Plotly", "A/B Testing & Modeling"],
        sequence: [
            { step: 1, title: "Python & Jupyter Workflows", techId: "jupyter", note: "Reproducible notebooks and markdown storytelling." },
            { step: 2, title: "SQL for Data Analysis", techId: "sql", note: "Aggregations, CTEs, window functions, and joins." },
            { step: 3, title: "Data Wrangling with Pandas", techId: "pandas", note: "Missing values, groupby, merges, and time series." },
            { step: 4, title: "Visualization (Matplotlib, Seaborn, Plotly)", techId: "seaborn", note: "Distributions, correlations, and interactive dashboards." },
            { step: 5, title: "Scientific & Statistical Computing", techId: "scipy", note: "Hypothesis tests, p-values, and confidence intervals." },
            { step: 6, title: "Predictive Modeling with Scikit-learn", techId: "scikit-learn", note: "Baseline models and business metric interpretation." }
        ],
        projects: ["E-Commerce Cohort Retention Study", "Interactive COVID/Climate Plotly Dashboard", "A/B Test Statistical Analyzer"],
        careerGuidance: "Highlight business impact: state the question, data cleaning decisions, statistical validation, and clear executive takeaways."
    },
    {
        id: "cybersecurity",
        title: "Cybersecurity Engineer",
        duration: "16–20 Weeks",
        level: "Beginner to Advanced",
        summary: "Master Linux/Windows defense, log analysis, detection engineering (YARA, Sigma, KQL), and ethical security assessment.",
        prerequisites: ["Basic networking & OS familiarity"],
        skills: ["Linux & Bash", "PowerShell", "Regular Expressions", "YARA & Sigma Rules", "KQL Telemetry", "Network Security"],
        sequence: [
            { step: 1, title: "Linux Administration & Bash Scripting", techId: "linux-admin", note: "Permissions, processes, SSH hardening, and log parsing." },
            { step: 2, title: "Windows Automation with PowerShell", techId: "powershell", note: "Event logs, process inspection, and triage scripts." },
            { step: 3, title: "Pattern Matching with Regex", techId: "regex", note: "Extract IPs, hashes, and IOCs from raw logs." },
            { step: 4, title: "Network Security & Ethical Hacking", techId: "network-security", note: "Packet analysis, OWASP Top 10, and defensive hardening." },
            { step: 5, title: "Malware & Threat Detection (YARA & Sigma)", techId: "yara", note: "Write portable file and SIEM detection rules." },
            { step: 6, title: "Security Analytics with KQL", techId: "kql", note: "Hunt anomalies across large security telemetry tables." }
        ],
        projects: ["SSH Brute-Force Log Analyzer", "Custom YARA & Sigma Detection Pack", "Web App OWASP Hardening Audit"],
        careerGuidance: "Build a home lab (VMs), document defensive writeups, practice ethical CTFs, and understand MITRE ATT&CK mappings."
    },
    {
        id: "cloud-engineer",
        title: "Cloud Engineer",
        duration: "14–18 Weeks",
        level: "Intermediate",
        summary: "Provision resilient cloud infrastructure, automate deployments with Infrastructure as Code, and orchestrate containers.",
        prerequisites: ["Linux basics & networking fundamentals"],
        skills: ["Linux & Git", "YAML & HCL (Terraform)", "AWS Cloud", "Docker", "Kubernetes", "CI/CD Pipelines"],
        sequence: [
            { step: 1, title: "Linux & Shell Automation", techId: "bash", note: "Systemd, networking diagnostics, and automation scripts." },
            { step: 2, title: "Configuration Formats with YAML", techId: "yaml", note: "Write valid pipelines, compose files, and manifests." },
            { step: 3, title: "Containerization with Docker", techId: "docker", note: "Multi-stage builds, volumes, and bridge networks." },
            { step: 4, title: "AWS Cloud Core Services", techId: "aws-cloud", note: "IAM least privilege, VPC, EC2, S3, and RDS." },
            { step: 5, title: "Infrastructure as Code with HCL", techId: "hcl", note: "Provision reproducible cloud resources declaratively." },
            { step: 6, title: "Container Orchestration with Kubernetes", techId: "kubernetes", note: "Pods, Deployments, Services, Ingress, and ConfigMaps." }
        ],
        projects: ["Containerized Multi-Tier Web Stack", "Terraform AWS VPC & S3 Static Host", "Kubernetes Auto-Scaling Microservice"],
        careerGuidance: "Focus on IAM security, cost awareness, networking (CIDR, DNS, TLS), and reproducible Terraform/Docker demos."
    },
    {
        id: "game-developer",
        title: "Game Developer",
        duration: "16–20 Weeks",
        level: "Beginner to Intermediate",
        summary: "Create engaging 2D and 3D games by mastering game loops, physics, shaders, scripting (C#, Lua, GDScript), and C++ fundamentals.",
        prerequisites: ["Basic programming logic & 2D coordinate geometry"],
        skills: ["C# or C++", "Lua Scripting", "Unity Engine", "Godot Engine", "Game Physics & State Machines", "Optimization"],
        sequence: [
            { step: 1, title: "Scripting Fundamentals with Lua", techId: "lua", note: "Tables, game loops, callbacks, and lightweight modding." },
            { step: 2, title: "Object-Oriented C# for Games", techId: "csharp", note: "Classes, interfaces, events, and clean component code." },
            { step: 3, title: "2D/3D Game Creation in Godot", techId: "godot", note: "Nodes, scenes, signals, tilemaps, and character controllers." },
            { step: 4, title: "Production Game Workflows in Unity", techId: "unity-csharp", note: "Prefabs, Rigidbodies, UI Canvas, and audio managers." },
            { step: 5, title: "High-Performance Systems with C++", techId: "cpp", note: "Memory layout, vectors, and frame-budget optimization." }
        ],
        projects: ["2D Platformer with State Machine", "Top-Down Arcade Shooter", "3D Physics Puzzle Prototype"],
        careerGuidance: "Finish small playable games from start to end (menu, audio, pause, win/lose) and publish WebGL builds on itch.io & GitHub."
    }
];

window.TECHSPACE_PROJECTS = [
    {
        id: "proj-portfolio",
        title: "Responsive Developer Portfolio & Theme Engine",
        difficulty: "Beginner",
        category: "Frontend Development",
        techs: ["HTML", "CSS", "JavaScript"],
        description: "Build an accessible personal portfolio with CSS Grid, responsive navigation, dark/light theme persistence, and validated contact form.",
        objectives: [
            "Structure semantic sections (hero, projects, skills, contact).",
            "Implement CSS custom properties for instant light/dark switching.",
            "Persist user theme preference with localStorage."
        ],
        steps: [
            "Create semantic HTML5 landmarks (<header>, <main>, <section>, <footer>).",
            "Style a responsive project grid using CSS Grid repeat(auto-fit, minmax(260px, 1fr)).",
            "Add a JS theme toggle reading and writing localStorage.",
            "Validate form fields and display clear inline feedback."
        ],
        githubUrl: "https://github.com/rohithchettupalli-tech/tech-space",
        demoUrl: "playground.html?template=portfolio"
    },
    {
        id: "proj-python-expense",
        title: "CLI Expense Tracker & JSON Reporter",
        difficulty: "Beginner",
        category: "Programming Languages",
        techs: ["Python", "JSON"],
        description: "Create a command-line personal finance tracker that records expenses, categorizes spending, and generates monthly summaries.",
        objectives: [
            "Use Python dictionaries, lists, and datetime safely.",
            "Persist records in JSON files using with open() and pathlib.",
            "Handle invalid user input gracefully with try/except."
        ],
        steps: [
            "Design an Expense schema (date, category, amount, note).",
            "Build load_expenses() and save_expenses() helpers using json.load/dump.",
            "Implement add, list, filter-by-category, and monthly total commands.",
            "Add unit tests for calculations and edge cases."
        ],
        githubUrl: "https://github.com/rohithchettupalli-tech/tech-space",
        demoUrl: "playground.html?mode=python"
    },
    {
        id: "proj-js-kanban",
        title: "Interactive Kanban Task Board",
        difficulty: "Beginner",
        category: "Frontend Development",
        techs: ["JavaScript", "HTML", "CSS"],
        description: "Build a Trello-style task board supporting To Do, In Progress, and Done columns with drag-and-drop and LocalStorage saving.",
        objectives: [
            "Manage application state cleanly in JavaScript arrays.",
            "Use HTML5 Drag and Drop events and DOM delegation.",
            "Synchronize every state change with LocalStorage."
        ],
        steps: [
            "Render three column containers from a central tasks array.",
            "Attach dragstart, dragover, and drop listeners to cards and columns.",
            "Add search filtering and priority badges.",
            "Save and restore board state on page reload."
        ],
        githubUrl: "https://github.com/rohithchettupalli-tech/tech-space",
        demoUrl: "playground.html?template=kanban"
    },
    {
        id: "proj-sql-library",
        title: "Relational University Library Database",
        difficulty: "Beginner",
        category: "Databases",
        techs: ["SQL", "PostgreSQL"],
        description: "Design a normalized 3NF relational schema for books, students, and loans with analytical SQL queries and indexes.",
        objectives: [
            "Model one-to-many and many-to-many relationships with foreign keys.",
            "Write JOIN, GROUP BY, and window queries for overdue books.",
            "Benchmark query speed with EXPLAIN and B-Tree indexes."
        ],
        steps: [
            "Create books, members, and loans tables with CHECK constraints.",
            "Insert sample seed records covering active and overdue loans.",
            "Write queries for top borrowed genres and overdue alerts.",
            "Add indexes on foreign keys and loan due dates."
        ],
        githubUrl: "https://github.com/rohithchettupalli-tech/tech-space",
        demoUrl: "course.html?id=sql"
    },
    {
        id: "proj-fastapi-auth",
        title: "RESTful Study Notes API with FastAPI",
        difficulty: "Intermediate",
        category: "Backend Development",
        techs: ["Python", "FastAPI", "SQL"],
        description: "Build a high-speed CRUD API with Pydantic validation, SQLite/PostgreSQL persistence, pagination, and OpenAPI docs.",
        objectives: [
            "Define strict request/response schemas with Pydantic v2.",
            "Structure routers, services, and database dependencies cleanly.",
            "Return consistent HTTP status codes and error payloads."
        ],
        steps: [
            "Set up FastAPI app and SQLAlchemy models.",
            "Implement POST /notes, GET /notes?tag=..., PATCH, and DELETE.",
            "Add automatic interactive Swagger docs at /docs.",
            "Write pytest integration tests using TestClient."
        ],
        githubUrl: "https://github.com/rohithchettupalli-tech/tech-space",
        demoUrl: "course.html?id=fastapi"
    },
    {
        id: "proj-react-weather",
        title: "Real-Time Weather & Air Quality Explorer",
        difficulty: "Intermediate",
        category: "Frontend Development",
        techs: ["React.js", "TypeScript", "Tailwind CSS"],
        description: "Build a typed React dashboard consuming live Open-Meteo weather endpoints with debounced city search and 7-day charts.",
        objectives: [
            "Fetch async data cleanly with AbortController and loading/error states.",
            "Type API responses strictly with TypeScript interfaces.",
            "Cache recent city searches in LocalStorage."
        ],
        steps: [
            "Scaffold typed WeatherData interfaces and custom useWeather hook.",
            "Build debounced city autocomplete using geocoding API.",
            "Render hourly forecast cards and error retry UI.",
            "Test responsive layout across mobile and desktop widths."
        ],
        githubUrl: "https://github.com/rohithchettupalli-tech/tech-space",
        demoUrl: "course.html?id=react"
    },
    {
        id: "proj-pandas-eda",
        title: "E-Commerce Sales Exploratory Analysis",
        difficulty: "Intermediate",
        category: "Data Science",
        techs: ["Python", "Pandas", "Matplotlib", "Seaborn"],
        description: "Clean a multi-month retail dataset, handle missing values, compute cohort retention, and visualize revenue drivers.",
        objectives: [
            "Detect and fix duplicate invoices, nulls, and date types.",
            "Aggregate monthly revenue, AOV, and top customer segments.",
            "Create publication-ready Seaborn and Plotly charts."
        ],
        steps: [
            "Load CSV data in Jupyter and inspect dtypes/nulls.",
            "Filter cancellations and compute line_total = qty * unit_price.",
            "Group by month and country to visualize seasonal trends.",
            "Summarize actionable findings in markdown cells."
        ],
        githubUrl: "https://github.com/rohithchettupalli-tech/tech-space",
        demoUrl: "course.html?id=pandas"
    },
    {
        id: "proj-sec-loghunter",
        title: "Automated Linux Auth Log Threat Hunter",
        difficulty: "Intermediate",
        category: "Cybersecurity",
        techs: ["Bash Scripting", "Regular Expressions", "Sigma Rules"],
        description: "Parse SSH authentication logs to detect brute-force spikes, extract offending IPs, and generate portable Sigma alerts.",
        objectives: [
            "Use grep, awk, and regex to extract failed SSH attempts.",
            "Correlate burst thresholds per source IP.",
            "Author a corresponding Sigma detection rule in YAML."
        ],
        steps: [
            "Write a sample auth.log fixture with normal and brute-force lines.",
            "Build a Bash script summarizing top failed IPs and usernames.",
            "Convert the detection logic into a Sigma YAML rule.",
            "Verify zero false positives on clean log samples."
        ],
        githubUrl: "https://github.com/rohithchettupalli-tech/tech-space",
        demoUrl: "course.html?id=yara"
    },
    {
        id: "proj-mern-lms",
        title: "Full-Stack Course & Quiz Portal (MERN)",
        difficulty: "Advanced",
        category: "Full-Stack Development",
        techs: ["React.js", "Node.js", "Express.js", "MongoDB"],
        description: "Architect a full-stack learning platform with JWT authentication, course progress persistence, and quiz scoring.",
        objectives: [
            "Implement secure bcrypt password hashing and HTTP-only JWT cookies.",
            "Model Users, Courses, and Progress collections in MongoDB.",
            "Build protected React routes and optimistic progress toggles."
        ],
        steps: [
            "Set up Express server with Helmet, CORS, and Mongoose schemas.",
            "Build /auth/register, /auth/login, and /progress endpoints.",
            "Connect React frontend context to persistent API state.",
            "Containerize client + server with Docker Compose."
        ],
        githubUrl: "https://github.com/rohithchettupalli-tech/tech-space",
        demoUrl: "course.html?id=mern-fullstack"
    },
    {
        id: "proj-rag-assistant",
        title: "Document Q&A Assistant with RAG & FastAPI",
        difficulty: "Advanced",
        category: "Generative AI",
        techs: ["Python", "Generative AI", "FastAPI", "PyTorch"],
        description: "Build a retrieval-augmented generation service that chunks Markdown/PDF docs, embeds vectors, and cites exact sources.",
        objectives: [
            "Split documents into overlapping semantic chunks.",
            "Compute vector embeddings and cosine similarity top-k retrieval.",
            "Ground LLM answers strictly in retrieved context with citations."
        ],
        steps: [
            "Create an ingestion script chunking docs into 400-token windows.",
            "Store embeddings and metadata in a local vector index.",
            "Build a FastAPI /ask endpoint that retrieves top-3 chunks.",
            "Add prompt guardrails to refuse unsupported claims."
        ],
        githubUrl: "https://github.com/rohithchettupalli-tech/tech-space",
        demoUrl: "course.html?id=generative-ai"
    },
    {
        id: "proj-docker-k8s",
        title: "Containerized Microservice on Kubernetes",
        difficulty: "Advanced",
        category: "Cloud Computing",
        techs: ["Docker", "Kubernetes", "YAML", "HCL"],
        description: "Package a Node/Python API in a multi-stage Docker image and deploy it with Kubernetes Deployments, HPA, and Ingress.",
        objectives: [
            "Minimize container size with Alpine multi-stage Dockerfiles.",
            "Configure liveness/readiness probes and resource limits.",
            "Provision backing cloud storage via Terraform HCL."
        ],
        steps: [
            "Write a non-root multi-stage Dockerfile with healthcheck.",
            "Create deployment.yaml and service.yaml manifests.",
            "Add HorizontalPodAutoscaler for CPU scaling.",
            "Verify rolling updates with zero downtime."
        ],
        githubUrl: "https://github.com/rohithchettupalli-tech/tech-space",
        demoUrl: "course.html?id=kubernetes"
    },
    {
        id: "proj-iot-mqtt",
        title: "ESP32 Temperature Telemetry via MQTT",
        difficulty: "Intermediate",
        category: "Embedded Systems",
        techs: ["MicroPython", "MQTT", "Python"],
        description: "Read DHT22 sensor telemetry on an ESP32 microcontroller with MicroPython and stream JSON readings to an MQTT broker.",
        objectives: [
            "Interface digital sensors using MicroPython machine & dht modules.",
            "Publish lightweight QoS-1 JSON payloads over MQTT.",
            "Subscribe with a Python dashboard logger."
        ],
        steps: [
            "Flash MicroPython firmware and connect Wi-Fi cleanly.",
            "Read sensor temperature/humidity every 5 seconds with retry handling.",
            "Publish JSON payload to topic sensors/lab/env.",
            "Build a Python subscriber storing readings to SQLite."
        ],
        githubUrl: "https://github.com/rohithchettupalli-tech/tech-space",
        demoUrl: "course.html?id=micropython"
    }
];
