window.TECHSPACE_COURSES = window.TECHSPACE_COURSES || {};

Object.assign(window.TECHSPACE_COURSES, {
    nodejs: {
        id: "nodejs",
        title: "Node.js",
        category: "Backend Development",
        difficulty: "Intermediate",
        intro: "Node.js executes JavaScript outside the browser on Chrome's V8 engine, enabling fast non-blocking network servers, APIs, and CLI tools.",
        prerequisites: ["JavaScript fundamentals (functions, promises, async/await)"],
        outcomes: ["Read/write files with fs/promises", "Build HTTP servers with the built-in http module", "Manage npm packages and environment variables safely"],
        modules: [
            {
                title: "1. Node.js Runtime, Modules & File System",
                summary: "Run scripts on the server, use ES modules, and perform non-blocking file I/O.",
                lessons: [
                    {
                        title: "Built-in Modules & fs/promises",
                        overview: "Node.js provides built-in modules like node:fs/promises, node:path, and node:http without external installs.",
                        why: "Async non-blocking I/O lets a single Node server handle thousands of concurrent network connections.",
                        steps: ["Import from 'node:fs/promises' and 'node:path'.", "Use async/await to read and write files.", "Handle missing files cleanly with try/catch."],
                        syntax: "import { readFile, writeFile } from 'node:fs/promises';\nconst text = await readFile('data.txt', 'utf8');",
                        examples: [{
                            title: "Async JSON Config Reader",
                            lang: "JavaScript (Node)",
                            code: "import { readFile, writeFile } from 'node:fs/promises';\n\nconst cfg = { port: 3000, env: 'development' };\nawait writeFile('config.json', JSON.stringify(cfg, null, 2));\nconst loaded = JSON.parse(await readFile('config.json', 'utf8'));\nconsole.log('Server port:', loaded.port);",
                            output: "Server port: 3000",
                            lineByLine: ["node:fs/promises avoids callback pyramids.", "Always pass 'utf8' to get a string instead of a raw Buffer."]
                        }],
                        useCases: ["REST API backends", "Build tools and CLI scripts"],
                        commonErrors: ["Using fs.readFileSync inside an HTTP handler, blocking all other users."],
                        bestPractices: ["Use path.join() instead of string concatenation for cross-platform file paths."],
                        recap: "Node.js pairs JavaScript async/await with built-in OS, file, and HTTP APIs.",
                        practice: "Write a Node script that reads process.env.PORT with a default of 3000.",
                        solution: "const port = Number(process.env.PORT || 3000);\nconsole.log('Listening on', port);"
                    },
                    {
                        title: "Creating an HTTP Server",
                        overview: "The node:http module handles incoming HTTP requests and streams JSON or HTML responses.",
                        why: "Understanding raw req/res streams explains exactly how Express and Fastify work under the hood.",
                        steps: ["Call http.createServer((req, res) => ...).", "Set statusCode and Content-Type header.", "End response with res.end(payload)."],
                        syntax: "import http from 'node:http';\nhttp.createServer((req, res) => res.end('OK')).listen(3000);",
                        examples: [{
                            title: "JSON Healthcheck Server",
                            lang: "JavaScript (Node)",
                            code: "import http from 'node:http';\n\nconst server = http.createServer((req, res) => {\n  if (req.url === '/health') {\n    res.writeHead(200, { 'Content-Type': 'application/json' });\n    return res.end(JSON.stringify({ ok: true }));\n  }\n  res.writeHead(404);\n  res.end('Not found');\n});\n\nserver.listen(3000, () => console.log('Running on :3000'));",
                            output: "Running on :3000 (GET /health returns {\"ok\":true})",
                            lineByLine: ["res.writeHead sets both HTTP status and headers before sending the body."]
                        }],
                        useCases: ["Healthcheck endpoints", "Microservices"],
                        commonErrors: ["Forgetting return before res.end(), causing 'Cannot set headers after they are sent'."],
                        bestPractices: ["Never hardcode secrets—read them from process.env."],
                        recap: "http.createServer routes requests by req.url and req.method.",
                        practice: "Add a /time route returning new Date().toISOString() as JSON.",
                        solution: "if (req.url === '/time') { res.writeHead(200, {'Content-Type':'application/json'}); return res.end(JSON.stringify({ now: new Date().toISOString() })); }"
                    }
                ],
                practicalTask: { title: "CLI Log Summarizer", goal: "Read a log file with fs/promises and count ERROR lines.", steps: ["Read text with readFile.", "Split lines and filter by 'ERROR'."], expected: "Prints total error count." },
                quiz: [{ q: "Which Node module provides promise-based file operations?", options: ["node:fs/promises", "node:browser", "node:dom"], answer: 0, explanation: "node:fs/promises exports async/await file helpers." }]
            }
        ],
        projects: [{
            title: "Static File & JSON API Server",
            difficulty: "Intermediate",
            description: "Build a zero-dependency Node.js server serving JSON data and logging request durations.",
            skills: ["node:http", "node:fs/promises", "Streams"],
            requirements: ["Route /api/items and return 404 for unknown paths.", "Log method, URL, and response time."],
            setup: "Node 18+ with type: module in package.json.",
            plan: ["Create server.js.", "Handle GET /api/items from a JSON file.", "Measure elapsed ms per request."],
            starterCode: "const t0 = performance.now();",
            explanation: "Zero-dependency Node teaches request lifecycles before adding frameworks.",
            expectedResult: "Fast JSON server on localhost:3000.",
            extensions: ["Add gzip compression via node:zlib."]
        }]
    },

    express: {
        id: "express",
        title: "Express.js",
        category: "Backend Development",
        difficulty: "Intermediate",
        intro: "Express.js is the minimalist Node.js web framework for building REST APIs, routing, middleware pipelines, and server-side apps.",
        prerequisites: ["JavaScript & Node.js basics"],
        outcomes: ["Define RESTful GET/POST/PATCH/DELETE routes", "Compose custom middleware and JSON body parsing", "Centralize validation and error handling"],
        modules: [{
            title: "1. Routing, Middleware & REST APIs",
            summary: "Structure clean Express endpoints with middleware and status codes.",
            lessons: [{
                title: "Routes, Params & JSON Middleware",
                overview: "Express matches HTTP method + path and passes (req, res, next) through a middleware chain.",
                why: "Express removes boilerplate header/body parsing so you focus on business logic and clean API contracts.",
                steps: ["Enable express.json().", "Mount routes with app.get(), app.post().", "Read req.params, req.query, and req.body."],
                syntax: "app.use(express.json());\napp.get('/users/:id', (req, res) => res.json({ id: req.params.id }));",
                examples: [{
                    title: "Course CRUD Router",
                    lang: "JavaScript (Express)",
                    code: "import express from 'express';\nconst app = express();\napp.use(express.json());\n\nconst courses = [{ id: 1, title: 'Express API' }];\n\napp.get('/api/courses', (req, res) => res.json(courses));\n\napp.post('/api/courses', (req, res) => {\n  const title = String(req.body.title || '').trim();\n  if (!title) return res.status(400).json({ error: 'Title required' });\n  const item = { id: courses.length + 1, title };\n  courses.push(item);\n  res.status(201).json(item);\n});",
                    output: "POST /api/courses with {\"title\":\"REST\"} returns 201 Created and {\"id\":2,\"title\":\"REST\"}.",
                    lineByLine: ["express.json() populates req.body.", "400 signals invalid input; 201 signals created resource."]
                }],
                useCases: ["REST APIs for React/Mobile apps", "API gateways & auth proxies"],
                commonErrors: ["Forgetting app.use(express.json()), leaving req.body undefined."],
                bestPractices: ["Add a 4-argument error handler (err, req, res, next) at the bottom of your app."],
                recap: "Express routes + middleware turn Node into a clean REST API framework.",
                practice: "Add a DELETE /api/courses/:id route returning 204 or 404.",
                solution: "app.delete('/api/courses/:id', (req, res) => { const i = courses.findIndex(c => c.id == req.params.id); if (i < 0) return res.sendStatus(404); courses.splice(i, 1); res.sendStatus(204); });"
            }],
            practicalTask: { title: "Request Logger Middleware", goal: "Write a middleware logging method, path, and timestamp before calling next().", steps: ["Define function logger(req, res, next).", "Call next() so requests continue."], expected: "Every request logs cleanly." },
            quiz: [{ q: "Which middleware parses incoming JSON bodies in Express?", options: ["express.static()", "express.json()", "express.router()"], answer: 1, explanation: "express.json() parses application/json payloads into req.body." }]
        }],
        projects: [{
            title: "Task Manager REST API",
            difficulty: "Intermediate",
            description: "Build a validated Express REST API with filtering, status updates, and centralized error middleware.",
            skills: ["Express Router", "Middleware", "HTTP Status Codes"],
            requirements: ["CRUD endpoints for /api/tasks.", "Input validation returning 400 on bad payloads."],
            setup: "npm install express cors",
            plan: ["Create routes/tasks.js.", "Add validation middleware.", "Test with curl or fetch."],
            starterCode: "const router = express.Router();",
            explanation: "express.Router() keeps route modules tidy as projects grow.",
            expectedResult: "Clean REST API ready for any frontend.",
            extensions: ["Connect to PostgreSQL or MongoDB."]
        }]
    },

    django: {
        id: "django",
        title: "Django",
        category: "Backend Development",
        difficulty: "Intermediate",
        intro: "Django is Python's batteries-included web framework offering an ORM, built-in admin panel, authentication, migrations, and strong security defaults.",
        prerequisites: ["Python fundamentals (functions, classes, OOP)"],
        outcomes: ["Design database models and run migrations", "Write URL patterns, views, and templates", "Use Django Admin and built-in CSRF/SQLi protections"],
        modules: [{
            title: "1. Models, Views, Templates & Admin",
            summary: "Follow Django's MVT architecture to ship secure web apps fast.",
            lessons: [{
                title: "Models, Migrations & ORM Queries",
                overview: "Django Models are Python classes representing database tables; Django generates SQL migrations automatically.",
                why: "You get parameterized queries, admin CRUD, and schema migrations out of the box.",
                steps: ["Define a Model subclassing models.Model.", "Run python manage.py makemigrations && python manage.py migrate.", "Query with Course.objects.filter(published=True)."],
                syntax: "class Course(models.Model):\n    title = models.CharField(max_length=120)\n    published = models.BooleanField(default=True)",
                examples: [{
                    title: "Django Model & View",
                    lang: "Python (Django)",
                    code: "# models.py\nfrom django.db import models\n\nclass Article(models.Model):\n    title = models.CharField(max_length=200)\n    created_at = models.DateTimeField(auto_now_add=True)\n\n# views.py\nfrom django.http import JsonResponse\n\ndef article_list(request):\n    data = list(Article.objects.values('id', 'title'))\n    return JsonResponse({'articles': data})",
                    output: "GET /articles/ returns {\"articles\": [{\"id\": 1, \"title\": \"Intro to Django\"}]}",
                    lineByLine: ["Article.objects.values(...) queries only needed columns cleanly."]
                }],
                useCases: ["Content portals, edtech platforms, e-commerce backends"],
                commonErrors: ["Editing models.py without running makemigrations & migrate."],
                bestPractices: ["Never commit SECRET_KEY or DEBUG=True in production settings."],
                recap: "Django's ORM and MVT structure speed up secure database-backed development.",
                practice: "Write a Django ORM query returning all courses ordered newest first.",
                solution: "Course.objects.order_by('-created_at')"
            }],
            practicalTask: { title: "Register Model in Django Admin", goal: "Expose your model in admin.py with list_display.", steps: ["Decorate with @admin.register(Article).", "Create superuser and inspect /admin."], expected: "Full CRUD UI generated automatically." },
            quiz: [{ q: "Which two commands apply model changes to your Django database?", options: ["runserver & test", "makemigrations & migrate", "startapp & collectstatic"], answer: 1, explanation: "makemigrations creates migration files; migrate executes them on the DB." }]
        }],
        projects: [{
            title: "Course Directory with Django & Admin",
            difficulty: "Intermediate",
            description: "Build a searchable course catalog with Django ORM, templates, and Admin management.",
            skills: ["Django MVT", "ORM", "Templates", "Admin"],
            requirements: ["Course & Category models with ForeignKey.", "Search filter via request.GET.get('q')."],
            setup: "pip install django && django-admin startproject techportal",
            plan: ["Create courses app.", "Define models and run migrate.", "Render list and detail views."],
            starterCode: "qs = Course.objects.filter(title__icontains=q)",
            explanation: "icontains performs case-insensitive parameterized filtering.",
            expectedResult: "Complete server-rendered course directory.",
            extensions: ["Add Django REST Framework endpoints."]
        }]
    },

    flask: {
        id: "flask",
        title: "Flask",
        category: "Backend Development",
        difficulty: "Beginner",
        intro: "Flask is a lightweight Python micro-framework giving you routing, Jinja2 templates, and request handling with full architectural freedom.",
        prerequisites: ["Python basics (functions, decorators, dicts)"],
        outcomes: ["Define routes and dynamic URL parameters", "Return JSON APIs and Jinja2 HTML pages", "Structure modular apps with Blueprints"],
        modules: [{
            title: "1. Routing, Templates & JSON APIs",
            summary: "Spin up clean Python web apps and APIs in under 20 lines.",
            lessons: [{
                title: "App Setup, @app.route & jsonify",
                overview: "Flask maps URL paths to Python functions using @app.route decorators.",
                why: "Minimal overhead makes Flask ideal for microservices, ML model demos, and small APIs.",
                steps: ["Create app = Flask(__name__).", "Decorate functions with @app.get('/path').", "Return JSON dicts or render_template('page.html')."],
                syntax: "from flask import Flask\napp = Flask(__name__)\n@app.get('/hello/<name>')\ndef hi(name): return {'hello': name}",
                examples: [{
                    title: "Flask Tip Calculator Endpoint",
                    lang: "Python (Flask)",
                    code: "from flask import Flask, request\n\napp = Flask(__name__)\n\n@app.post('/api/total')\ndef calc_total():\n    data = request.get_json(silent=True) or {}\n    price = float(data.get('price', 0))\n    tax = float(data.get('tax', 0.1))\n    return {'total': round(price * (1 + tax), 2)}, 200",
                    output: "POST {\"price\": 100, \"tax\": 0.18} -> {\"total\": 118.0}",
                    lineByLine: ["Returning a Python dict automatically serializes to JSON with application/json."]
                }],
                useCases: ["ML inference endpoints", "Prototypes and internal dashboards"],
                commonErrors: ["Running Flask's built-in dev server in production instead of gunicorn/waitress."],
                bestPractices: ["Use Blueprints to split routes across files cleanly."],
                recap: "Flask keeps routing simple while letting you choose your own database and libraries.",
                practice: "Write a Flask GET route /square/<int:n> returning {'result': n*n}.",
                solution: "@app.get('/square/<int:n>')\ndef sq(n): return {'result': n * n}"
            }],
            practicalTask: { title: "Jinja2 Greeting Page", goal: "Render an HTML template passing a list of courses.", steps: ["Create templates/index.html.", "Loop with {% for c in courses %}."], expected: "Dynamic HTML page served by Flask." },
            quiz: [{ q: "Which template engine ships with Flask?", options: ["Handlebars", "Jinja2", "EJS"], answer: 1, explanation: "Flask integrates Jinja2 for HTML templating." }]
        }],
        projects: [{
            title: "URL Bookmark API with Flask & SQLite",
            difficulty: "Beginner",
            description: "Build a RESTful bookmark manager persisting links in SQLite.",
            skills: ["Flask Routing", "JSON", "sqlite3"],
            requirements: ["GET & POST /bookmarks.", "Validate URL starts with http:// or https://."],
            setup: "pip install flask",
            plan: ["Initialize SQLite table.", "Add POST validation.", "Return 201 JSON on creation."],
            starterCode: "if not url.startswith(('http://', 'https://')): return {'error': 'Invalid URL'}, 400",
            explanation: "Checking URL schemes prevents javascript: injection links.",
            expectedResult: "Clean microservice storing bookmarks.",
            extensions: ["Add HTML frontend via Jinja2."]
        }]
    },

    fastapi: {
        id: "fastapi",
        title: "FastAPI",
        category: "Backend Development",
        difficulty: "Intermediate",
        intro: "FastAPI is a modern, high-performance Python API framework leveraging type hints for automatic data validation and interactive OpenAPI documentation.",
        prerequisites: ["Python functions, dictionaries, and type hints"],
        outcomes: ["Define Pydantic request/response models", "Build async endpoints with automatic Swagger UI at /docs", "Inject shared dependencies cleanly with Depends()"],
        modules: [{
            title: "1. Type-Safe APIs & Pydantic Validation",
            summary: "Turn Python type annotations into validated API schemas automatically.",
            lessons: [{
                title: "Endpoints, Pydantic Models & /docs",
                overview: "FastAPI inspects Python type hints and Pydantic BaseModel classes to validate incoming JSON and generate /docs automatically.",
                why: "Bad payloads fail fast with clear 422 error messages before hitting your business logic or database.",
                steps: ["Define a Pydantic BaseModel for request bodies.", "Decorate async def handlers with @app.post().", "Visit /docs for interactive Swagger testing."],
                syntax: "class Item(BaseModel):\n    name: str\n    price: float\n\n@app.post('/items')\nasync def create(item: Item): return item",
                examples: [{
                    title: "Validated Course Enrollment API",
                    lang: "Python (FastAPI)",
                    code: "from fastapi import FastAPI, HTTPException\nfrom pydantic import BaseModel, Field\n\napp = FastAPI(title='Techspace API')\n\nclass EnrollIn(BaseModel):\n    student: str = Field(min_length=2)\n    course_id: str\n\n@app.post('/enroll', status_code=201)\nasync def enroll(payload: EnrollIn):\n    if payload.course_id == 'blocked':\n        raise HTTPException(status_code=403, detail='Course closed')\n    return {'enrolled': True, 'student': payload.student}",
                    output: "Interactive docs available at /docs; invalid student names return HTTP 422 automatically.",
                    lineByLine: ["Field(min_length=2) enforces length rules automatically.", "HTTPException returns clean JSON error payloads."]
                }],
                useCases: ["AI/LLM inference backends", "High-throughput microservices"],
                commonErrors: ["Running synchronous blocking requests.get() inside an async def route, stalling the event loop."],
                bestPractices: ["Use normal def for blocking I/O or async def with httpx.AsyncClient."],
                recap: "FastAPI combines Python type hints, Pydantic validation, and OpenAPI docs into one fast framework.",
                practice: "Write a Pydantic model UserCreate requiring age >= 13 using Field(ge=13).",
                solution: "class UserCreate(BaseModel):\n    name: str\n    age: int = Field(ge=13)"
            }],
            practicalTask: { title: "Query Filter Endpoint", goal: "Add GET /courses?difficulty=Beginner returning filtered results.", steps: ["Accept optional difficulty: str | None = None.", "Filter list when provided."], expected: "Swagger UI renders dropdown/input automatically." },
            quiz: [{ q: "At which default URL does FastAPI serve interactive Swagger UI?", options: ["/swagger-html", "/docs", "/api-help"], answer: 1, explanation: "FastAPI exposes Swagger UI at /docs and ReDoc at /redoc." }]
        }],
        projects: [{
            title: "AI Prompt History API with FastAPI",
            difficulty: "Intermediate",
            description: "Create a typed FastAPI service storing study prompts and quiz attempts in SQLite.",
            skills: ["FastAPI", "Pydantic", "Async Routes", "OpenAPI"],
            requirements: ["POST /prompts and GET /prompts.", "Strict response_model schemas."],
            setup: "pip install fastapi uvicorn",
            plan: ["Define Pydantic models.", "Implement routes.", "Run uvicorn main:app --reload."],
            starterCode: "uvicorn main:app --reload",
            explanation: "response_model filters out internal fields before sending responses.",
            expectedResult: "Documented, type-safe REST backend.",
            extensions: ["Add API key header dependency via Security/Depends."]
        }]
    },

    graphql: {
        id: "graphql",
        title: "GraphQL",
        category: "Backend Development",
        difficulty: "Intermediate",
        intro: "GraphQL is a strongly typed API query language that lets clients request the exact fields they need in a single request.",
        prerequisites: ["JSON and basic REST API concepts"],
        outcomes: ["Design GraphQL schemas (Types, Queries, Mutations)", "Write resolvers and avoid over-fetching/under-fetching", "Query GraphQL APIs cleanly from clients"],
        modules: [{
            title: "1. Schemas, Queries & Mutations",
            summary: "Define strongly typed graphs of data and fetch exact fields.",
            lessons: [{
                title: "Schema SDL, Queries & Resolvers",
                overview: "A GraphQL schema defines Types and Queries; resolvers are functions that return the data for each field.",
                why: "Mobile and web clients avoid receiving huge unused REST payloads or making 5 chained round-trips.",
                steps: ["Define type Course { id: ID! title: String! }.", "Declare type Query { courses: [Course!]! }.", "Implement resolver functions returning matching data."],
                syntax: "type Query { course(id: ID!): Course }",
                examples: [{
                    title: "Schema & Client Query",
                    lang: "GraphQL",
                    code: "# Schema\ntype Course {\n  id: ID!\n  title: String!\n  difficulty: String!\n}\ntype Query {\n  courses: [Course!]!\n}\n\n# Client Query\nquery {\n  courses {\n    id\n    title\n  }\n}",
                    output: "{ \"data\": { \"courses\": [{ \"id\": \"1\", \"title\": \"GraphQL\" }] } }",
                    lineByLine: ["'!' means non-nullable.", "The client requested only id and title, so difficulty is omitted from the payload."]
                }],
                useCases: ["Complex relational dashboards", "Mobile apps optimizing bandwidth"],
                commonErrors: ["N+1 database queries inside nested field resolvers without DataLoader batching."],
                bestPractices: ["Use DataLoader to batch repeated database lookups in nested resolvers."],
                recap: "GraphQL schemas give clients exact, strongly-typed control over API responses.",
                practice: "Write a GraphQL Mutation signature addCourse(title: String!): Course!.",
                solution: "type Mutation {\n  addCourse(title: String!): Course!\n}"
            }],
            practicalTask: { title: "Design a Blog GraphQL Schema", goal: "Model Author and Post types with a 1-to-many relationship.", steps: ["Add posts: [Post!]! on Author.", "Write a query fetching author name and post titles."], expected: "Single query returns nested data cleanly." },
            quiz: [{ q: "In GraphQL SDL, what does String! mean?", options: ["Deprecated string", "Non-nullable string", "Array of strings"], answer: 1, explanation: "The exclamation mark guarantees the field will never return null." }]
        }],
        projects: [{
            title: "GraphQL Course Catalog Server",
            difficulty: "Intermediate",
            description: "Build a GraphQL endpoint supporting queries and mutations for courses and reviews.",
            skills: ["GraphQL SDL", "Resolvers", "Apollo/Yoga"],
            requirements: ["Query courses by difficulty.", "Mutation to add a review."],
            setup: "npm install graphql graphql-yoga",
            plan: ["Write typeDefs.", "Implement Query and Mutation resolvers.", "Test in GraphiQL."],
            starterCode: "const typeDefs = `type Query { hello: String! }`;",
            explanation: "GraphQL Yoga spins up an interactive GraphiQL explorer automatically.",
            expectedResult: "Interactive GraphQL API.",
            extensions: ["Add DataLoader caching."]
        }]
    },

    "mern-fullstack": {
        id: "mern-fullstack",
        title: "Full-Stack Web (MERN)",
        category: "Full-Stack Development",
        difficulty: "Intermediate",
        intro: "Combine MongoDB, Express.js, React.js, and Node.js into cohesive full-stack JavaScript applications with REST APIs, auth, and persistent storage.",
        prerequisites: ["React.js, Node.js, Express, and basic MongoDB"],
        outcomes: ["Connect React frontend state to Express REST endpoints", "Model MongoDB documents and secure APIs with CORS & JWT", "Structure monorepo client/server folders cleanly"],
        modules: [{
            title: "1. End-to-End Architecture & Data Flow",
            summary: "Trace data from React UI events through Express routes into MongoDB and back.",
            lessons: [{
                title: "Connecting React Fetch to Express + MongoDB",
                overview: "In a MERN stack, React sends JSON requests via fetch(), Express validates and runs Mongoose queries, and returns JSON state.",
                why: "Using JavaScript/TypeScript across client, server, and JSON database models simplifies full-stack development.",
                steps: ["Configure CORS and express.json() on the backend.", "Create REST routes /api/items backed by Mongoose.", "Fetch from React inside useEffect with loading/error handling."],
                syntax: "// Client -> Express -> MongoDB\nfetch('/api/tasks', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ title }) })",
                examples: [{
                    title: "Full-Stack Task Submit Handler",
                    lang: "JavaScript (React + Express)",
                    code: "// React handler\nasync function addTask(title) {\n  const res = await fetch('http://localhost:5000/api/tasks', {\n    method: 'POST',\n    headers: { 'Content-Type': 'application/json' },\n    body: JSON.stringify({ title })\n  });\n  if (!res.ok) throw new Error('Save failed');\n  return res.json();\n}",
                    output: "Persists the new task in MongoDB and returns the created document with _id.",
                    lineByLine: ["Always check res.ok so HTTP 400/500 errors are caught cleanly."]
                }],
                useCases: ["SaaS dashboards", "Social, e-commerce, and EdTech portals"],
                commonErrors: ["Forgetting CORS middleware on Express when React runs on a different port."],
                bestPractices: ["Keep MongoDB URIs and JWT secrets in server .env files, never in React."],
                recap: "MERN unifies UI, API, and database layers around JSON and JavaScript.",
                practice: "List the 4 layers of MERN and the role each plays.",
                solution: "MongoDB (database), Express (API routing), React (UI), Node.js (server runtime)."
            }],
            practicalTask: { title: "Architecture Diagram & API Contract", goal: "Design client/ and server/ folder layout and 4 REST endpoints.", steps: ["List endpoints, request JSON, and status codes.", "Define Mongoose schema."], expected: "Clear full-stack blueprint ready to code." },
            quiz: [{ q: "Which middleware allows a React app on port 5173 to call an Express API on port 5000?", options: ["cors", "helmet", "morgan"], answer: 0, explanation: "CORS sets Access-Control-Allow-Origin headers safely." }]
        }],
        projects: [{
            title: "MERN Study Tracker Portal",
            difficulty: "Advanced",
            description: "Build a full-stack study tracker with Express + MongoDB backend and React + Vite frontend.",
            skills: ["React", "Express", "MongoDB", "CORS", "REST"],
            requirements: ["Create, toggle, and delete study goals.", "Persist across reloads in MongoDB."],
            setup: "client/ (Vite React) + server/ (Express + Mongoose).",
            plan: ["Build Mongoose Goal model.", "Create Express CRUD routes.", "Wire React UI with loading states."],
            starterCode: "const Goal = mongoose.model('Goal', { title: String, done: Boolean });",
            explanation: "Separating client/ and server/ keeps dependencies and deployment clean.",
            expectedResult: "Working full-stack CRUD web application.",
            extensions: ["Add bcrypt + JWT authentication."]
        }]
    },

    json: {
        id: "json",
        title: "JSON",
        category: "Full-Stack Development",
        difficulty: "Beginner",
        intro: "JSON (JavaScript Object Notation) is the universal lightweight text format for REST APIs, configuration files, and data interchange.",
        prerequisites: ["None"],
        outcomes: ["Write valid JSON objects, arrays, and nested structures", "Parse and serialize JSON safely in JavaScript and Python", "Validate JSON against schemas"],
        modules: [{
            title: "1. JSON Syntax Rules & Parsing",
            summary: "Avoid syntax pitfalls and convert between JSON strings and native objects.",
            lessons: [{
                title: "Valid JSON Syntax, Parse & Stringify",
                overview: "JSON supports 6 types: string, number, boolean, null, object ({}), and array ([]). Keys must use double quotes.",
                why: "Almost every web API and config file (package.json, tsconfig.json) uses JSON.",
                steps: ["Use double quotes around all keys and string values.", "Never leave trailing commas or comments in strict JSON.", "Parse with JSON.parse() inside try/catch."],
                syntax: "{\n  \"course\": \"JSON\",\n  \"lessons\": 4,\n  \"free\": true\n}",
                examples: [{
                    title: "Safe Parsing in JS",
                    lang: "JavaScript",
                    code: "const raw = '{\"user\":\"Asha\",\"skills\":[\"HTML\",\"JS\"]}';\ntry {\n  const data = JSON.parse(raw);\n  console.log(data.user, data.skills.join(', '));\n} catch (err) {\n  console.error('Invalid JSON:', err.message);\n}",
                    output: "Asha HTML, JS",
                    lineByLine: ["JSON.parse throws SyntaxError on malformed text, so wrap untrusted input in try/catch."]
                }],
                useCases: ["REST API payloads", "LocalStorage persistence", "package.json configs"],
                commonErrors: ["Using single quotes ('key') or trailing commas, which make JSON invalid."],
                bestPractices: ["Pretty-print config files with JSON.stringify(obj, null, 2)."],
                recap: "Double quotes, no trailing commas, and try/catch parsing keep JSON rock solid.",
                practice: "Fix this broken JSON: {'id': 1, 'tags': ['a',],}",
                solution: "{\"id\": 1, \"tags\": [\"a\"]}"
            }],
            practicalTask: { title: "Student Profile Schema", goal: "Write a valid JSON object describing a student, enrolled courses array, and boolean active status.", steps: ["Include nested objects and arrays.", "Verify with JSON.parse()."], expected: "Parses without SyntaxError." },
            quiz: [{ q: "Which quote style is valid for JSON keys?", options: ["Single quotes 'key'", "Double quotes \"key\"", "Unquoted key"], answer: 1, explanation: "JSON requires double quotes around keys and strings." }]
        }],
        projects: [{
            title: "JSON Config Validator Tool",
            difficulty: "Beginner",
            description: "Build a browser validator checking JSON syntax and pretty-printing valid payloads.",
            skills: ["JSON.parse", "JSON.stringify", "Error Handling"],
            requirements: ["Highlight exact SyntaxError message.", "Format valid JSON with 2-space indent."],
            setup: "Runs directly in Techspace Web Playground.",
            plan: ["Read textarea input.", "Try JSON.parse and stringify(val, null, 2).", "Display clear error banner on catch."],
            starterCode: "const pretty = JSON.stringify(JSON.parse(input), null, 2);",
            explanation: "Zero dependencies needed—browser native JSON handles validation.",
            expectedResult: "Instant JSON formatter and validator.",
            extensions: ["Add key-sorting option."]
        }]
    },

    xml: {
        id: "xml",
        title: "XML",
        category: "Backend Development",
        difficulty: "Beginner",
        intro: "XML (eXtensible Markup Language) is a hierarchical markup format widely used in SOAP APIs, SVG graphics, RSS feeds, Android layouts, and Maven configs.",
        prerequisites: ["Basic tag syntax"],
        outcomes: ["Write well-formed XML with proper prolog, root element, and escaping", "Use attributes vs child elements cleanly", "Parse XML with DOMParser"],
        modules: [{
            title: "1. Well-Formed XML & Parsing",
            summary: "Structure self-describing hierarchical XML documents safely.",
            lessons: [{
                title: "XML Rules, Entities & DOMParser",
                overview: "Every XML document must have a single root element, matching case-sensitive closing tags, and escaped special characters (&lt;, &amp;).",
                why: "Enterprise integrations, SVG icons, pom.xml, and Android XML layouts rely on strict XML parsing.",
                steps: ["Start with <?xml version=\"1.0\" encoding=\"UTF-8\"?>.", "Wrap everything in one root tag.", "Escape <, >, & with &lt;, &gt;, &amp;."],
                syntax: "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<catalog><course id=\"1\">XML</course></catalog>",
                examples: [{
                    title: "Parsing XML in Browser JS",
                    lang: "JavaScript + XML",
                    code: "const xml = `<books><book id=\"101\"><title>Clean Code</title></book></books>`;\nconst doc = new DOMParser().parseFromString(xml, 'application/xml');\nconsole.log(doc.querySelector('book title').textContent);",
                    output: "Clean Code",
                    lineByLine: ["DOMParser converts XML text into a queryable DOM tree."]
                }],
                useCases: ["SVG vector graphics", "RSS/Atom feeds and sitemaps.xml", "Java Maven & Android UI XML"],
                commonErrors: ["Unescaped '&' inside text content causing XML parse failure."],
                bestPractices: ["Use CDATA sections for blocks containing many < or & characters."],
                recap: "XML enforces strict single-root, case-sensitive nesting for structured interchange.",
                practice: "Write a well-formed XML <student> record with <name> and <gpa>.",
                solution: "<?xml version=\"1.0\" encoding=\"UTF-8\"?><student id=\"1\"><name>Asha</name><gpa>9.1</gpa></student>"
            }],
            practicalTask: { title: "Generate a Sitemap XML", goal: "Author a valid sitemap.xml listing 3 site URLs.", steps: ["Use <urlset> root.", "Add <url><loc>...</loc></url> entries."], expected: "Valid XML sitemap." },
            quiz: [{ q: "How many root elements may a well-formed XML document have?", options: ["Exactly one", "Any number", "Two"], answer: 0, explanation: "XML requires a single enclosing root element." }]
        }],
        projects: [{
            title: "RSS Feed Reader Snippet",
            difficulty: "Beginner",
            description: "Parse an XML RSS feed string and render article titles and links in HTML.",
            skills: ["XML", "DOMParser", "querySelectorAll"],
            requirements: ["Extract <item> title and link.", "Render cleanly as an HTML list."],
            setup: "Works in Techspace Web Playground.",
            plan: ["Parse XML string.", "Loop over item nodes.", "Escape text when rendering."],
            starterCode: "const items = [...doc.querySelectorAll('item')];",
            explanation: "DOMParser handles RSS XML natively in browsers.",
            expectedResult: "Readable article feed.",
            extensions: ["Show publication dates formatted nicely."]
        }]
    },

    php: {
        id: "php",
        title: "PHP",
        category: "Backend Development",
        difficulty: "Beginner",
        intro: "PHP powers a vast portion of the web (WordPress, Laravel, Wikipedia). Modern PHP 8.x offers strict types, Composer, and fast server-side rendering.",
        prerequisites: ["HTML basics"],
        outcomes: ["Write modern PHP 8 syntax with typed functions", "Handle forms and JSON safely", "Use PDO prepared statements against SQL injection"],
        modules: [{
            title: "1. Modern PHP 8 Syntax & PDO Security",
            summary: "Write clean, typed PHP scripts and safe database queries.",
            lessons: [{
                title: "Variables, Arrays, Functions & PDO",
                overview: "PHP variables start with $, associative arrays map keys to values, and PDO prepares safe SQL queries.",
                why: "Modern PHP 8+ has strong typing, match expressions, and high performance.",
                steps: ["Start files with <?php declare(strict_types=1);.", "Use htmlspecialchars() whenever echoing user input into HTML.", "Use PDO prepare/execute with ? placeholders for SQL."],
                syntax: "<?php\nfunction greet(string $name): string {\n  return \"Hello, $name\";\n}",
                examples: [{
                    title: "Safe JSON Output & Typed Function",
                    lang: "PHP 8",
                    code: "<?php\ndeclare(strict_types=1);\n\nfunction discount(float $price, float $pct): float {\n    return round($price * (1 - $pct / 100), 2);\n}\n\n$item = ['name' => 'Course', 'final' => discount(100.0, 20.0)];\necho json_encode($item);\n",
                    output: "{\"name\":\"Course\",\"final\":80}",
                    lineByLine: ["declare(strict_types=1) catches type mismatches.", "json_encode serializes associative arrays to JSON."]
                }],
                useCases: ["Laravel web applications", "WordPress plugins and CMS backends"],
                commonErrors: ["Echoing $_POST values directly without htmlspecialchars() (XSS risk)."],
                bestPractices: ["Always use PDO prepared statements instead of string concatenation in SQL."],
                recap: "Modern PHP 8+ combines strict types, Composer packages, and PDO database safety.",
                practice: "Write a PHP function isAdult(int $age): bool.",
                solution: "function isAdult(int $age): bool { return $age >= 18; }"
            }],
            practicalTask: { title: "Contact Form Handler", goal: "Validate POST email and sanitize output in PHP.", steps: ["Use filter_var($email, FILTER_VALIDATE_EMAIL).", "Escape output with htmlspecialchars()."], expected: "Safe validated form response." },
            quiz: [{ q: "Which PHP database abstraction prevents SQL injection via prepared statements?", options: ["eval()", "PDO", "echo"], answer: 1, explanation: "PDO prepared statements separate SQL from user values." }]
        }],
        projects: [{
            title: "PHP + SQLite Guestbook",
            difficulty: "Beginner",
            description: "Build a server-rendered guestbook storing messages in SQLite via PDO with XSS escaping.",
            skills: ["PHP 8", "PDO", "XSS Protection"],
            requirements: ["Form submission + list display.", "htmlspecialchars on every displayed field."],
            setup: "Run php -S localhost:8000.",
            plan: ["Connect PDO('sqlite:db.sqlite').", "Insert via prepare/execute.", "Render escaped list."],
            starterCode: "$pdo = new PDO('sqlite:app.db');",
            explanation: "Built-in SQLite + PHP server makes local testing effortless.",
            expectedResult: "Secure guestbook web app.",
            extensions: ["Add CSRF token check."]
        }]
    },

    ruby: {
        id: "ruby",
        title: "Ruby",
        category: "Programming Languages",
        difficulty: "Beginner",
        intro: "Ruby is an expressive, human-friendly object-oriented language celebrated for developer happiness and the Ruby on Rails web framework.",
        prerequisites: ["None"],
        outcomes: ["Use Ruby blocks, iterators (.map, .select), and symbols", "Define clean classes and modules", "Automate tasks and build Rails-ready logic"],
        modules: [{
            title: "1. Ruby Syntax, Blocks & Enumerables",
            summary: "Write readable Ruby code powered by blocks and Enumerable methods.",
            lessons: [{
                title: "Objects, Symbols & Blocks (.each, .map, .select)",
                overview: "In Ruby, everything—even numbers like 5—is an object, and blocks ({ |x| ... }) make collection processing concise.",
                why: "Ruby's expressive blocks eliminate verbose boilerplate loops.",
                steps: ["Use snake_case for variables and methods.", "Prefer :symbols for immutable hash keys.", "Chain .select and .map with blocks."],
                syntax: "nums = [1, 2, 3, 4]\nevens = nums.select { |n| n.even? }",
                examples: [{
                    title: "Ruby Hash & Enumerable Pipeline",
                    lang: "Ruby",
                    code: "courses = [\n  { name: 'Ruby', hours: 8 },\n  { name: 'Rails', hours: 16 }\n]\ntotal = courses.sum { |c| c[:hours] }\nputs \"Total hours: #{total}\"\nputs courses.map { |c| c[:name].upcase }.join(', ')",
                    output: "Total hours: 24\nRUBY, RAILS",
                    lineByLine: ["#{total} interpolates expressions inside double-quoted strings.", ".sum and .map accept concise blocks."]
                }],
                useCases: ["Ruby on Rails SaaS backends", "DevOps tooling (Chef, Fastlane, Homebrew)"],
                commonErrors: ["Using single quotes 'Hi #{name}' expecting interpolation (only double quotes interpolate)."],
                bestPractices: ["Use predicate methods ending in ? (empty?, even?) for booleans."],
                recap: "Ruby blends pure OOP with clean blocks and expressive string interpolation.",
                practice: "Filter [5, 12, 3, 20] for numbers > 10 and double them.",
                solution: "p [5, 12, 3, 20].select { |n| n > 10 }.map { |n| n * 2 }"
            }],
            practicalTask: { title: "Ruby Grade Classifier", goal: "Write a class Student with a passed? method.", steps: ["Use attr_reader :name, :score.", "Return score >= 60 in passed?."], expected: "Clean idiomatic Ruby class." },
            quiz: [{ q: "Which quotes allow #{expr} string interpolation in Ruby?", options: ["Single quotes", "Double quotes", "Backticks only"], answer: 1, explanation: "Double-quoted strings evaluate #{...} interpolation." }]
        }],
        projects: [{
            title: "CLI Flashcard Quizzer in Ruby",
            difficulty: "Beginner",
            description: "Build an interactive terminal flashcard trainer tracking right/wrong counts.",
            skills: ["Ruby Classes", "Hashes", "Blocks"],
            requirements: ["Shuffle cards with .shuffle.", "Calculate final accuracy %."],
            setup: "Run ruby quiz.rb.",
            plan: ["Store Q&A in array of hashes.", "Loop with .each.", "Print score summary."],
            starterCode: "cards = [{ q: 'Array length method?', a: 'length' }]",
            explanation: "Ruby's Array#shuffle and gets.chomp make CLI tools clean.",
            expectedResult: "Fun terminal quizzer.",
            extensions: ["Load cards from JSON."]
        }]
    },

    elixir: {
        id: "elixir",
        title: "Elixir",
        category: "Backend Development",
        difficulty: "Advanced",
        intro: "Elixir is a functional, concurrent language running on the battle-tested Erlang BEAM VM—ideal for fault-tolerant, real-time distributed systems.",
        prerequisites: ["Basic programming experience in any language"],
        outcomes: ["Use immutable data and pattern matching", "Chain transformations cleanly with the pipe operator |>", "Understand lightweight BEAM processes and supervision"],
        modules: [{
            title: "1. Pattern Matching, Immutability & Pipe Operator",
            summary: "Think functionally with Elixir's match operator (=) and |> pipelines.",
            lessons: [{
                title: "Pattern Matching & The Pipe Operator |>",
                overview: "In Elixir, = is a match operator that binds variables by matching shapes, and |> passes the result of one function as the first argument to the next.",
                why: "Immutability + pattern matching eliminate shared-state bugs in highly concurrent servers.",
                steps: ["Destructure tuples like {:ok, value} = result.", "Chain Enum transformations using |>."],
                syntax: "[1, 2, 3, 4]\n|> Enum.filter(&(rem(&1, 2) == 0))\n|> Enum.map(&(&1 * 10))",
                examples: [{
                    title: "Elixir Pipeline & Pattern Match",
                    lang: "Elixir",
                    code: "defmodule TextStats do\n  def top_words(text) do\n    text\n    |> String.downcase()\n    |> String.split()\n    |> Enum.frequencies()\n  end\nend\n\nIO.inspect(TextStats.top_words(\"Elixir is fast Elixir scales\"))",
                    output: "%{\"elixir\" => 2, \"is\" => 1, \"fast\" => 1, \"scales\" => 1}",
                    lineByLine: ["|> feeds the output of String.downcase directly into String.split."]
                }],
                useCases: ["Real-time chat & Phoenix LiveView apps", "High-uptime telecom and IoT brokers"],
                commonErrors: ["Expecting x = 1; list = [x]; x = 2 to mutate existing lists—data is always immutable."],
                bestPractices: ["Use {:ok, val} / {:error, reason} tuples for clean control flow."],
                recap: "Elixir pairs readable |> pipelines with BEAM fault tolerance.",
                practice: "Use |> to trim '  hello  ' and uppercase it.",
                solution: "\"  hello  \" |> String.trim() |> String.upcase()"
            }],
            practicalTask: { title: "Result Tuple Handler", goal: "Write a case statement handling {:ok, data} and {:error, msg}.", steps: ["Match both tuple shapes.", "Return friendly message strings."], expected: "Handles success and error cleanly." },
            quiz: [{ q: "Where does Elixir's pipe operator |> insert the previous expression's result?", options: ["Last argument", "First argument", "Return value"], answer: 1, explanation: "x |> f(y) becomes f(x, y)." }]
        }],
        projects: [{
            title: "Concurrent Word Counter with Tasks",
            difficulty: "Advanced",
            description: "Spawn concurrent BEAM Tasks with Task.async_stream to count lines across text batches.",
            skills: ["Elixir Modules", "Pipe Operator", "Task.async_stream"],
            requirements: ["Process lists concurrently.", "Aggregate map frequencies."],
            setup: "Run iex or mix new.",
            plan: ["Split text chunks.", "Map over Task.async_stream.", "Merge frequency maps."],
            starterCode: "Task.async_stream(chunks, &TextStats.top_words/1)",
            explanation: "BEAM processes cost just a few KB each, allowing massive concurrency.",
            expectedResult: "Fault-tolerant concurrent aggregator.",
            extensions: ["Add GenServer state cache."]
        }]
    }
});
