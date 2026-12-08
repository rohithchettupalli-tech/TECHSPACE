window.TECHSPACE_COURSES = window.TECHSPACE_COURSES || {};

Object.assign(window.TECHSPACE_COURSES, {
    sql: {
        id: "sql",
        title: "SQL",
        category: "Databases",
        difficulty: "Beginner",
        intro: "SQL (Structured Query Language) is the universal language for modeling, querying, joining, and aggregating data in relational databases.",
        prerequisites: ["None"],
        outcomes: [
            "Design normalized tables with PRIMARY KEY and FOREIGN KEY constraints",
            "Write SELECT, WHERE, JOIN, GROUP BY, HAVING, and CTE queries",
            "Prevent SQL injection with parameterized queries and speed up reads with indexes"
        ],
        modules: [
            {
                title: "1. Tables, Filtering & Joins",
                summary: "Create schemas and query data cleanly across multiple tables.",
                lessons: [
                    {
                        title: "SELECT, WHERE, ORDER BY & Aggregates",
                        overview: "SQL queries declare WHAT data you want; the query planner determines HOW to scan indexes and rows efficiently.",
                        why: "Every backend engineer and data analyst relies on SQL to retrieve accurate filtered slices from millions of rows.",
                        steps: ["Select explicit column names instead of SELECT *.", "Filter rows with WHERE before grouping.", "Filter grouped aggregates with HAVING."],
                        syntax: "SELECT dept, COUNT(*), AVG(marks)\nFROM students\nWHERE active = 1\nGROUP BY dept\nHAVING COUNT(*) >= 2;",
                        examples: [{
                            title: "Student Analytics Query",
                            lang: "SQL",
                            code: "CREATE TABLE students (id INT PRIMARY KEY, name TEXT NOT NULL, track TEXT, score INT);\nINSERT INTO students VALUES (1, 'Asha', 'AI', 92), (2, 'Ravi', 'Web', 78), (3, 'Meera', 'AI', 88);\n\nSELECT track, COUNT(*) AS learners, ROUND(AVG(score), 1) AS avg_score\nFROM students\nGROUP BY track\nORDER BY avg_score DESC;",
                            output: "track | learners | avg_score\nAI    | 2        | 90.0\nWeb   | 1        | 78.0",
                            lineByLine: ["GROUP BY collapses rows sharing the same track.", "ORDER BY avg_score DESC puts highest-performing tracks first."]
                        }],
                        useCases: ["Application backends", "Business intelligence dashboards", "Financial reporting"],
                        commonErrors: ["Using WHERE COUNT(*) > 1 instead of HAVING COUNT(*) > 1."],
                        bestPractices: ["Always wrap mutations in transactions and parameterize external inputs."],
                        recap: "WHERE filters individual rows; GROUP BY + HAVING aggregate and filter groups.",
                        practice: "Write a SQL query selecting names of students with score BETWEEN 80 AND 95.",
                        solution: "SELECT name FROM students WHERE score BETWEEN 80 AND 95;"
                    },
                    {
                        title: "INNER JOIN, LEFT JOIN & Foreign Keys",
                        overview: "Relational databases split entities into separate tables linked by keys so facts are stored once without duplication.",
                        why: "INNER JOIN keeps only matching pairs; LEFT JOIN preserves every left-table row even if no match exists on the right.",
                        steps: ["Link child.parent_id REFERENCES parent(id).", "Use table aliases (s, e) for readability.", "Always specify explicit ON join conditions."],
                        syntax: "SELECT s.name, c.title FROM students s LEFT JOIN enrollments e ON e.student_id = s.id LEFT JOIN courses c ON c.id = e.course_id;",
                        examples: [{
                            title: "Finding Students Without Enrollments via LEFT JOIN",
                            lang: "SQL",
                            code: "SELECT s.name\nFROM students s\nLEFT JOIN enrollments e ON e.student_id = s.id\nWHERE e.id IS NULL;",
                            output: "Returns every student who has not enrolled in any course yet.",
                            lineByLine: ["LEFT JOIN fills unmatched right columns with NULL, which WHERE e.id IS NULL detects."]
                        }],
                        useCases: ["E-commerce orders + items", "User permissions & roles"],
                        commonErrors: ["Omitting the ON clause, accidentally creating a huge Cartesian CROSS JOIN."],
                        bestPractices: ["Index foreign key columns for fast join lookups."],
                        recap: "JOINs recombine normalized tables accurately using primary/foreign keys.",
                        practice: "How does INNER JOIN differ from LEFT JOIN?",
                        solution: "INNER JOIN drops unmatched rows; LEFT JOIN keeps all rows from the left table with NULLs on missing right matches."
                    }
                ],
                practicalTask: { title: "Library Schema & Top Borrowers", goal: "Write CREATE TABLE for books, members, loans and query top 3 borrowers.", steps: ["Add FOREIGN KEY references.", "JOIN and GROUP BY member_id."], expected: "Sorted top-3 reader table." },
                quiz: [{ q: "Which SQL clause filters groups AFTER aggregation?", options: ["WHERE", "HAVING", "ORDER BY"], answer: 1, explanation: "WHERE filters rows before grouping; HAVING filters groups after GROUP BY." }]
            }
        ],
        projects: [{
            title: "University Course & Enrollment SQL Database",
            difficulty: "Beginner",
            description: "Design a 3-table schema (students, courses, enrollments) with constraints, indexes, and analytical reporting queries.",
            skills: ["SQL DDL", "JOINs", "GROUP BY", "Indexes"],
            requirements: ["Prevent duplicate enrollments with UNIQUE(student_id, course_id).", "Query course completion rates."],
            setup: "SQLite CLI (sqlite3) or PostgreSQL.",
            plan: ["Create schema.", "Seed 10 rows.", "Write 5 reporting queries."],
            starterCode: "CREATE TABLE enrollments (id INT PRIMARY KEY, student_id INT, course_id INT, UNIQUE(student_id, course_id));",
            explanation: "Composite UNIQUE constraints enforce business rules directly inside the database.",
            expectedResult: "Normalized relational schema + analytic queries.",
            extensions: ["Add a CTE calculating rank per track using RANK() OVER (...)."]
        }]
    },

    mongodb: {
        id: "mongodb",
        title: "MongoDB",
        category: "Databases",
        difficulty: "Beginner",
        intro: "MongoDB is a leading NoSQL document database storing JSON-like BSON records in flexible collections—ideal for evolving schemas and Node/Python apps.",
        prerequisites: ["JSON basics"],
        outcomes: ["Perform CRUD with insertOne, find, updateOne, and deleteOne", "Filter and project fields cleanly using query operators ($gt, $in)", "Summarize documents with Aggregation Pipelines ($match, $group)"],
        modules: [{
            title: "1. Documents, CRUD & Aggregation Pipelines",
            summary: "Store, query, index, and aggregate flexible JSON documents.",
            lessons: [{
                title: "CRUD Queries & Aggregation Pipeline",
                overview: "Each document is a self-contained JSON-like object with an automatic _id; aggregation stages ($match, $group, $sort) process documents like an assembly line.",
                why: "Hierarchical objects (a post with tags, or an order with line items) fit naturally in a single document without multi-table joins.",
                steps: ["Use $set in updateOne so you don't overwrite the whole document.", "Create indexes on frequently filtered fields.", "Filter early with $match at the start of aggregation pipelines."],
                syntax: "db.courses.updateOne({ _id: 1 }, { $set: { active: true } })",
                examples: [{
                    title: "Aggregation Pipeline: Courses per Category",
                    lang: "MongoDB Shell (mongosh)",
                    code: "db.courses.insertMany([\n  { title: 'MongoDB', category: 'Databases', hours: 6 },\n  { title: 'SQL', category: 'Databases', hours: 10 },\n  { title: 'Docker', category: 'DevOps', hours: 8 }\n]);\n\ndb.courses.aggregate([\n  { $match: { hours: { $gte: 6 } } },\n  { $group: { _id: '$category', totalHours: { $sum: '$hours' }, count: { $sum: 1 } } },\n  { $sort: { totalHours: -1 } }\n]);",
                    output: "[ { _id: 'Databases', totalHours: 16, count: 2 }, { _id: 'DevOps', totalHours: 8, count: 1 } ]",
                    lineByLine: ["$match filters first so fewer documents enter $group.", "$sum: 1 counts documents per group."]
                }],
                useCases: ["Content management & catalogs", "IoT event streams", "MERN stack apps"],
                commonErrors: ["Calling updateOne(filter, { name: 'New' }) without $set, which fails or replaces the entire document."],
                bestPractices: ["Embed bounded sub-data (like 3 tags), reference unbounded collections (like 100k comments)."],
                recap: "MongoDB pairs flexible BSON documents with $set updates and staged aggregation pipelines.",
                practice: "Write a MongoDB find() query matching courses with hours > 5, returning only title.",
                solution: "db.courses.find({ hours: { $gt: 5 } }, { title: 1, _id: 0 })"
            }],
            practicalTask: { title: "Create Compound Index", goal: "Index { category: 1, hours: -1 } and inspect .explain('executionStats').", steps: ["Run db.courses.createIndex({ category: 1, hours: -1 }).", "Verify IXSCAN vs COLLSCAN."], expected: "Query switches from full collection scan to IXSCAN." },
            quiz: [{ q: "Which update operator modifies specific fields without wiping untouched fields?", options: ["$replace", "$set", "$pushAll"], answer: 1, explanation: "$set updates only the listed fields." }]
        }],
        projects: [{
            title: "Product Catalog & Analytics Pipeline",
            difficulty: "Beginner",
            description: "Design a MongoDB schema for products and reviews with text indexing and category aggregations.",
            skills: ["MongoDB CRUD", "Aggregation", "Indexes"],
            requirements: ["Create index on sku (unique).", "Aggregate average rating per category."],
            setup: "MongoDB Atlas free tier or local mongod + mongosh.",
            plan: ["Insert sample products.", "Create unique index.", "Run $group/$avg pipeline."],
            starterCode: "db.products.createIndex({ sku: 1 }, { unique: true })",
            explanation: "Unique indexes prevent duplicate SKUs safely even under concurrent writes.",
            expectedResult: "Fast indexed document store.",
            extensions: ["Connect via Node Mongoose or Python pymongo."]
        }]
    },

    postgresql: {
        id: "postgresql",
        title: "PostgreSQL",
        category: "Databases",
        difficulty: "Intermediate",
        intro: "PostgreSQL is the world's most advanced open-source relational database—offering ACID transactions, JSONB, Window Functions, CTEs, and GIN indexes.",
        prerequisites: ["Basic SQL (SELECT, JOIN, GROUP BY)"],
        outcomes: ["Write readable CTEs (WITH) and Window Functions (ROW_NUMBER, RANK)", "Store and query semi-structured JSONB alongside strict relational columns", "Analyze performance with EXPLAIN ANALYZE"],
        modules: [{
            title: "1. CTEs, Window Functions & JSONB",
            summary: "Unlock analytical SQL and hybrid relational+JSON modeling in Postgres.",
            lessons: [{
                title: "Window Functions & JSONB Indexing",
                overview: "Window functions compute rankings or running totals across rows WITHOUT collapsing them into a single GROUP BY row; JSONB stores indexed binary JSON.",
                why: "Leaderboard rankings, running balances, and flexible metadata columns become effortless in one ACID database.",
                steps: ["Use WITH cte_name AS (...) to break complex queries into named steps.", "Use OVER (PARTITION BY ... ORDER BY ...) for window analytics.", "Use JSONB with @> containment and GIN indexes."],
                syntax: "SELECT name, track, score, RANK() OVER (PARTITION BY track ORDER BY score DESC) FROM students;",
                examples: [{
                    title: "Top Scorers per Track + JSONB Query",
                    lang: "PostgreSQL",
                    code: "WITH ranked AS (\n  SELECT name, track, score,\n         DENSE_RANK() OVER (PARTITION BY track ORDER BY score DESC) AS rnk\n  FROM students\n)\nSELECT * FROM ranked WHERE rnk <= 2;\n\n-- JSONB containment query\nSELECT title FROM courses WHERE meta @> '{\"free\": true}'::jsonb;",
                    output: "Returns top 2 students in every track plus courses whose JSONB meta contains free: true.",
                    lineByLine: ["PARTITION BY track resets ranking independently for each track.", "@> checks JSONB containment and uses GIN indexes."]
                }],
                useCases: ["Production SaaS backends", "Financial ledgers (SERIALIZABLE/READ COMMITTED)", "Geospatial (PostGIS) & vector search (pgvector)"],
                commonErrors: ["Using JSON instead of JSONB (JSON stores raw text without indexing or deduplication)."],
                bestPractices: ["Inspect slow queries with EXPLAIN (ANALYZE, BUFFERS) before guessing indexes."],
                recap: "PostgreSQL combines rock-solid ACID relational integrity with CTEs, Window Functions, and JSONB.",
                practice: "Write a Window Function calculating running total of daily_revenue ordered by day.",
                solution: "SELECT day, daily_revenue, SUM(daily_revenue) OVER (ORDER BY day) AS running_total FROM sales;"
            }],
            practicalTask: { title: "EXPLAIN ANALYZE Audit", goal: "Compare query plan before and after CREATE INDEX idx_track ON students(track).", steps: ["Run EXPLAIN ANALYZE SELECT ... WHERE track='AI'.", "Add index and compare Seq Scan vs Index Scan."], expected: "Query switches to Index Scan / Bitmap Index Scan." },
            quiz: [{ q: "Why should you prefer JSONB over JSON in PostgreSQL?", options: ["Smaller display font", "Binary format supporting GIN indexing and faster key lookups", "Required for TEXT columns"], answer: 1, explanation: "JSONB parses once on write and supports GIN indexes." }]
        }],
        projects: [{
            title: "SaaS Audit Log & Analytics Schema in Postgres",
            difficulty: "Intermediate",
            description: "Build a PostgreSQL schema combining relational users/orgs with a JSONB event log and Window Function retention queries.",
            skills: ["PostgreSQL", "CTEs", "Window Functions", "JSONB", "GIN Index"],
            requirements: ["GIN index on event payload JSONB.", "Monthly active user CTE query."],
            setup: "PostgreSQL 15+ local or Docker (postgres:16-alpine).",
            plan: ["Create users and events tables.", "Add GIN index.", "Write retention CTE."],
            starterCode: "CREATE INDEX idx_events_payload ON events USING GIN (payload);",
            explanation: "Hybrid relational + JSONB lets schemas evolve cleanly without sacrificing foreign-key safety.",
            expectedResult: "Production-grade Postgres analytics schema.",
            extensions: ["Add table partitioning by month."]
        }]
    }
});
