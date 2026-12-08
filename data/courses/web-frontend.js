window.TECHSPACE_COURSES = window.TECHSPACE_COURSES || {};

Object.assign(window.TECHSPACE_COURSES, {
    html: {
        id: "html",
        title: "HTML",
        category: "Frontend Development",
        difficulty: "Beginner",
        intro: "HTML (HyperText Markup Language) is the structural backbone of every webpage. Learn semantic elements, links, media, accessible forms, and modern HTML5 document architecture.",
        prerequisites: ["Any modern web browser", "A text editor or the Techspace Coding Playground"],
        outcomes: [
            "Structure clean, valid HTML5 documents with proper landmarks",
            "Build accessible navigation, tables, images, and validated forms",
            "Improve SEO and screen-reader usability with semantic tags"
        ],
        modules: [
            {
                title: "1. HTML Foundations & Document Structure",
                summary: "Understand elements, attributes, DOCTYPE, head metadata, and headings.",
                lessons: [
                    {
                        title: "What is HTML & Anatomy of a Page",
                        overview: "HTML is a markup language that uses tags to give meaning and structure to text, images, links, and interactive controls on the web.",
                        why: "Browsers read HTML to build the Document Object Model (DOM) and accessibility tree; without clean HTML, CSS styling and screen readers break down.",
                        steps: [
                            "Start every file with <!DOCTYPE html> so the browser renders in standards mode.",
                            "Wrap the document in <html lang=\"en\"> for language detection.",
                            "Place page title, charset, and viewport inside <head>.",
                            "Place visible content inside <body>."
                        ],
                        syntax: "<!DOCTYPE html>\n<html lang=\"en\">\n  <head><meta charset=\"UTF-8\"><title>Page</title></head>\n  <body><h1>Hello</h1></body>\n</html>",
                        examples: [{
                            title: "Complete Minimal HTML5 Page",
                            lang: "HTML",
                            code: "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>Techspace Profile</title>\n</head>\n<body>\n  <h1>Asha Rao</h1>\n  <p>Aspiring Full-Stack Engineer building accessible web apps.</p>\n</body>\n</html>",
                            output: "Renders a bold top-level heading 'Asha Rao' above a paragraph, properly scaled on mobile screens.",
                            lineByLine: [
                                "<!DOCTYPE html> tells the browser to use modern HTML5 parsing.",
                                "<meta name=\"viewport\"...> prevents mobile browsers from zooming out desktop-width layouts.",
                                "<h1> defines the main page heading; <p> defines a paragraph."
                            ]
                        }],
                        useCases: ["Landing pages and portfolios", "Email templates and documentation sites", "Web application shells for React/Next.js"],
                        commonErrors: ["Forgetting closing tags like </p> or </h1> causing nested layout bugs.", "Missing viewport meta tag, making pages tiny on smartphones."],
                        bestPractices: ["Use exactly one <h1> per page for clear document hierarchy.", "Always include lang=\"en\" on the <html> element."],
                        recap: "HTML describes what content means using nested opening/closing tags inside <head> and <body>.",
                        practice: "Create an HTML5 document with your name as <h1>, a short bio in <p>, and an <h2> titled 'Skills'.",
                        solution: "<!DOCTYPE html>\n<html lang=\"en\">\n<head><meta charset=\"UTF-8\"><title>Bio</title></head>\n<body>\n  <h1>Ravi</h1>\n  <p>Computer Science student learning web development.</p>\n  <h2>Skills</h2>\n</body>\n</html>"
                    },
                    {
                        title: "Headings, Paragraphs, Lists & Links",
                        overview: "Organize readable content using heading levels h1–h6, ordered/unordered lists, and anchor hyperlinks.",
                        why: "Users scan pages by headings and lists, and hyperlinks connect pages across the web.",
                        steps: [
                            "Use <h1> through <h6> in order without skipping levels.",
                            "Use <ul> for bullet lists and <ol> for numbered steps.",
                            "Use <a href=\"...\"> for navigation links."
                        ],
                        syntax: "<a href=\"https://example.com\" target=\"_blank\" rel=\"noopener noreferrer\">Visit</a>",
                        examples: [{
                            title: "Navigation List & External Link",
                            lang: "HTML",
                            code: "<h2>Learning Checklist</h2>\n<ol>\n  <li>Learn semantic tags</li>\n  <li>Style with CSS</li>\n</ol>\n<p>Read docs on <a href=\"https://developer.mozilla.org\" target=\"_blank\" rel=\"noopener noreferrer\">MDN Web Docs</a>.</p>",
                            output: "Displays a numbered 1-2 list followed by a paragraph with a safe clickable link opening in a new tab.",
                            lineByLine: [
                                "<ol> creates an automatically numbered list with <li> items.",
                                "rel=\"noopener noreferrer\" prevents tab-nabbing security risks when using target=\"_blank\"."
                            ]
                        }],
                        useCases: ["Navigation menus", "Documentation tables of contents", "Step-by-step tutorials"],
                        commonErrors: ["Using <h1>–<h3> solely for font size instead of semantic hierarchy.", "Using generic 'Click here' link text instead of descriptive labels."],
                        bestPractices: ["Write descriptive link text so screen readers know where the link goes."],
                        recap: "Combine headings, lists, and descriptive <a> links to structure readable pages.",
                        practice: "Create an unordered list of 3 websites you use to learn coding with working <a> links.",
                        solution: "<ul>\n  <li><a href=\"https://developer.mozilla.org\">MDN</a></li>\n  <li><a href=\"https://github.com\">GitHub</a></li>\n  <li><a href=\"https://roadmap.sh\">roadmap.sh</a></li>\n</ul>"
                    }
                ],
                practicalTask: {
                    title: "Build a Personal Bio Page",
                    goal: "Combine headings, paragraphs, lists, and links into a valid HTML page.",
                    steps: ["Include <!DOCTYPE html> and viewport meta.", "Add <h1>, bio <p>, <ul> of 3 hobbies, and an email link mailto:."],
                    expected: "A clean, valid single-page HTML bio viewable in any browser."
                },
                quiz: [
                    { q: "Which attribute must accompany target=\"_blank\" for security?", options: ["rel=\"noopener noreferrer\"", "type=\"external\"", "alt=\"blank\""], answer: 0, explanation: "noopener prevents the opened page from accessing window.opener." },
                    { q: "Which element creates an unordered bullet list?", options: ["<ol>", "<ul>", "<dl>"], answer: 1, explanation: "<ul> stands for unordered list." }
                ]
            },
            {
                title: "2. Semantic Landmarks, Media & Accessible Forms",
                summary: "Use header/nav/main/footer landmarks, responsive images, tables, and validated HTML5 forms.",
                lessons: [
                    {
                        title: "Semantic HTML5 Landmarks",
                        overview: "Semantic tags like <header>, <nav>, <main>, <article>, <section>, and <footer> describe the role of each region.",
                        why: "Search engines and assistive screen readers rely on landmarks to jump directly to navigation or main content instead of guessing generic <div> blocks.",
                        steps: [
                            "Wrap top branding and nav in <header> and <nav>.",
                            "Wrap the primary page body in a single <main>.",
                            "Group self-contained posts in <article> and bottom metadata in <footer>."
                        ],
                        syntax: "<header><nav>...</nav></header>\n<main><section>...</section></main>\n<footer>...</footer>",
                        examples: [{
                            title: "Semantic Blog Layout",
                            lang: "HTML",
                            code: "<header>\n  <nav aria-label=\"Main\"><a href=\"#posts\">Posts</a></nav>\n</header>\n<main>\n  <article>\n    <h1>Why Semantics Matter</h1>\n    <p>Screen readers can jump directly to main content.</p>\n  </article>\n</main>\n<footer><p>&copy; 2026 Techspace</p></footer>",
                            output: "Renders an accessible layout where assistive tech identifies banner, navigation, main, and contentinfo landmarks.",
                            lineByLine: ["aria-label=\"Main\" distinguishes multiple <nav> elements.", "<main> marks the unique primary content of the document."]
                        }],
                        useCases: ["Every modern web application layout", "Accessible dashboards and blogs"],
                        commonErrors: ["Using <div> with click handlers instead of <button> or <a>.", "Placing multiple <main> tags visibly on one page."],
                        bestPractices: ["Reserve <div> for purely visual styling wrappers when no semantic tag fits."],
                        recap: "Semantic landmarks improve accessibility, SEO, and code readability at zero runtime cost.",
                        practice: "Refactor a <div>-heavy header/content/footer snippet into <header>, <main>, and <footer>.",
                        solution: "<header><h1>Site</h1></header><main><p>Content</p></main><footer><small>2026</small></footer>"
                    },
                    {
                        title: "Accessible Forms & Native Validation",
                        overview: "HTML forms collect user input using <form>, <label>, <input>, <select>, and built-in validation attributes.",
                        why: "Proper <label for=\"...\"> associations let users click labels to focus inputs and allow screen readers to announce field purposes.",
                        steps: [
                            "Give every input a matching <label for=\"id\">.",
                            "Choose semantic input types: email, number, password, date.",
                            "Add required, minlength, and pattern attributes for instant browser validation."
                        ],
                        syntax: "<label for=\"email\">Email</label>\n<input id=\"email\" type=\"email\" required>",
                        examples: [{
                            title: "Registration Form with Built-In Validation",
                            lang: "HTML",
                            code: "<form action=\"/signup\" method=\"post\">\n  <label for=\"uname\">Username</label>\n  <input id=\"uname\" name=\"username\" type=\"text\" required minlength=\"3\">\n\n  <label for=\"uemail\">Email</label>\n  <input id=\"uemail\" name=\"email\" type=\"email\" required>\n\n  <button type=\"submit\">Create Account</button>\n</form>",
                            output: "Displays labeled inputs that automatically block submission if email format or minlength fails.",
                            lineByLine: ["for=\"uname\" binds the label to id=\"uname\".", "type=\"email\" triggers mobile @ keyboards and format checks."]
                        }],
                        useCases: ["Login/signup screens", "Search toolbars and checkout flows"],
                        commonErrors: ["Using placeholder text instead of a real <label>.", "Forgetting name attributes, causing fields to be omitted on submit."],
                        bestPractices: ["Always pair client-side HTML validation with server-side validation."],
                        recap: "Labels, semantic input types, and validation attributes make forms accessible and reliable.",
                        practice: "Build a contact form with Name (required), Email (type=email), and a Submit button.",
                        solution: "<form><label for=\"n\">Name</label><input id=\"n\" required><label for=\"e\">Email</label><input id=\"e\" type=\"email\" required><button type=\"submit\">Send</button></form>"
                    }
                ],
                practicalTask: {
                    title: "Course Registration Page",
                    goal: "Create a semantic page containing a header, course overview section, and validated registration form.",
                    steps: ["Use <header>, <main>, <section>, and <footer>.", "Include <select> for choosing a track and required email input."],
                    expected: "Form prevents empty submissions and highlights invalid email formats natively."
                },
                quiz: [
                    { q: "Which attribute connects a <label> to an <input>?", options: ["name matching class", "for matching id", "type matching role"], answer: 1, explanation: "The label's 'for' attribute must match the input's 'id'." }
                ]
            }
        ],
        projects: [
            {
                title: "Accessible Multi-Section Portfolio Page",
                difficulty: "Beginner",
                description: "Build a clean semantic HTML5 developer portfolio with navigation landmarks, skills table, project showcase, and contact form.",
                skills: ["Semantic HTML5", "Landmarks", "Tables", "Forms", "Accessibility"],
                requirements: ["Use <header>, <nav>, <main>, <section>, and <footer>.", "Include an accessible <table> of technical skills.", "Include a validated contact form with <label> elements."],
                setup: "Open Techspace Coding Playground (Web mode) or save as index.html.",
                plan: ["Outline document head with title and viewport.", "Build header navigation with anchor links (#about, #projects, #contact).", "Add project <article> cards and a validated <form>."],
                starterCode: "<!DOCTYPE html>\n<html lang=\"en\">\n<head><meta charset=\"UTF-8\"><title>My Portfolio</title></head>\n<body>\n  <header><nav><a href=\"#projects\">Projects</a></nav></header>\n  <main><section id=\"projects\"><h1>Projects</h1></section></main>\n</body>\n</html>",
                explanation: "Anchor links (#projects) match section IDs for instant intra-page navigation, while semantic tags keep the document outline clear.",
                expectedResult: "A valid, zero-CSS-dependency portfolio skeleton scoring 100% on HTML accessibility structure.",
                extensions: ["Add <figure> and <figcaption> for project screenshots.", "Add <details>/<summary> FAQ items."]
            },
            {
                title: "Interactive Course Syllabus & Feedback Portal",
                difficulty: "Intermediate",
                description: "Create a structured multi-table syllabus and feedback survey using fieldsets, legends, datalists, and semantic articles.",
                skills: ["Fieldsets", "Datalist", "Semantic Tables", "ARIA"],
                requirements: ["Group form sections with <fieldset> and <legend>.", "Use <thead>, <tbody>, and scope=\"col\" in schedule tables."],
                setup: "Single HTML file tested in browser + W3C validator.",
                plan: ["Build weekly schedule table with proper <th scope=\"col\"> headers.", "Add grouped feedback form using radio buttons and <datalist>."],
                starterCode: "<table>\n  <thead><tr><th scope=\"col\">Week</th><th scope=\"col\">Topic</th></tr></thead>\n  <tbody><tr><td>1</td><td>Semantic HTML</td></tr></tbody>\n</table>",
                explanation: "Explicit scope attributes help screen readers announce column headers for every data cell.",
                expectedResult: "An accessible academic syllabus and survey ready to style with CSS.",
                extensions: ["Add skip-to-content link at the top of <body>."]
            }
        ]
    },

    css: {
        id: "css",
        title: "CSS",
        category: "Frontend Development",
        difficulty: "Beginner",
        intro: "CSS (Cascading Style Sheets) controls layout, typography, colors, responsive breakpoints, and smooth UI transitions across all screen sizes.",
        prerequisites: ["Basic HTML structure"],
        outcomes: [
            "Master selectors, specificity, and the CSS Box Model",
            "Build responsive layouts with Flexbox, CSS Grid, and media queries",
            "Implement light/dark themes using CSS custom properties"
        ],
        modules: [
            {
                title: "1. Selectors, Specificity & The Box Model",
                summary: "Control how rules cascade and how margin, border, padding, and box-sizing determine element dimensions.",
                lessons: [
                    {
                        title: "The Box Model & box-sizing: border-box",
                        overview: "Every HTML element is a rectangular box made of content, padding, border, and margin.",
                        why: "Without box-sizing: border-box, adding padding or border unexpectedly increases an element's total width and breaks grid alignments.",
                        steps: [
                            "Apply box-sizing: border-box globally using * { box-sizing: border-box; }.",
                            "Use padding for inner spacing inside borders and margin for outer spacing between elements."
                        ],
                        syntax: "*, *::before, *::after { box-sizing: border-box; }\n.card { width: 300px; padding: 20px; border: 1px solid #cbd5e1; }",
                        examples: [{
                            title: "Predictable Card Sizing",
                            lang: "CSS",
                            code: "* { box-sizing: border-box; }\n.card {\n  width: 280px;\n  padding: 24px;\n  border: 2px solid #0284c7;\n  margin: 16px auto;\n  border-radius: 12px;\n}",
                            output: "Card stays exactly 280px wide total instead of expanding to 332px.",
                            lineByLine: ["box-sizing: border-box includes padding and border inside width: 280px.", "margin: 16px auto centers the block horizontally."]
                        }],
                        useCases: ["Every card, button, and form input on the web"],
                        commonErrors: ["Forgetting border-box so two 50%-width columns wrap onto two lines when given padding."],
                        bestPractices: ["Always include * { box-sizing: border-box; } at the top of your stylesheet."],
                        recap: "Content + padding + border + margin form the box model; border-box keeps widths predictable.",
                        practice: "Style a .badge class with 6px 12px padding, 1px solid border, and pill border-radius: 999px.",
                        solution: ".badge { display: inline-block; padding: 6px 12px; border: 1px solid #0284c7; border-radius: 999px; }"
                    },
                    {
                        title: "Flexbox & CSS Grid Layouts",
                        overview: "Flexbox excels at 1D rows or columns (navbars, button groups); CSS Grid excels at 2D card grids and page layouts.",
                        why: "Modern Flexbox and Grid replace fragile float hacks and make responsive design effortless.",
                        steps: [
                            "Use display: flex with justify-content and align-items for navbars and toolbars.",
                            "Use display: grid with repeat(auto-fit, minmax(240px, 1fr)) for responsive card grids."
                        ],
                        syntax: ".grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 20px; }",
                        examples: [{
                            title: "Auto-Responsive Card Grid & Navbar",
                            lang: "CSS",
                            code: ".navbar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 16px;\n}\n.cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 20px;\n}",
                            output: "Navbar items sit cleanly on opposite ends; cards automatically wrap from 4 columns on desktop to 1 column on phones.",
                            lineByLine: ["minmax(220px, 1fr) ensures cards never shrink below 220px and expand equally."]
                        }],
                        useCases: ["Navigation bars", "Dashboard metric cards", "Photo galleries"],
                        commonErrors: ["Applying justify-content to child items instead of the flex container."],
                        bestPractices: ["Use gap instead of margins on individual flex/grid children."],
                        recap: "Use Flexbox for 1D alignment and CSS Grid for 2D responsive grids.",
                        practice: "Write CSS for a 3-column desktop grid that collapses to 1 column below 600px.",
                        solution: ".grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }\n@media (max-width: 600px) { .grid { grid-template-columns: 1fr; } }"
                    }
                ],
                practicalTask: {
                    title: "Responsive Pricing Card Grid",
                    goal: "Build a 3-card layout using Flexbox/Grid and CSS custom properties.",
                    steps: ["Define --primary and --bg variables in :root.", "Lay out 3 cards with CSS Grid and hover elevation."],
                    expected: "Cards align cleanly on desktop and stack vertically on mobile."
                },
                quiz: [
                    { q: "Which CSS property prevents padding from increasing an element's declared width?", options: ["display: flex", "box-sizing: border-box", "overflow: hidden"], answer: 1, explanation: "border-box includes padding and border inside width and height." }
                ]
            },
            {
                title: "2. CSS Variables, Themes & Responsive Queries",
                summary: "Create maintainable design tokens, dark/light themes, and smooth transitions.",
                lessons: [
                    {
                        title: "CSS Custom Properties & Dark Mode",
                        overview: "CSS variables (--name) store reusable colors and spacing in :root and can be overridden under [data-theme='dark'].",
                        why: "Instead of hunting for 50 hardcoded hex colors, changing one variable updates the entire app theme instantly.",
                        steps: [
                            "Declare tokens in :root { --bg: #ffffff; --ink: #0f172a; }.",
                            "Override them in [data-theme='dark'] { --bg: #090d16; --ink: #f8fafc; }.",
                            "Reference tokens with var(--bg) and var(--ink)."
                        ],
                        syntax: ":root { --bg: #fff; }\n[data-theme='dark'] { --bg: #0b0f19; }\nbody { background: var(--bg); }",
                        examples: [{
                            title: "Instant Theme Tokens",
                            lang: "CSS",
                            code: ":root {\n  --surface: #ffffff;\n  --text: #0f172a;\n  --accent: #0284c7;\n}\n[data-theme=\"dark\"] {\n  --surface: #111827;\n  --text: #f1f5f9;\n  --accent: #38bdf8;\n}\n.panel {\n  background: var(--surface);\n  color: var(--text);\n  border-top: 3px solid var(--accent);\n}",
                            output: "Toggling data-theme='dark' on <html> switches panel colors seamlessly.",
                            lineByLine: ["var(--surface) resolves dynamically to whichever theme scope is active."]
                        }],
                        useCases: ["Light/dark theme switches", "Brand design systems"],
                        commonErrors: ["Forgetting the -- prefix on custom properties."],
                        bestPractices: ["Name variables semantically (--surface, --text-muted) rather than by color (--blue)."],
                        recap: "CSS custom properties power clean, instant light and dark modes.",
                        practice: "Define --card-bg and --card-text for both light and dark themes.",
                        solution: ":root{--card-bg:#fff;--card-text:#111}[data-theme='dark']{--card-bg:#111827;--card-text:#f8fafc}"
                    }
                ],
                practicalTask: {
                    title: "Themeable Button System",
                    goal: "Create .btn-primary and .btn-secondary classes driven by CSS variables with hover transitions.",
                    steps: ["Add transition: transform 0.2s, background 0.2s.", "Apply subtle translateY(-2px) on :hover."],
                    expected: "Buttons animate smoothly without layout shift."
                },
                quiz: [
                    { q: "How do you read a CSS custom property named --primary?", options: ["$primary", "var(--primary)", "get(--primary)"], answer: 1, explanation: "var(--primary) retrieves the custom property value." }
                ]
            }
        ],
        projects: [
            {
                title: "Responsive Dashboard UI Layout",
                difficulty: "Beginner",
                description: "Style a modern sidebar + topbar + responsive card grid dashboard using pure CSS Grid, Flexbox, and custom properties.",
                skills: ["CSS Grid", "Flexbox", "Media Queries", "CSS Variables"],
                requirements: ["2-column desktop layout collapsing to 1 column under 768px.", "Light/dark mode variable overrides."],
                setup: "Open Techspace Playground in Web mode.",
                plan: ["Create .app-shell with grid-template-columns: 240px 1fr.", "Collapse sidebar at @media (max-width: 768px).", "Style stat cards with subtle borders and hover states."],
                starterCode: ".shell { display: grid; grid-template-columns: 240px 1fr; min-height: 100vh; }\n@media (max-width: 768px) { .shell { grid-template-columns: 1fr; } }",
                explanation: "CSS Grid area sizing lets major page landmarks adapt cleanly at mobile breakpoints.",
                expectedResult: "A crisp, zero-framework responsive admin layout.",
                extensions: ["Add sticky sidebar scrolling and prefers-reduced-motion support."]
            }
        ]
    },

    typescript: {
        id: "typescript",
        title: "TypeScript",
        category: "Frontend Development",
        difficulty: "Intermediate",
        intro: "TypeScript adds static types on top of JavaScript, catching typos, null bugs, and API contract mismatches in your editor before code ever runs.",
        prerequisites: ["Basic JavaScript (variables, functions, objects, arrays)"],
        outcomes: [
            "Annotate primitives, arrays, unions, interfaces, and function signatures",
            "Build reusable type-safe helpers with Generics and Utility Types",
            "Integrate TypeScript cleanly with React and Node.js projects"
        ],
        modules: [
            {
                title: "1. Type Annotations, Unions & Interfaces",
                summary: "Catch bugs early with static types, union narrowing, and object interfaces.",
                lessons: [
                    {
                        title: "Basic Types, Inference & Union Types",
                        overview: "TypeScript infers types automatically from values and lets you explicitly constrain parameters with annotations and union types (|).",
                        why: "Passing a string where a number is expected or accessing properties on null causes runtime crashes in plain JS; TS flags them immediately.",
                        steps: [
                            "Annotate parameters and return types: function add(a: number, b: number): number.",
                            "Combine allowed types with | (e.g., string | number).",
                            "Narrow unions with typeof or === checks."
                        ],
                        syntax: "let score: number = 95;\ntype ID = string | number;\nfunction formatId(id: ID): string {\n  return typeof id === 'number' ? `#${id}` : id.toUpperCase();\n}",
                        examples: [{
                            title: "Union Narrowing Function",
                            lang: "TypeScript",
                            code: "type Status = \"loading\" | \"success\" | \"error\";\n\nfunction renderBadge(status: Status, count?: number): string {\n  if (status === \"success\") {\n    return `Loaded ${count ?? 0} items`;\n  }\n  return `State: ${status}`;\n}\n\nconsole.log(renderBadge(\"success\", 12));",
                            output: "Loaded 12 items",
                            lineByLine: [
                                "type Status = ... restricts allowed string literals at compile time.",
                                "count?: number marks count as optional (number | undefined).",
                                "count ?? 0 safely falls back to 0 when undefined."
                            ]
                        }],
                        useCases: ["Typing API response states", "Component props validation", "Preventing typo bugs"],
                        commonErrors: ["Using 'any' everywhere, which disables type checking completely."],
                        bestPractices: ["Enable strict: true in tsconfig.json.", "Prefer 'unknown' over 'any' when handling untrusted data."],
                        recap: "TypeScript checks types at compile time and compiles down to clean standard JavaScript.",
                        practice: "Write a union type Role = 'student' | 'mentor' and a function returning permissions for each.",
                        solution: "type Role = 'student' | 'mentor';\nfunction perms(r: Role): string { return r === 'mentor' ? 'edit' : 'read'; }"
                    },
                    {
                        title: "Interfaces & Generics",
                        overview: "Interfaces describe object shapes; Generics (<T>) let functions and components work safely with any type without losing type info.",
                        why: "Without generics, reusable helpers like fetchJson() would return 'any', throwing away autocomplete.",
                        steps: [
                            "Define object contracts with interface Course { id: string; title: string; }.",
                            "Add generic parameter <T> to reusable wrapper functions."
                        ],
                        syntax: "interface ApiResult<T> { ok: boolean; data: T; }",
                        examples: [{
                            title: "Generic First-Item Helper & Interface",
                            lang: "TypeScript",
                            code: "interface Lesson {\n  id: number;\n  title: string;\n  completed: boolean;\n}\n\nfunction firstItem<T>(items: T[]): T | undefined {\n  return items[0];\n}\n\nconst lessons: Lesson[] = [{ id: 1, title: \"Types\", completed: true }];\nconst top = firstItem(lessons);\nconsole.log(top?.title);",
                            output: "Types",
                            lineByLine: [
                                "firstItem<T> preserves the exact element type Lesson | undefined.",
                                "Optional chaining (?.) prevents crashing on an empty array."
                            ]
                        }],
                        useCases: ["Typed fetch wrappers", "React state hooks useState<User | null>(null)"],
                        commonErrors: ["Forgetting that interfaces disappear at runtime—you cannot use instanceof on an interface."],
                        bestPractices: ["Use readonly for properties that should not be mutated."],
                        recap: "Interfaces enforce object shapes; generics preserve type safety across reusable code.",
                        practice: "Create a generic wrap<T>(value: T): { value: T } function.",
                        solution: "function wrap<T>(value: T): { value: T } { return { value }; }"
                    }
                ],
                practicalTask: {
                    title: "Typed Course Store",
                    goal: "Model Course and StudentProgress interfaces and write a pure function calculating completion %.",
                    steps: ["Define interfaces for Course and Progress.", "Write calcPercent(done: number, total: number): number."],
                    expected: "Zero compiler warnings under strict mode."
                },
                quiz: [
                    { q: "Which safer alternative to 'any' forces you to narrow the type before using it?", options: ["object", "unknown", "never"], answer: 1, explanation: "unknown requires type narrowing before accessing properties or calling methods." }
                ]
            }
        ],
        projects: [
            {
                title: "Type-Safe Todo & Filter CLI/Web Module",
                difficulty: "Intermediate",
                description: "Build a strict TypeScript task manager with discriminated union actions and generic storage persistence.",
                skills: ["Interfaces", "Discriminated Unions", "Generics", "Utility Types (Partial, Omit)"],
                requirements: ["Zero 'any' types.", "Use Omit<Task, 'id'> for task creation."],
                setup: "Run npm init -y && npm i -D typescript && npx tsc --init.",
                plan: ["Define Task interface and TaskAction union.", "Implement reducer function switching on action.type.", "Persist typed arrays via generic StorageBox<T>."],
                starterCode: "interface Task { id: number; title: string; done: boolean; }\nfunction createTask(input: Omit<Task, 'id'>): Task {\n  return { id: Date.now(), ...input };\n}",
                explanation: "Omit<Task, 'id'> reuses the Task contract cleanly without duplicating fields.",
                expectedResult: "Strict tsc compilation with full IDE autocomplete.",
                extensions: ["Add Zod runtime schema validation for external JSON."]
            }
        ]
    },

    react: {
        id: "react",
        title: "React.js",
        category: "Frontend Development",
        difficulty: "Intermediate",
        intro: "React.js is the most widely used library for building declarative, component-based user interfaces with hooks, state, and unidirectional data flow.",
        prerequisites: ["HTML, CSS, and modern JavaScript (ES6+, array map/filter, destructuring)"],
        outcomes: [
            "Build reusable JSX components driven by props",
            "Manage interactive UI state with useState and side effects with useEffect",
            "Render dynamic lists cleanly with stable keys and controlled forms"
        ],
        modules: [
            {
                title: "1. Components, JSX, Props & Hooks",
                summary: "Compose UI pieces with JSX, pass read-only props, and manage state with hooks.",
                lessons: [
                    {
                        title: "Functional Components, JSX & Props",
                        overview: "A React component is a JavaScript function returning JSX—a syntax extension that describes UI markup declaratively.",
                        why: "Splitting complex screens into small components makes UI code modular, testable, and reusable.",
                        steps: [
                            "Start component names with a Capital Letter (CourseCard).",
                            "Pass inputs via destructured props: ({ title, level }).",
                            "Use className instead of class, and wrap JS expressions in {}."
                        ],
                        syntax: "function Badge({ label }) {\n  return <span className=\"badge\">{label}</span>;\n}",
                        examples: [{
                            title: "Reusable CourseCard Component",
                            lang: "JSX",
                            code: "function CourseCard({ title, category, onSelect }) {\n  return (\n    <article className=\"card\">\n      <span className=\"tag\">{category}</span>\n      <h3>{title}</h3>\n      <button onClick={() => onSelect(title)}>Open Course</button>\n    </article>\n  );\n}",
                            output: "Renders a self-contained card displaying category, title, and a clickable button.",
                            lineByLine: ["Props flow downward from parent to child and should never be mutated inside the child."]
                        }],
                        useCases: ["UI design systems", "Dashboards, modals, and reusable forms"],
                        commonErrors: ["Mutating props directly instead of lifting state to the parent.", "Returning two adjacent elements without a parent wrapper or <>...</> Fragment."],
                        bestPractices: ["Keep components focused on one responsibility."],
                        recap: "Components accept props and return JSX describing what the UI should look like.",
                        practice: "Write a UserGreeting component taking { name, role } props.",
                        solution: "function UserGreeting({ name, role }) { return <p>Hello {name} ({role})</p>; }"
                    },
                    {
                        title: "useState, Lists & useEffect",
                        overview: "useState stores reactive component state; useEffect synchronizes components with external systems like fetch() or localStorage.",
                        why: "Mutating plain variables does not trigger a re-render—calling the setter from useState tells React to update the DOM efficiently.",
                        steps: [
                            "Initialize state: const [count, setCount] = useState(0).",
                            "Update arrays/objects immutably using spread/filter/map.",
                            "Pass a dependency array [] to useEffect so effects only run when needed."
                        ],
                        syntax: "const [items, setItems] = useState([]);\nuseEffect(() => { /* fetch or sync */ }, []);",
                        examples: [{
                            title: "Searchable Lesson List with useState",
                            lang: "JSX",
                            code: "import { useState } from \"react\";\n\nexport default function LessonFilter({ lessons }) {\n  const [query, setQuery] = useState(\"\");\n  const visible = lessons.filter(l => l.title.toLowerCase().includes(query.toLowerCase()));\n\n  return (\n    <div>\n      <input value={query} onChange={e => setQuery(e.target.value)} placeholder=\"Filter...\" />\n      <ul>\n        {visible.map(item => <li key={item.id}>{item.title}</li>)}\n      </ul>\n    </div>\n  );\n}",
                            output: "Typing in the input immediately filters the rendered list without manual DOM manipulation.",
                            lineByLine: [
                                "visible is derived directly from props + query during render—no duplicate state needed!",
                                "key={item.id} helps React track list items across updates."
                            ]
                        }],
                        useCases: ["Live search filters", "Fetching API data with loading/error states", "Form state management"],
                        commonErrors: ["Using array index as key on reorderable lists.", "Omitting dependencies in useEffect or calling setState unconditionally inside render (infinite loop)."],
                        bestPractices: ["Derive values during render instead of storing redundant state."],
                        recap: "Use useState for minimal UI state, keys for lists, and useEffect for external synchronization.",
                        practice: "Build a ToggleButton component switching between 'Saved' and 'Save' using useState.",
                        solution: "function SaveBtn(){ const [s,setS]=useState(false); return <button onClick={()=>setS(v=>!v)}>{s?'Saved':'Save'}</button>; }"
                    }
                ],
                practicalTask: {
                    title: "Interactive Bookmark Counter",
                    goal: "Build a React list of courses where clicking Bookmark toggles saved state and updates a header badge count.",
                    steps: ["Store savedIds array in parent state.", "Pass isSaved and onToggle props to child cards."],
                    expected: "Bookmark count updates live across components."
                },
                quiz: [
                    { q: "Why should list items in .map() have a unique stable key prop?", options: ["Required for CSS styling", "Helps React identify which items changed, added, or moved", "Improves network speed"], answer: 1, explanation: "Keys let React reconcile list DOM nodes accurately." }
                ]
            }
        ],
        projects: [
            {
                title: "React Movie & Course Watchlist",
                difficulty: "Intermediate",
                description: "Create a React application with search, category filter tabs, LocalStorage persistence, and clean empty states.",
                skills: ["React Hooks", "State Lifting", "LocalStorage", "Conditional Rendering"],
                requirements: ["Filter items by category and search input.", "Persist watchlist in localStorage via useEffect."],
                setup: "npm create vite@latest my-app -- --template react",
                plan: ["Scaffold state in App.jsx.", "Create FilterBar and ItemCard components.", "Sync watchlist changes to localStorage."],
                starterCode: "const [saved, setSaved] = useState(() => JSON.parse(localStorage.getItem('wl') || '[]'));",
                explanation: "Lazy state initialization reads localStorage only once on mount.",
                expectedResult: "Fast, responsive watchlist app surviving page reloads.",
                extensions: ["Add dark mode context provider."]
            }
        ]
    },

    nextjs: {
        id: "nextjs",
        title: "Next.js",
        category: "Full-Stack Development",
        difficulty: "Intermediate",
        intro: "Next.js is a full-stack React framework featuring file-based App Router navigation, Server Components, API route handlers, and SEO-friendly rendering.",
        prerequisites: ["React.js and JavaScript/TypeScript fundamentals"],
        outcomes: [
            "Organize pages and nested layouts with the App Router",
            "Choose cleanly between Server Components and Client Components",
            "Build Route Handlers (/api/*) and dynamic routes ([slug])"
        ],
        modules: [
            {
                title: "1. App Router, Server vs Client Components & APIs",
                summary: "Understand file-system routing, server-first rendering, and backend route handlers.",
                lessons: [
                    {
                        title: "App Router & Server vs Client Components",
                        overview: "In Next.js App Router (app/), folders define URL routes and components are Server Components by default unless marked 'use client'.",
                        why: "Server Components fetch data close to your database without shipping heavy library JS to the user's browser.",
                        steps: [
                            "Create app/page.tsx for '/' and app/courses/[id]/page.tsx for dynamic routes.",
                            "Keep static/data-fetching components on the server.",
                            "Add 'use client' only at the top of files that use onClick, useState, or browser APIs."
                        ],
                        syntax: "// app/courses/[id]/page.tsx\nexport default async function Page({ params }) {\n  const { id } = await params;\n  return <h1>Course: {id}</h1>;\n}",
                        examples: [{
                            title: "Dynamic Route + Client Interactive Button",
                            lang: "TSX",
                            code: "// app/components/BookmarkBtn.tsx\n\"use client\";\nimport { useState } from \"react\";\n\nexport function BookmarkBtn() {\n  const [saved, setSaved] = useState(false);\n  return <button onClick={() => setSaved(!saved)}>{saved ? \"Saved\" : \"Save\"}</button>;\n}",
                            output: "Renders an interactive client button inside a server-rendered course page.",
                            lineByLine: ["'use client' creates a boundary so only BookmarkBtn's JS runs in the browser."]
                        }],
                        useCases: ["SEO-critical SaaS marketing + dashboards", "Full-stack React apps"],
                        commonErrors: ["Using useState inside a Server Component without adding 'use client'."],
                        bestPractices: ["Push 'use client' boundaries as far down the component tree as possible."],
                        recap: "App Router maps folders to routes and keeps components server-rendered by default.",
                        practice: "Identify which needs 'use client': a static footer or an interactive search bar.",
                        solution: "The interactive search bar needs 'use client' for input state; the static footer stays a Server Component."
                    }
                ],
                practicalTask: {
                    title: "Dynamic Blog Route",
                    goal: "Design an app/blog/[slug]/page.tsx route with Next.js Link navigation.",
                    steps: ["Use next/link for client-side transitions.", "Read params.slug cleanly."],
                    expected: "Instant navigation without full browser reloads."
                },
                quiz: [
                    { q: "Which directive enables React hooks like useState in a Next.js App Router file?", options: ["'use server'", "'use client'", "'use browser'"], answer: 1, explanation: "'use client' marks a module as a Client Component." }
                ]
            }
        ],
        projects: [
            {
                title: "Full-Stack Developer Notes App with Route Handlers",
                difficulty: "Intermediate",
                description: "Build a Next.js App Router app with server-rendered note lists and a /api/notes POST endpoint.",
                skills: ["App Router", "Route Handlers", "Server/Client Boundaries"],
                requirements: ["GET & POST /api/notes route handler.", "Dynamic /notes/[id] detail page."],
                setup: "npx create-next-app@latest",
                plan: ["Create app/api/notes/route.ts.", "Build server page listing notes and client form submitting POST requests."],
                starterCode: "import { NextResponse } from 'next/server';\nexport async function GET() { return NextResponse.json([{ id: 1, title: 'Learn Next.js' }]); }",
                explanation: "Route handlers replace separate Express boilerplate for small-to-medium full-stack apps.",
                expectedResult: "SEO-ready pages paired with typed JSON API routes.",
                extensions: ["Connect Route Handlers to PostgreSQL via Prisma."]
            }
        ]
    },

    angular: {
        id: "angular",
        title: "Angular",
        category: "Frontend Development",
        difficulty: "Intermediate",
        intro: "Angular is a batteries-included TypeScript framework by Google featuring standalone components, dependency injection, reactive forms, and RxJS.",
        prerequisites: ["TypeScript & HTML/CSS fundamentals"],
        outcomes: [
            "Build standalone Angular components with templates and signals",
            "Share data cleanly using injectable Services and HttpClient",
            "Validate user input with Reactive Forms"
        ],
        modules: [
            {
                title: "1. Standalone Components, Templates & Services",
                summary: "Structure enterprise Angular apps with TypeScript decorators and dependency injection.",
                lessons: [
                    {
                        title: "Components, Signals & Control Flow",
                        overview: "Angular components pair a TypeScript class decorated with @Component with an HTML template using modern @if/@for control flow.",
                        why: "Strong conventions, built-in routing, DI, and strict typing help large teams scale safely.",
                        steps: [
                            "Decorate the class with @Component({ selector, standalone: true, template }).",
                            "Use signal() for reactive state and @for (item of items; track item.id) in templates."
                        ],
                        syntax: "@Component({ selector: 'app-counter', standalone: true, template: `<button (click)=\"inc()\">{{ count() }}</button>` })",
                        examples: [{
                            title: "Standalone Course Filter Component",
                            lang: "TypeScript",
                            code: "import { Component, signal, computed } from '@angular/core';\n\n@Component({\n  selector: 'app-courses',\n  standalone: true,\n  template: `\n    <p>Total: {{ total() }}</p>\n    @for (c of courses(); track c) {\n      <div>{{ c }}</div>\n    }\n  `\n})\nexport class CoursesComponent {\n  courses = signal(['Angular', 'TypeScript', 'RxJS']);\n  total = computed(() => this.courses().length);\n}",
                            output: "Renders 'Total: 3' followed by Angular, TypeScript, and RxJS.",
                            lineByLine: ["signal() tracks fine-grained reactivity; computed() recalculates automatically."]
                        }],
                        useCases: ["Enterprise banking/healthcare portals", "Large multi-team admin apps"],
                        commonErrors: ["Forgetting track in @for loops, which hurts DOM diffing performance."],
                        bestPractices: ["Use standalone components and signals in modern Angular 17+."],
                        recap: "Angular combines TypeScript classes, templates, signals, and DI into one cohesive framework.",
                        practice: "Write a computed signal doubling a count signal.",
                        solution: "count = signal(3); doubled = computed(() => this.count() * 2);"
                    }
                ],
                practicalTask: {
                    title: "Injected Data Service",
                    goal: "Create an @Injectable({ providedIn: 'root' }) CourseService and inject it with inject().",
                    steps: ["Define CourseService returning a typed list.", "Use private svc = inject(CourseService) in your component."],
                    expected: "Component renders service data cleanly."
                },
                quiz: [
                    { q: "Which decorator marks a TypeScript class as a singleton service in Angular?", options: ["@Component", "@Injectable", "@Directive"], answer: 1, explanation: "@Injectable({ providedIn: 'root' }) registers the service with root DI." }
                ]
            }
        ],
        projects: [
            {
                title: "Student Portal with Angular Reactive Forms",
                difficulty: "Intermediate",
                description: "Build a multi-view Angular portal with FormBuilder validation and an injectable state service.",
                skills: ["Standalone Components", "Signals", "ReactiveFormsModule", "DI"],
                requirements: ["Validated registration form with Validators.required and email.", "Shared CourseService."],
                setup: "npm i -g @angular/cli && ng new portal",
                plan: ["Generate service and components.", "Bind [formGroup] and display inline validation errors."],
                starterCode: "form = this.fb.group({ name: ['', Validators.required] });",
                explanation: "Reactive forms keep validation testable in TypeScript rather than buried in HTML.",
                expectedResult: "Enterprise-grade validated student portal.",
                extensions: ["Add Angular Router guards."]
            }
        ]
    },

    vue: {
        id: "vue",
        title: "Vue.js",
        category: "Frontend Development",
        difficulty: "Intermediate",
        intro: "Vue.js is a progressive, approachable framework featuring Single-File Components, intuitive template directives, and the Composition API.",
        prerequisites: ["HTML, CSS, and JavaScript fundamentals"],
        outcomes: [
            "Build reactive UIs with <script setup>, ref, and computed",
            "Use v-model, v-for, and v-if cleanly in templates",
            "Compose reusable logic with Vue composables"
        ],
        modules: [
            {
                title: "1. Composition API & Directives",
                summary: "Master ref(), computed(), v-model two-way binding, and list rendering.",
                lessons: [
                    {
                        title: "<script setup>, ref() & Directives",
                        overview: "Vue Single-File Components (.vue) keep template, logic (<script setup>), and scoped CSS in one cohesive file.",
                        why: "Vue's gentle learning curve and built-in directives (v-model, v-for) make building interactive forms fast and clear.",
                        steps: [
                            "Wrap reactive primitives in ref(initialValue).",
                            "Bind inputs with v-model and events with @click.",
                            "Render arrays using v-for=\"item in items\" :key=\"item.id\"."
                        ],
                        syntax: "<script setup>\nimport { ref } from 'vue';\nconst name = ref('');\n</script>\n<template><input v-model=\"name\"><p>{{ name }}</p></template>",
                        examples: [{
                            title: "Live Task Filter in Vue 3",
                            lang: "Vue",
                            code: "<script setup>\nimport { ref, computed } from 'vue';\nconst query = ref('');\nconst topics = ref(['Directives', 'Computed', 'Composables']);\nconst filtered = computed(() =>\n  topics.value.filter(t => t.toLowerCase().includes(query.value.toLowerCase()))\n);\n</script>\n\n<template>\n  <input v-model=\"query\" placeholder=\"Search Vue topics\" />\n  <ul>\n    <li v-for=\"t in filtered\" :key=\"t\">{{ t }}</li>\n  </ul>\n</template>",
                            output: "Typing in the input immediately updates the filtered <ul> list.",
                            lineByLine: ["Inside <script setup> you access ref.value, while inside <template> Vue unwraps refs automatically."]
                        }],
                        useCases: ["Interactive SaaS widgets", "Single-page web apps"],
                        commonErrors: ["Forgetting .value when reading/writing a ref() inside <script setup>."],
                        bestPractices: ["Use computed() for derived lists instead of watchers."],
                        recap: "Composition API with ref(), computed(), and directives makes Vue templates expressive and concise.",
                        practice: "Create a counter using ref(0) and @click='count++'.",
                        solution: "<script setup>import { ref } from 'vue'; const count = ref(0);</script><template><button @click=\"count++\">{{ count }}</button></template>"
                    }
                ],
                practicalTask: {
                    title: "Composable Theme Toggle",
                    goal: "Extract dark/light mode logic into a reusable useTheme() composable.",
                    steps: ["Create composables/useTheme.js exporting theme ref and toggle function.", "Import into App.vue."],
                    expected: "Reusable reactive theme state across components."
                },
                quiz: [
                    { q: "Which directive creates two-way data binding on form inputs in Vue?", options: ["v-bind", "v-model", "v-for"], answer: 1, explanation: "v-model syncs input value with reactive state." }
                ]
            }
        ],
        projects: [
            {
                title: "Vue 3 Study Planner",
                difficulty: "Intermediate",
                description: "Create a Vue 3 planner using Single-File Components, v-model forms, computed progress stats, and LocalStorage watchEffect.",
                skills: ["Vue 3 Composition API", "Directives", "watchEffect"],
                requirements: ["Add, toggle, and delete study tasks.", "Display % completed via computed()."],
                setup: "npm create vue@latest",
                plan: ["Create TaskList component.", "Persist tasks using watchEffect(() => localStorage.setItem(...))."],
                starterCode: "const pct = computed(() => tasks.value.length ? Math.round(done.value / tasks.value.length * 100) : 0);",
                explanation: "computed() caches results until underlying reactive dependencies change.",
                expectedResult: "Smooth reactive study tracker.",
                extensions: ["Add Pinia state store and Vue Router."]
            }
        ]
    },

    tailwind: {
        id: "tailwind",
        title: "Tailwind CSS",
        category: "Frontend Development",
        difficulty: "Beginner",
        intro: "Tailwind CSS is a utility-first CSS framework that lets you design responsive, consistent interfaces directly in markup without leaving HTML.",
        prerequisites: ["Basic HTML and CSS box model knowledge"],
        outcomes: [
            "Style layouts rapidly using spacing, typography, flex, and grid utilities",
            "Build mobile-first responsive designs with sm:, md:, lg: prefixes",
            "Support dark mode cleanly using dark: variants"
        ],
        modules: [
            {
                title: "1. Utility-First Styling & Responsive Prefixes",
                summary: "Replace repetitive custom CSS boilerplate with composable utility classes.",
                lessons: [
                    {
                        title: "Spacing, Flex/Grid & Responsive Prefixes",
                        overview: "Tailwind provides single-purpose classes like p-6 (padding 1.5rem), rounded-xl, flex, and md:grid-cols-3.",
                        why: "You never invent arbitrary class names or fight dead CSS files—styles stay co-located with components.",
                        steps: [
                            "Compose layout with flex, items-center, justify-between, gap-4.",
                            "Prefix utilities with md: or lg: for larger breakpoints (mobile-first).",
                            "Add hover: and dark: prefixes for states and dark mode."
                        ],
                        syntax: "<div class=\"grid grid-cols-1 md:grid-cols-3 gap-6 p-6\">...</div>",
                        examples: [{
                            title: "Responsive Course Card in Tailwind",
                            lang: "HTML",
                            code: "<article class=\"rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-sky-500 dark:border-slate-800 dark:bg-slate-900\">\n  <span class=\"inline-block rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-700\">Beginner</span>\n  <h3 class=\"mt-3 text-lg font-bold text-slate-900 dark:text-white\">Tailwind CSS</h3>\n  <p class=\"mt-2 text-sm text-slate-600 dark:text-slate-300\">Style modern responsive interfaces fast.</p>\n</article>",
                            output: "Renders a polished card with smooth hover lift and automatic dark-mode palette.",
                            lineByLine: ["Unprefixed classes apply to mobile first; hover: and dark: apply conditionally."]
                        }],
                        useCases: ["React, Next.js, and Vue component libraries", "Rapid prototyping"],
                        commonErrors: ["Building dynamic class strings like `bg-${color}-500` which Tailwind's purge scanner cannot detect."],
                        bestPractices: ["Always write complete class names statically so Tailwind includes them in the final CSS build."],
                        recap: "Tailwind utilities compose responsive, dark-mode-ready UIs without leaving your markup.",
                        practice: "Write Tailwind classes for a centered button with sky-600 background, white bold text, and rounded-lg corners.",
                        solution: "class=\"rounded-lg bg-sky-600 px-5 py-2.5 font-semibold text-white hover:bg-sky-700\""
                    }
                ],
                practicalTask: {
                    title: "Utility-Styled Hero Banner",
                    goal: "Create a centered hero section with gradient heading and two responsive buttons.",
                    steps: ["Use max-w-4xl mx-auto text-center px-6 py-20.", "Stack buttons vertically on mobile and horizontally on sm:flex-row."],
                    expected: "Clean responsive hero adapting seamlessly at 640px+."
                },
                quiz: [
                    { q: "In Tailwind, what does md:grid-cols-3 mean?", options: ["3 columns only on mobile", "3 columns starting at medium screens and up", "3 columns max"], answer: 1, explanation: "Tailwind uses mobile-first min-width breakpoints." }
                ]
            }
        ],
        projects: [
            {
                title: "SaaS Landing Page with Tailwind",
                difficulty: "Beginner",
                description: "Design a responsive SaaS homepage with navbar, feature grid, pricing tiers, and dark-mode variants.",
                skills: ["Utility Classes", "Responsive Breakpoints", "Dark Mode"],
                requirements: ["Mobile-first 1 -> 3 column feature grid.", "Consistent spacing scale."],
                setup: "Include Tailwind Play CDN or Vite + Tailwind v4.",
                plan: ["Build sticky header.", "Create hero + 3-column pricing grid.", "Add dark: utilities across cards."],
                starterCode: "<section class=\"mx-auto max-w-6xl px-4 py-16 grid gap-6 md:grid-cols-3\"></section>",
                explanation: "Consistent numeric spacing scales (p-4, p-6, gap-6) keep visual rhythm uniform.",
                expectedResult: "Production-quality landing page built rapidly.",
                extensions: ["Extract reusable React/Vue card components."]
            }
        ]
    },

    bootstrap: {
        id: "bootstrap",
        title: "Bootstrap",
        category: "Frontend Development",
        difficulty: "Beginner",
        intro: "Bootstrap provides a battle-tested 12-column responsive grid and pre-styled accessible UI components (navbars, modals, cards, alerts).",
        prerequisites: ["Basic HTML and CSS"],
        outcomes: [
            "Lay out responsive pages with container, row, and col-* classes",
            "Use built-in Bootstrap components (Navbar, Card, Modal, Forms)",
            "Customize spacing and colors using utility classes"
        ],
        modules: [
            {
                title: "1. 12-Column Grid & Components",
                summary: "Structure responsive layouts and interactive UI components rapidly.",
                lessons: [
                    {
                        title: "Container, Row, Columns & Cards",
                        overview: "Bootstrap divides every row into 12 virtual columns so col-md-4 creates three equal columns on medium+ viewports.",
                        why: "Teams use Bootstrap to ship consistent internal dashboards and college/hackathon portals quickly.",
                        steps: [
                            "Wrap grids in .container > .row.",
                            "Assign column widths like col-12 col-md-6 col-lg-4.",
                            "Combine with g-4 for consistent grid gutters."
                        ],
                        syntax: "<div class=\"container\"><div class=\"row g-4\"><div class=\"col-md-4\">Card</div></div></div>",
                        examples: [{
                            title: "Responsive 3-Card Row",
                            lang: "HTML",
                            code: "<div class=\"container py-4\">\n  <div class=\"row g-3\">\n    <div class=\"col-12 col-md-4\">\n      <div class=\"card p-3 h-100\">\n        <h5 class=\"card-title\">Course 1</h5>\n        <p class=\"card-text\">Learn Bootstrap Grid.</p>\n      </div>\n    </div>\n  </div>\n</div>",
                            output: "Displays 1 column on phones and 3 equal-height cards per row on tablets/desktops.",
                            lineByLine: ["h-100 stretches cards in the same row to equal height."]
                        }],
                        useCases: ["Admin panels", "Rapid MVPs and hackathons"],
                        commonErrors: ["Placing .col-* directly inside .container without a .row wrapper."],
                        bestPractices: ["Include Bootstrap's bundle JS only when using interactive dropdowns/modals."],
                        recap: "Bootstrap's container -> row -> col-12/col-md-* hierarchy handles responsive grids cleanly.",
                        practice: "Create a 2-column desktop / 1-column mobile layout using Bootstrap grid classes.",
                        solution: "<div class=\"row g-3\"><div class=\"col-12 col-md-6\">Left</div><div class=\"col-12 col-md-6\">Right</div></div>"
                    }
                ],
                practicalTask: {
                    title: "Bootstrap Navbar & Form",
                    goal: "Build a collapsible responsive navbar and a Bootstrap-styled login card.",
                    steps: ["Use navbar-expand-lg and navbar-toggler.", "Style inputs with form-control and form-label."],
                    expected: "Clean responsive navbar collapsing on mobile."
                },
                quiz: [
                    { q: "How many columns make up one Bootstrap grid row?", options: ["10", "12", "16"], answer: 1, explanation: "Bootstrap uses a 12-column grid system." }
                ]
            }
        ],
        projects: [
            {
                title: "Student Event Portal with Bootstrap 5",
                difficulty: "Beginner",
                description: "Create an event schedule and registration portal using Bootstrap Navbar, Cards, Accordion, and Modal.",
                skills: ["12-Column Grid", "Bootstrap Components", "Form Validation"],
                requirements: ["Collapsible mobile navbar.", "3-column card grid on desktop."],
                setup: "Link Bootstrap 5 CSS and JS bundle CDN in HTML.",
                plan: ["Add responsive navbar.", "Render event cards in row g-4.", "Attach modal registration form."],
                starterCode: "<div class=\"container py-5\"><div class=\"row g-4\"></div></div>",
                explanation: "Utility classes like py-5 and g-4 reduce custom CSS overhead.",
                expectedResult: "Polished responsive event site.",
                extensions: ["Customize $primary via Sass."]
            }
        ]
    }
});
