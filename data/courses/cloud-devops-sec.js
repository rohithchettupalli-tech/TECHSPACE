window.TECHSPACE_COURSES = window.TECHSPACE_COURSES || {};

Object.assign(window.TECHSPACE_COURSES, {
    bash: {
        id: "bash",
        title: "Bash Scripting",
        category: "Cybersecurity",
        difficulty: "Beginner",
        intro: "Bash (Bourne Again SHell) automates Linux/macOS workflows, file backups, log triage, and CI/CD build pipelines.",
        prerequisites: ["Basic terminal navigation (cd, ls, cat)"],
        outcomes: ["Write defensive scripts with #!/usr/bin/env bash and set -euo pipefail", "Use variables, loops, pipes, grep, awk, and exit codes", "Quote variables safely to handle spaces in filenames"],
        modules: [{
            title: "1. Defensive Bash, Pipes & Log Automation",
            summary: "Write reliable shell scripts that fail fast and parse system logs.",
            lessons: [{
                title: "Strict Mode, Quoting & Text Pipelines",
                overview: "Adding set -euo pipefail stops scripts immediately on errors, unset variables, or failed pipes instead of silently corrupting files.",
                why: "Unquoted variables ($file) split on spaces and fail unexpectedly in automated cron jobs or CI.",
                steps: ["Start with #!/usr/bin/env bash and set -euo pipefail.", "Always double-quote expansions: \"$file\".", "Chain grep, sort, uniq -c to summarize logs."],
                syntax: "#!/usr/bin/env bash\nset -euo pipefail\ngrep 'ERROR' \"$1\" | wc -l",
                examples: [{
                    title: "Count Top Failing IPs from Auth Log",
                    lang: "Bash",
                    code: "#!/usr/bin/env bash\nset -euo pipefail\n\nlog_file=\"${1:-auth.log}\"\nif [[ ! -f \"$log_file\" ]]; then\n  echo \"Missing log: $log_file\" >&2\n  exit 1\nfi\ngrep \"Failed password\" \"$log_file\" | awk '{print $(NF-3)}' | sort | uniq -c | sort -nr | head -5",
                    output: "      14 192.168.1.55\n       4 10.0.0.12",
                    lineByLine: ["${1:-auth.log} defaults to auth.log if $1 is omitted.", "[[ ! -f ... ]] safely checks file existence."]
                }],
                useCases: ["Security log triage", "Automated backups & cron jobs", "GitHub Actions CI steps"],
                commonErrors: ["Using single brackets [ $x = y ] without quotes, crashing when $x is empty."],
                bestPractices: ["Lint every script with shellcheck."],
                recap: "set -euo pipefail + double-quoted variables + [[ ]] make Bash scripts dependable.",
                practice: "Write a Bash loop printing all .sh files in the current directory safely.",
                solution: "for f in *.sh; do [[ -e \"$f\" ]] && echo \"$f\"; done"
            }],
            practicalTask: { title: "Automated Backup Script", goal: "Archive a target folder into a timestamped .tar.gz file.", steps: ["Use date +%Y%m%d.", "Run tar -czf \"backup_${stamp}.tar.gz\" \"$src\"."], expected: "Creates clean dated archive." },
            quiz: [{ q: "What does set -u do in a Bash script?", options: ["Runs as root", "Exits with error when referencing an unset variable", "Unzips files"], answer: 1, explanation: "-u (nounset) catches variable typos immediately." }]
        }],
        projects: [{
            title: "Linux System Health & Log Reporter",
            difficulty: "Beginner",
            description: "Write a Bash script checking disk usage, memory free %, and recent SSH failures into a clean report.",
            skills: ["Bash", "df/free", "grep/awk", "Strict Mode"],
            requirements: ["Alert if disk usage > 85%.", "Pass ShellCheck cleanly."],
            setup: "Linux, macOS, or Git Bash / WSL.",
            plan: ["Enable set -euo pipefail.", "Parse df -P /.", "Summarize log errors."],
            starterCode: "usage=$(df -P / | awk 'NR==2 {gsub(/%/,\"\",$5); print $5}')",
            explanation: "df -P ensures POSIX single-line output formatting across distros.",
            expectedResult: "Portable sysadmin health check script.",
            extensions: ["Schedule hourly via cron."]
        }]
    },

    powershell: {
        id: "powershell",
        title: "PowerShell",
        category: "Cybersecurity",
        difficulty: "Beginner",
        intro: "PowerShell is Microsoft's cross-platform object-oriented shell and automation language—essential for Windows administration, Azure, and endpoint security triage.",
        prerequisites: ["Basic Windows command-line familiarity"],
        outcomes: ["Pipe rich .NET objects between Verb-Noun cmdlets", "Filter and select properties with Where-Object and Select-Object", "Inspect Windows Event Logs and running processes safely"],
        modules: [{
            title: "1. Object Pipelines & Incident Triage",
            summary: "Query live processes, services, and event logs without fragile text parsing.",
            lessons: [{
                title: "Verb-Noun Cmdlets & Object Pipelines",
                overview: "Unlike text-based shells, PowerShell pipes live .NET objects so you filter by exact properties like $_.CPU -gt 10.",
                why: "Security analysts and admins query services, registry keys, and WinEvents reliably without fragile awk column indices.",
                steps: ["Discover commands with Get-Command *process*.", "Filter objects with Where-Object { ... }.", "Export structured output via Export-Csv or ConvertTo-Json."],
                syntax: "Get-Process | Where-Object { $_.WorkingSet64 -gt 100MB } | Select-Object Name, Id",
                examples: [{
                    title: "Top 5 Memory-Using Processes",
                    lang: "PowerShell",
                    code: "Get-Process |\n  Sort-Object WorkingSet64 -Descending |\n  Select-Object -First 5 Name, Id, @{N='MemMB';E={[math]::Round($_.WorkingSet64/1MB,1)}} |\n  Format-Table -AutoSize",
                    output: "Name       Id MemMB\n----       -- -----\ncode    14220 412.4\nchrome   8840 385.1",
                    lineByLine: ["$_ represents the current pipeline object.", "Calculated properties @{N=...;E=...} format MB cleanly."]
                }],
                useCases: ["Windows Server & Active Directory automation", "DFIR security triage", "Azure CLI scripting"],
                commonErrors: ["Using > instead of -gt for numeric comparisons (in PowerShell, > redirects output to a file!)."],
                bestPractices: ["Use full cmdlet names in scripts (Where-Object, not ?) for readability."],
                recap: "PowerShell pipes structured objects through Verb-Noun cmdlets using -eq, -gt, and -like.",
                practice: "Write a PowerShell pipeline listing all stopped Windows services.",
                solution: "Get-Service | Where-Object { $_.Status -eq 'Stopped' } | Select-Object Name, DisplayName"
            }],
            practicalTask: { title: "File Hash Inventory", goal: "Compute SHA256 hashes of all files in a folder and save to CSV.", steps: ["Use Get-ChildItem -File | Get-FileHash -Algorithm SHA256.", "Pipe to Export-Csv -NoTypeInformation."], expected: "Audit-ready CSV of file hashes." },
            quiz: [{ q: "Which PowerShell operator tests numeric greater-than?", options: [">", "-gt", ">="], answer: 1, explanation: "PowerShell uses -gt, -lt, -eq, -ne; '>' is file redirection." }]
        }],
        projects: [{
            title: "Windows Endpoint Triage Script",
            difficulty: "Intermediate",
            description: "Collect running processes, listening TCP ports, and recent Event ID 4625 failed logons into a JSON triage bundle.",
            skills: ["PowerShell", "Get-NetTCPConnection", "ConvertTo-Json"],
            requirements: ["Read-only safe execution.", "Export JSON timestamped bundle."],
            setup: "PowerShell 7+ or Windows PowerShell 5.1.",
            plan: ["Gather process + network snapshots.", "Combine into ordered hashtable.", "Write ConvertTo-Json -Depth 4."],
            starterCode: "$report = [ordered]@{ Time = (Get-Date).ToString('o'); Ports = Get-NetTCPConnection -State Listen }",
            explanation: "Read-only triage scripts help blue teams gather evidence consistently.",
            expectedResult: "Structured JSON triage artifact.",
            extensions: ["Compute SHA256 hash of every running process executable."]
        }]
    },

    yara: {
        id: "yara",
        title: "YARA Rules",
        category: "Cybersecurity",
        difficulty: "Intermediate",
        intro: "YARA is the industry-standard pattern-matching tool used by malware analysts and threat hunters to classify suspicious files and memory dumps.",
        prerequisites: ["Basic hex/ASCII strings and boolean logic"],
        outcomes: ["Write clean YARA rule structure (meta, strings, condition)", "Match ASCII, wide (UTF-16), regex, and hex byte sequences", "Avoid noisy false-positive rules"],
        modules: [{
            title: "1. Rule Anatomy, Hex Strings & Conditions",
            summary: "Detect suspicious indicators accurately across files and binaries.",
            lessons: [{
                title: "meta, strings & condition Blocks",
                overview: "A YARA rule has three sections: meta (author/description), strings (text, hex, regex indicators), and condition (boolean logic combining matches).",
                why: "SOC teams and VirusTotal Retrohunt use YARA rules to spot malware families and suspicious droppers quickly.",
                steps: ["Document author, date, and reference in meta.", "Define text ($s1 = \"...\"), wide UTF-16 ($w = \"...\" wide), and hex ($hx = { 4D 5A ?? ?? }).", "Require multiple specific strings + file size/header checks in condition."],
                syntax: "rule ExampleRule {\n  meta: author = \"Analyst\"\n  strings: $a = \"suspicious_cmd\" ascii\n  condition: uint16(0) == 0x5A4D and $a\n}",
                examples: [{
                    title: "Detecting Encoded PowerShell Dropper Pattern",
                    lang: "YARA",
                    code: "rule Suspicious_PS_Encoded_Script {\n    meta:\n        description = \"Detects scripts combining hidden window and encodedcommand\"\n        author = \"Techspace Sec\"\n        severity = \"medium\"\n    strings:\n        $ps = \"powershell\" nocase\n        $enc1 = \"-EncodedCommand\" nocase\n        $enc2 = \"-enc \" nocase\n        $hid = \"-WindowStyle Hidden\" nocase\n    condition:\n        filesize < 500KB and $ps and $hid and ($enc1 or $enc2)\n}",
                    output: "Matches files under 500KB containing powershell + hidden window + encoded command flag.",
                    lineByLine: ["filesize < 500KB prevents wasting time on huge ISO/video files.", "nocase handles mixed casing like PoWeRsHeLl."]
                }],
                useCases: ["Malware triage & classification", "SOC attachment scanning", "Memory forensics (Volatility)"],
                commonErrors: ["Writing a condition matching a single generic string like \"http://\", triggering thousands of false positives."],
                bestPractices: ["Test every rule against a cleanware corpus (Windows System32 / benign scripts) before deploying."],
                recap: "Strong YARA rules combine multiple specific indicators with file header and size constraints.",
                practice: "What magic bytes at offset 0 identify a Windows PE executable (MZ) in YARA?",
                solution: "uint16(0) == 0x5A4D (little-endian 'MZ')."
            }],
            practicalTask: { title: "Test YARA Against Sample Files", goal: "Write a YARA rule detecting test EICAR-like patterns and run yara rule.yar sample_dir/.", steps: ["Save rule.yar.", "Test positive and clean files."], expected: "Hits only the target sample file." },
            quiz: [{ q: "Which YARA modifier matches UTF-16LE strings commonly found in Windows binaries?", options: ["utf8", "wide", "hex"], answer: 1, explanation: "The 'wide' modifier searches for 2-byte-per-character strings." }]
        }],
        projects: [{
            title: "Suspicious Script YARA Rule Pack",
            difficulty: "Intermediate",
            description: "Author 3 YARA rules detecting obfuscated shell/PowerShell patterns and validate zero false positives against benign scripts.",
            skills: ["YARA", "Hex/Regex Strings", "False-Positive Testing"],
            requirements: ["Complete meta blocks.", "filesize constraints."],
            setup: "yara CLI tool.",
            plan: ["Create test benign & synthetic samples.", "Author rules.", "Run yara -r rules.yar samples/."],
            starterCode: "condition: filesize < 1MB and 2 of ($ind*)",
            explanation: "Wildcard string sets ($ind*) make '2 of ($ind*)' thresholds clean.",
            expectedResult: "Tested, low-noise YARA ruleset.",
            extensions: ["Integrate with yara-python scanner."]
        }]
    },

    sigma: {
        id: "sigma",
        title: "Sigma Rules",
        category: "Cybersecurity",
        difficulty: "Intermediate",
        intro: "Sigma is the open, vendor-neutral YAML format for writing SIEM log detection rules convertible into Splunk, Elastic, Sentinel KQL, and more.",
        prerequisites: ["YAML basics and Windows/Linux log familiarity"],
        outcomes: ["Structure Sigma logsource, detection selection, and condition blocks", "Use modifiers like |contains, |endswith, and |startswith", "Filter out benign admin noise with filter_* exclusions"],
        modules: [{
            title: "1. Sigma YAML Structure & Detection Logic",
            summary: "Write portable threat detections once and convert to any SIEM.",
            lessons: [{
                title: "logsource, selection & condition: selection and not filter",
                overview: "Sigma separates WHAT log source to inspect (process_creation on Windows) from the field conditions and noise exclusions.",
                why: "Teams avoid rewriting detections from scratch when migrating SIEM vendors.",
                steps: ["Set title, id (UUID), status, logsource.", "Define detection selection_* maps and filter_* exclusions.", "Combine with condition: selection and not filter."],
                syntax: "detection:\n  selection:\n    Image|endswith: '\\whoami.exe'\n  condition: selection",
                examples: [{
                    title: "Sigma Rule: Suspicious Certutil Download",
                    lang: "YAML (Sigma)",
                    code: "title: Certutil File Download Attempt\nid: 7a1b2c3d-1111-4444-8888-abcdef123456\nstatus: test\nlogsource:\n    category: process_creation\n    product: windows\ndetection:\n    selection:\n        Image|endswith: '\\certutil.exe'\n        CommandLine|contains:\n            - '-urlcache'\n            - '-split'\n    condition: selection\nlevel: high",
                    output: "Triggers a high-severity alert whenever certutil.exe runs with -urlcache or -split.",
                    lineByLine: ["|endswith matches binary path regardless of drive letter.", "List values under CommandLine|contains act as logical OR."]
                }],
                useCases: ["SIEM detection engineering", "MITRE ATT&CK coverage", "SOC alert tuning"],
                commonErrors: ["Forgetting filter exclusions, flooding SOC analysts with false-positive alerts."],
                bestPractices: ["Tag MITRE ATT&CK techniques (tags: attack.t1105) and document falsepositives."],
                recap: "Sigma YAML expresses portable SIEM detections with selection and filter blocks.",
                practice: "How do you exclude a known admin user 'svc_backup' in a Sigma condition?",
                solution: "Add filter_admin: { User: 'svc_backup' } and set condition: selection and not filter_admin."
            }],
            practicalTask: { title: "Convert Sigma to KQL/Splunk", goal: "Use sigma-cli to convert a Sigma rule into Kusto or Splunk SPL.", steps: ["Run sigma convert -t splunk rule.yml."], expected: "Valid SIEM query output." },
            quiz: [{ q: "Which Sigma section specifies whether the rule targets Windows process creation, DNS, or Linux auth logs?", options: ["meta", "logsource", "level"], answer: 1, explanation: "logsource defines category, product, and service." }]
        }],
        projects: [{
            title: "MITRE ATT&CK Sigma Detection Pack",
            difficulty: "Intermediate",
            description: "Write 3 tuned Sigma rules covering process creation and PowerShell abuse with false-positive filters.",
            skills: ["Sigma YAML", "Detection Engineering", "MITRE ATT&CK"],
            requirements: ["Include tags, falsepositives, and filter_ exclusions."],
            setup: "pip install sigma-cli",
            plan: ["Choose 3 ATT&CK techniques.", "Write YAML rules.", "Validate with sigma check."],
            starterCode: "tags:\n  - attack.execution\n  - attack.t1059.001",
            explanation: "sigma check catches schema typos before deploying to production SIEMs.",
            expectedResult: "Valid portable Sigma rule pack.",
            extensions: ["Add GitHub Actions CI check running sigma check."]
        }]
    },

    kql: {
        id: "kql",
        title: "Kusto Query Language",
        category: "Cybersecurity",
        difficulty: "Intermediate",
        intro: "KQL (Kusto Query Language) is Microsoft's fast pipe-based read-only query language used across Sentinel SIEM, Defender XDR, and Azure Monitor.",
        prerequisites: ["Basic table/SQL concepts"],
        outcomes: ["Filter telemetry efficiently using where and ago(24h)", "Aggregate alerts with summarize count() by ...", "Project, sort, and join security tables"],
        modules: [{
            title: "1. KQL Pipe Workflows & Threat Hunting",
            summary: "Query millions of security telemetry rows in seconds.",
            lessons: [{
                title: "where, summarize, project & ago()",
                overview: "KQL starts with a table name (SecurityEvent, DeviceProcessEvents) and pipes (|) through filters, aggregations, and projections.",
                why: "Putting TimeGenerated > ago(24h) and exact == filters first makes massive SIEM hunts fast.",
                steps: ["Start with TableName.", "Filter time first: | where TimeGenerated > ago(24h).", "Aggregate with | summarize Failures = count() by Account, IpAddress."],
                syntax: "SecurityEvent\n| where TimeGenerated > ago(1d) and EventID == 4625\n| summarize Attempts=count() by IpAddress\n| top 10 by Attempts desc",
                examples: [{
                    title: "Detecting Failed Logon Bursts in KQL",
                    lang: "KQL",
                    code: "SigninLogs\n| where TimeGenerated >= ago(24h)\n| where ResultType != \"0\"\n| summarize FailedCount = count(), Apps = make_set(AppDisplayName) by UserPrincipalName, IPAddress\n| where FailedCount >= 5\n| sort by FailedCount desc",
                    output: "Returns users & IPs with 5+ failed sign-ins in the last 24 hours along with targeted apps.",
                    lineByLine: ["make_set() collects distinct app names per user/IP.", "Filtering FailedCount >= 5 after summarize acts like SQL HAVING."]
                }],
                useCases: ["Microsoft Sentinel threat hunting", "Azure Application Insights latency debugging", "Defender XDR endpoint hunts"],
                commonErrors: ["Using '=' instead of '==' for equality, or using 'contains' before 'has' (has is indexed and much faster!)."],
                bestPractices: ["Filter time range first and prefer case-insensitive == / =~ / has over substring contains."],
                recap: "KQL pipes telemetry top-to-bottom from raw tables through where, summarize, and sort.",
                practice: "Write a KQL query counting DeviceProcessEvents over the last 12 hours grouped by FileName.",
                solution: "DeviceProcessEvents | where Timestamp > ago(12h) | summarize count() by FileName | sort by count_ desc"
            }],
            practicalTask: { title: "Latency Percentile Query", goal: "Compute p95 request duration by endpoint using summarize percentile(DurationMs, 95).", steps: ["Filter last 1h.", "Summarize percentile(DurationMs, 95) by Url."], expected: "Identifies slowest API endpoints." },
            quiz: [{ q: "In KQL, which string operator is indexed and faster for whole-token searches?", options: ["contains", "has", "matches regex"], answer: 1, explanation: "has matches indexed 3+ char tokens much faster than substring contains." }]
        }],
        projects: [{
            title: "SOC Hunting Workbook Queries in KQL",
            difficulty: "Intermediate",
            description: "Author 4 production-style KQL hunting queries for brute-force, rare process launches, and anomalous sign-in locations.",
            skills: ["KQL", "summarize", "make_set", "bin()"],
            requirements: ["Time-bucketed trend query using bin(TimeGenerated, 1h)."],
            setup: "Test free in Microsoft Azure Data Explorer / KQL Playground.",
            plan: ["Write base time filter.", "Group by bin(TimeGenerated, 1h).", "Order anomalies."],
            starterCode: "| summarize Events = count() by bin(TimeGenerated, 1h)",
            explanation: "bin() buckets timestamps cleanly for timechart visualizations.",
            expectedResult: "4 analyst-ready KQL hunt queries.",
            extensions: ["Join IP matches against ThreatIntelligenceIndicator."]
        }]
    },

    regex: {
        id: "regex",
        title: "Regular Expressions",
        category: "Cybersecurity",
        difficulty: "Beginner",
        intro: "Regular Expressions (Regex) are concise pattern strings used across Python, JS, grep, and security tools to validate inputs, extract IOCs, and search logs.",
        prerequisites: ["None"],
        outcomes: ["Use character classes (\\d, \\w, [A-Z]), anchors (^, $), and quantifiers (+, *, {n})", "Extract fields cleanly with capture groups (...)", "Avoid catastrophic backtracking (ReDoS)"],
        modules: [{
            title: "1. Tokens, Quantifiers & Capture Groups",
            summary: "Read and write clear regex patterns without guesswork.",
            lessons: [{
                title: "Character Classes, Anchors & Groups",
                overview: "Regex pairs literal characters with metacharacters: \\d (digit), \\w (word char), + (1 or more), ^ (start), $ (end).",
                why: "Validating emails/IDs or pulling timestamps and IPs out of messy logs takes 1 line instead of 40 lines of string splitting.",
                steps: ["Anchor validation patterns with ^ and $.", "Use raw strings r'...' in Python so backslashes aren't eaten.", "Use non-greedy .*? when matching shortest spans."],
                syntax: "^[a-zA-Z0-9_-]{3,16}$   // username 3-16 chars",
                examples: [{
                    title: "Extracting Key=Value Pairs in JavaScript",
                    lang: "JavaScript",
                    code: "const log = 'user=asha status=200 ip=10.0.0.5';\nconst matches = [...log.matchAll(/(\\w+)=([\\w.]+)/g)];\nfor (const [, k, v] of matches) {\n  console.log(k, '->', v);\n}",
                    output: "user -> asha\nstatus -> 200\nip -> 10.0.0.5",
                    lineByLine: ["(\\w+) captures the key; ([\\w.]+) captures alphanumeric values and IP dots."]
                }],
                useCases: ["Form input validation", "SIEM log parsing & IOC extraction", "Code refactoring search/replace"],
                commonErrors: ["Forgetting ^ and $ in validation, allowing 'abc123!!!' to pass /[a-z0-9]+/."],
                bestPractices: ["Never nest ambiguous quantifiers like (a+)+ on untrusted input (causes ReDoS slowdown)."],
                recap: "Anchor validation patterns with ^...$ and keep quantifiers simple and unambiguous.",
                practice: "Write a regex matching dates formatted YYYY-MM-DD.",
                solution: "^\\d{4}-\\d{2}-\\d{2}$"
            }],
            practicalTask: { title: "Log Timestamp Extractor", goal: "Extract [YYYY-MM-DD HH:MM:SS] timestamps from multi-line text.", steps: ["Match \\[(\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2})\\]."], expected: "Returns clean list of timestamps." },
            quiz: [{ q: "What do ^ and $ match in a single-line regex?", options: ["Numbers and currency", "Start and end of the string", "Any whitespace"], answer: 1, explanation: "^ anchors the start; $ anchors the end." }]
        }],
        projects: [{
            title: "IOC & Log Pattern Extractor",
            difficulty: "Beginner",
            description: "Build a JS/Python utility extracting IPv4 addresses, domains, and SHA256 hashes from raw security reports.",
            skills: ["Regex", "Capture Groups", "Set Deduplication"],
            requirements: ["Deduplicate extracted indicators.", "Use word boundaries \\b."],
            setup: "Runs directly in Techspace Playground.",
            plan: ["Write patterns for IPv4 and SHA256 ([a-fA-F0-9]{64}).", "Run matchAll.", "Return sorted unique list."],
            starterCode: "const sha256 = /\\b[a-fA-F0-9]{64}\\b/g;",
            explanation: "Word boundaries \\b ensure 65-char hex strings don't falsely match as 64-char hashes.",
            expectedResult: "Clean IOC parser.",
            extensions: ["Defang extracted URLs (http -> hxxp) for safe sharing."]
        }]
    },

    "network-security": {
        id: "network-security",
        title: "Network Security & Ethical Hacking",
        category: "Cybersecurity",
        difficulty: "Intermediate",
        intro: "Learn defensive network architecture, TCP/IP fundamentals, TLS encryption, OWASP Top 10 web risks, and ethical vulnerability assessment.",
        prerequisites: ["Basic networking & web familiarity"],
        outcomes: ["Explain TCP 3-way handshake, DNS, TLS, and firewalls", "Prevent OWASP Top 10 flaws (SQLi, XSS, Broken Access Control)", "Conduct authorized defensive security audits ethically"],
        modules: [{
            title: "1. Network Defense & OWASP Top 10",
            summary: "Understand how attacks happen so you can architect systems that block them.",
            lessons: [{
                title: "Defending Against XSS, SQLi & Broken Access Control",
                overview: "Most real breaches exploit missing authorization checks, unsanitized SQL concatenation, or unescaped HTML rendering (XSS).",
                why: "Every full-stack developer and security engineer must build defense-in-depth directly into code and network perimeters.",
                steps: ["Always verify authorization (does user A own resource X?) on the server.", "Use parameterized SQL queries.", "Escape untrusted text (textContent, not innerHTML) and enforce HTTPS/TLS."],
                syntax: "// Safe DOM rendering\nel.textContent = userInput; // NEVER el.innerHTML = userInput",
                examples: [{
                    title: "Fixing Broken Object Level Authorization (BOLA)",
                    lang: "JavaScript (Defense)",
                    code: "// Vulnerable:\n// app.get('/api/notes/:id', (req, res) => Note.findById(req.params.id));\n\n// Secure: enforce ownership in the query\napp.get('/api/notes/:id', requireAuth, async (req, res) => {\n  const note = await Note.findOne({ _id: req.params.id, ownerId: req.user.id });\n  if (!note) return res.status(404).json({ error: 'Not found' });\n  res.json(note);\n});",
                    output: "Users can never read another user's private note by guessing numeric/UUID IDs.",
                    lineByLine: ["Scoping queries by ownerId: req.user.id closes IDOR/BOLA vulnerabilities cleanly."]
                }],
                useCases: ["Web app security reviews", "Authorized penetration testing labs", "Hardening APIs"],
                commonErrors: ["Hiding admin buttons only in frontend React/JS without checking roles on the backend API."],
                bestPractices: ["Only test systems you own or have explicit written authorization to test."],
                recap: "Enforce server-side authorization, parameterized queries, output escaping, and least privilege.",
                practice: "Why is textContent safer than innerHTML when displaying user comments?",
                solution: "textContent treats <script> tags as plain literal text instead of executing HTML/JS."
            }],
            practicalTask: { title: "Security Headers Audit", goal: "Inspect Content-Security-Policy, HSTS, and X-Content-Type-Options on a local test server.", steps: ["Run curl -I http://localhost:3000.", "Verify missing defensive headers."], expected: "Checklist of headers to add via Helmet." },
            quiz: [{ q: "Which flaw occurs when an API returns another user's record simply by changing /users/101 to /users/102?", options: ["XSS", "Broken Object Level Authorization (IDOR/BOLA)", "Buffer Overflow"], answer: 1, explanation: "Missing server-side ownership checks allow unauthorized object access." }]
        }],
        projects: [{
            title: "OWASP Hardening Checklist & Express Audit",
            difficulty: "Intermediate",
            description: "Audit a sample Express app for XSS, missing rate-limits, CORS wildcards, and add Helmet + validation fixes.",
            skills: ["OWASP Top 10", "Helmet", "Rate Limiting", "Input Validation"],
            requirements: ["Fix 4 seeded vulnerabilities.", "Document each fix clearly."],
            setup: "Node.js Express local lab.",
            plan: ["Add helmet().", "Restrict CORS origin.", "Add express-rate-limit."],
            starterCode: "import helmet from 'helmet'; app.use(helmet());",
            explanation: "Helmet sets defensive HTTP headers automatically.",
            expectedResult: "Hardened local API ready for security review.",
            extensions: ["Add CSP report-only directive."]
        }]
    },

    yaml: {
        id: "yaml",
        title: "YAML",
        category: "DevOps",
        difficulty: "Beginner",
        intro: "YAML (YAML Ain't Markup Language) is the human-readable configuration standard for Docker Compose, Kubernetes, GitHub Actions, and Ansible.",
        prerequisites: ["None"],
        outcomes: ["Use strict 2-space indentation (never tabs)", "Write mappings, lists, multi-line strings (| and >), and anchors", "Avoid classic YAML gotchas like 'NO' -> false"],
        modules: [{
            title: "1. YAML Syntax, Lists & Multi-Line Blocks",
            summary: "Author valid CI/CD and container configs without indentation errors.",
            lessons: [{
                title: "Indentation, Lists & Multi-Line Strings",
                overview: "YAML uses spaces for nesting, '-' for list items, and ':' + space for key-value pairs.",
                why: "One stray tab or missing space after ':' breaks an entire Kubernetes deploy or GitHub Actions workflow.",
                steps: ["Use 2 spaces per indent level—never TAB characters.", "Always put a space after ':'.", "Quote strings containing colons, leading zeros, or 'yes'/'no'."],
                syntax: "services:\n  web:\n    image: nginx:alpine\n    ports:\n      - \"8080:80\"",
                examples: [{
                    title: "GitHub Actions Workflow in YAML",
                    lang: "YAML",
                    code: "name: Deploy Techspace\non:\n  push:\n    branches: [main]\njobs:\n  verify:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - name: Run check\n        run: |\n          echo \"Checking files...\"\n          ls -la",
                    output: "Valid GitHub Actions workflow triggered on every push to main.",
                    lineByLine: ["'|' preserves newlines across multi-line shell commands."]
                }],
                useCases: ["GitHub Actions CI/CD", "Docker Compose & Kubernetes", "Sigma & Ansible"],
                commonErrors: ["Mixing tabs and spaces, or forgetting quotes around \"80:80\" (which YAML 1.1 parses as base-60 time!)."],
                bestPractices: ["Validate YAML files with yamllint or python -c 'import yaml...'."],
                recap: "2-space indentation, quoted port strings, and '|' blocks make YAML clean and error-free.",
                practice: "Fix this broken YAML: ports: [8080:80] and env: yes.",
                solution: "ports:\n  - \"8080:80\"\nenv: \"yes\""
            }],
            practicalTask: { title: "Write a Docker Compose YAML", goal: "Define a web + db two-service compose.yaml file.", steps: ["Specify image, ports, and environment.", "Validate indentation."], expected: "Valid compose.yaml." },
            quiz: [{ q: "Which character is strictly forbidden for indentation in YAML?", options: ["2 spaces", "Tab character", "4 spaces"], answer: 1, explanation: "YAML forbids tab characters for indentation." }]
        }],
        projects: [{
            title: "CI Test Workflow YAML",
            difficulty: "Beginner",
            description: "Write a complete GitHub Actions YAML running link checks and tests on pull requests.",
            skills: ["YAML", "GitHub Actions", "Multi-line blocks"],
            requirements: ["Trigger on push and pull_request.", "Use actions/checkout@v4."],
            setup: "Save in .github/workflows/ci.yml.",
            plan: ["Define triggers.", "Add node setup step.", "Run test script."],
            starterCode: "on: [push, pull_request]",
            explanation: "Automated CI catches broken builds before merging.",
            expectedResult: "Clean CI workflow file.",
            extensions: ["Add dependency caching."]
        }]
    },

    hcl: {
        id: "hcl",
        title: "HCL",
        category: "Cloud Computing",
        difficulty: "Intermediate",
        intro: "HCL (HashiCorp Configuration Language) is the declarative language behind Terraform & OpenTofu for provisioning reproducible cloud infrastructure.",
        prerequisites: ["Basic cloud/networking concepts"],
        outcomes: ["Declare provider, resource, variable, and output blocks", "Understand plan -> apply -> destroy state lifecycle", "Keep cloud secrets out of .tf files"],
        modules: [{
            title: "1. Terraform HCL Blocks & State",
            summary: "Define cloud servers, storage, and networks as versioned code.",
            lessons: [{
                title: "resource, variable & output Blocks",
                overview: "HCL declares the desired end state of cloud resources; Terraform diffs your .tf files against state and applies only necessary changes.",
                why: "Clicking in cloud consoles is error-prone and non-reproducible; IaC lets teams review infrastructure in Git pull requests.",
                steps: ["Define required_providers in terraform {}.", "Declare resources: resource \"aws_s3_bucket\" \"site\" { ... }.", "Run terraform fmt && terraform validate && terraform plan."],
                syntax: "variable \"env\" { type = string }\nresource \"aws_s3_bucket\" \"assets\" {\n  bucket = \"techspace-${var.env}\"\n}",
                examples: [{
                    title: "S3 Bucket + Output in HCL",
                    lang: "HCL (Terraform)",
                    code: "terraform {\n  required_version = \">= 1.6\"\n}\n\nvariable \"project\" {\n  type    = string\n  default = \"techspace\"\n}\n\nresource \"aws_s3_bucket\" \"static\" {\n  bucket = \"${var.project}-assets-demo\"\n}\n\noutput \"bucket_arn\" {\n  value = aws_s3_bucket.static.arn\n}",
                    output: "Plan: 1 to add, 0 to change, 0 to destroy.",
                    lineByLine: ["${var.project} interpolates variables cleanly.", "output exposes created attributes for CI scripts."]
                }],
                useCases: ["AWS/GCP/Azure infrastructure automation", "Multi-environment staging/prod parity"],
                commonErrors: ["Committing terraform.tfstate (which can contain secrets) or AWS keys to Git."],
                bestPractices: ["Store state remotely (S3 + locking) and run terraform fmt before committing."],
                recap: "HCL turns cloud infrastructure into reviewable, repeatable code.",
                practice: "What command previews infrastructure changes WITHOUT creating or deleting anything?",
                solution: "terraform plan"
            }],
            practicalTask: { title: "Parameterized Module", goal: "Extract an S3 + public-access-block configuration using variables.", steps: ["Add variables.tf and outputs.tf.", "Validate with terraform validate."], expected: "Success! The configuration is valid." },
            quiz: [{ q: "Which file must NEVER be committed to public Git if it contains infrastructure secrets?", options: ["variables.tf", "terraform.tfstate", "README.md"], answer: 1, explanation: "tfstate tracks live resource attributes and may hold sensitive values." }]
        }],
        projects: [{
            title: "Static Website Hosting Blueprint in HCL",
            difficulty: "Intermediate",
            description: "Author clean Terraform HCL defining a private S3 bucket, versioning, and output URL.",
            skills: ["HCL", "Terraform", "Variables & Outputs"],
            requirements: ["Pass terraform fmt -check and terraform validate."],
            setup: "Terraform CLI (no cloud spend needed for fmt/validate!).",
            plan: ["Write main.tf, variables.tf, outputs.tf.", "Run terraform init -backend=false && terraform validate."],
            starterCode: "resource \"aws_s3_bucket_versioning\" \"v\" { bucket = aws_s3_bucket.static.id versioning_configuration { status = \"Enabled\" } }",
            explanation: "terraform validate checks syntax and references offline.",
            expectedResult: "Clean validated IaC module.",
            extensions: ["Add CloudFront distribution block."]
        }]
    },

    docker: {
        id: "docker",
        title: "Docker",
        category: "DevOps",
        difficulty: "Beginner",
        intro: "Docker packages an application together with its exact runtime, libraries, and OS dependencies into lightweight, portable containers.",
        prerequisites: ["Basic terminal usage"],
        outcomes: ["Write fast, small multi-stage Dockerfiles", "Understand images vs containers, volumes, and bridge networks", "Run multi-service stacks with docker compose"],
        modules: [{
            title: "1. Dockerfiles, Images, Containers & Compose",
            summary: "Eliminate 'works on my machine' forever.",
            lessons: [{
                title: "Writing Clean Multi-Stage Dockerfiles",
                overview: "A Dockerfile is a recipe of cached layers building an immutable image; docker run starts an isolated container process from that image.",
                why: "Copying package.json and installing dependencies BEFORE copying source code caches slow installs across code edits.",
                steps: ["Start from a slim base image (node:20-alpine or python:3.12-slim).", "Copy dependency manifests first, run install, then copy source.", "Run as a non-root USER and expose only needed ports."],
                syntax: "FROM node:20-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --omit=dev\nCOPY . .\nCMD [\"node\", \"server.js\"]",
                examples: [{
                    title: "Optimized Python FastAPI Dockerfile",
                    lang: "Dockerfile",
                    code: "FROM python:3.12-slim\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\nCOPY . .\nUSER nobody\nEXPOSE 8000\nCMD [\"uvicorn\", \"main:app\", \"--host\", \"0.0.0.0\", \"--port\", \"8000\"]",
                    output: "docker build -t my-api . produces a clean non-root container listening on port 8000.",
                    lineByLine: ["--no-cache-dir shrinks image size.", "--host 0.0.0.0 allows port mapping from outside the container."]
                }],
                useCases: ["Consistent dev/prod environments", "Microservices & Kubernetes", "Isolated CI test runners"],
                commonErrors: ["Binding to 127.0.0.1 inside a container instead of 0.0.0.0, making -p 8000:8000 unreachable."],
                bestPractices: ["Always include a .dockerignore excluding node_modules, .git, and .env."],
                recap: "Layer order, .dockerignore, slim bases, and 0.0.0.0 binding make Docker containers fast and secure.",
                practice: "Why should COPY package.json precede COPY . . in a Dockerfile?",
                solution: "So Docker caches npm install unless dependencies change, instead of reinstalling on every code edit."
            }],
            practicalTask: { title: "Containerize a Static Site", goal: "Serve index.html using FROM nginx:alpine.", steps: ["Copy HTML to /usr/share/nginx/html.", "Run with docker run -p 8080:80."], expected: "Site loads at http://localhost:8080." },
            quiz: [{ q: "Which file prevents Docker from sending .git, node_modules, and .env into the build context?", options: [".gitignore", ".dockerignore", "compose.yaml"], answer: 1, explanation: ".dockerignore keeps builds fast and prevents leaking .env files into images." }]
        }],
        projects: [{
            title: "Containerized Web + Postgres Stack",
            difficulty: "Intermediate",
            description: "Connect a Node/Python API container and a PostgreSQL container with persistent volume via Docker Compose.",
            skills: ["Dockerfile", "Docker Compose", "Volumes", "Healthchecks"],
            requirements: ["Persist Postgres data in a named volume.", "Wait for DB healthcheck before starting API."],
            setup: "Docker Desktop / Docker Engine.",
            plan: ["Write Dockerfile for API.", "Create compose.yaml with depends_on condition: service_healthy.", "Run docker compose up --build."],
            starterCode: "volumes:\n  pgdata:",
            explanation: "Named volumes preserve database files across container restarts.",
            expectedResult: "One-command reproducible full-stack environment.",
            extensions: ["Add multi-stage production build."]
        }]
    },

    kubernetes: {
        id: "kubernetes",
        title: "Kubernetes",
        category: "Cloud Computing",
        difficulty: "Advanced",
        intro: "Kubernetes (K8s) automates deploying, scaling, self-healing, and load-balancing containerized applications across clusters.",
        prerequisites: ["Docker & YAML fundamentals"],
        outcomes: ["Understand Pods, Deployments, ReplicaSets, and Services", "Configure liveness/readiness probes and resource limits", "Manage configs and secrets cleanly"],
        modules: [{
            title: "1. Pods, Deployments, Services & Probes",
            summary: "Declare self-healing container workloads in Kubernetes YAML.",
            lessons: [{
                title: "Deployment & Service Manifests",
                overview: "You rarely create bare Pods directly; a Deployment manages a ReplicaSet of Pods with rolling updates, while a Service provides a stable DNS/IP endpoint.",
                why: "If a container crashes or a node dies, the Deployment controller automatically schedules a healthy replacement.",
                steps: ["Define Deployment with replicas, selector, template, and container resources.", "Add readinessProbe so traffic only hits ready Pods.", "Expose Pods internally with ClusterIP or externally via Ingress/LoadBalancer."],
                syntax: "kubectl apply -f deployment.yaml\nkubectl get pods",
                examples: [{
                    title: "Stateless API Deployment + Service",
                    lang: "YAML (Kubernetes)",
                    code: "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: web-api\nspec:\n  replicas: 2\n  selector:\n    matchLabels:\n      app: web-api\n  template:\n    metadata:\n      labels:\n        app: web-api\n    spec:\n      containers:\n        - name: api\n          image: nginx:alpine\n          ports:\n            - containerPort: 80\n          resources:\n            requests: { cpu: \"100m\", memory: \"128Mi\" }\n            limits: { cpu: \"250m\", memory: \"256Mi\" }",
                    output: "deployment.apps/web-api created (2 healthy Pods maintained automatically)",
                    lineByLine: ["matchLabels must match template.metadata.labels.", "resources.limits prevent a buggy pod from starving the node."]
                }],
                useCases: ["Zero-downtime rolling deployments", "Auto-scaling microservices", "Multi-cloud workloads"],
                commonErrors: ["Mismatched Service selector labels so the Service routes to 0 endpoints."],
                bestPractices: ["Never use :latest image tags in production manifests; pin semantic versions or digests."],
                recap: "Deployments keep desired Pod counts healthy; Services route traffic cleanly via label selectors.",
                practice: "What is the difference between a livenessProbe and a readinessProbe?",
                solution: "livenessProbe restarts a stuck container; readinessProbe temporarily removes an unready Pod from Service load balancing."
            }],
            practicalTask: { title: "Local Minikube/Kind Deploy", goal: "Apply a 2-replica Deployment and Service locally and verify rolling update.", steps: ["Run kubectl apply -f app.yaml.", "Scale to 3 with kubectl scale deployment/web-api --replicas=3."], expected: "3 Running Pods." },
            quiz: [{ q: "Which Kubernetes object gives a set of ephemeral Pods a stable virtual IP and DNS name?", options: ["ConfigMap", "Service", "CronJob"], answer: 1, explanation: "A Service discovers matching Pods dynamically via labels." }]
        }],
        projects: [{
            title: "Self-Healing API Cluster on Kind/Minikube",
            difficulty: "Advanced",
            description: "Deploy an API with ConfigMap, readinessProbe, ClusterIP Service, and HorizontalPodAutoscaler.",
            skills: ["Kubernetes", "Deployments", "Probes", "HPA"],
            requirements: ["Rolling update without downtime.", "Resource requests/limits set."],
            setup: "minikube or kind + kubectl.",
            plan: ["Write Deployment + Service YAML.", "Verify probes with kubectl describe pod.", "Simulate pod deletion to watch self-healing."],
            starterCode: "kubectl delete pod <pod-name> && kubectl get pods -w",
            explanation: "Watching ReplicaSet immediately recreate a deleted pod proves self-healing.",
            expectedResult: "Resilient K8s deployment.",
            extensions: ["Package manifests as a Helm chart."]
        }]
    },

    "aws-cloud": {
        id: "aws-cloud",
        title: "AWS Cloud",
        category: "Cloud Computing",
        difficulty: "Intermediate",
        intro: "Amazon Web Services (AWS) provides on-demand cloud compute, storage, networking, and managed databases—built around IAM least privilege and fault tolerance.",
        prerequisites: ["Basic networking & Linux familiarity"],
        outcomes: ["Apply IAM users, roles, and least-privilege policies", "Understand core services: S3, EC2, Lambda, RDS, VPC", "Estimate costs and set billing alarms"],
        modules: [{
            title: "1. IAM Security, S3, Compute & VPC",
            summary: "Architect secure, cost-aware AWS workloads.",
            lessons: [{
                title: "IAM Least Privilege, S3 & Serverless vs EC2",
                overview: "IAM controls who can call which AWS APIs; S3 stores durable objects; EC2 runs virtual servers while Lambda runs event-driven functions.",
                why: "Over-permissive IAM roles or public S3 buckets are the #1 cause of cloud breaches and surprise bills.",
                steps: ["Lock away the AWS root account with MFA; never use root for daily work.", "Grant IAM Roles (not hardcoded access keys) to EC2/Lambda.", "Set an AWS Budgets billing alarm immediately on new accounts."],
                syntax: "{\n  \"Effect\": \"Allow\",\n  \"Action\": [\"s3:GetObject\"],\n  \"Resource\": \"arn:aws:s3:::my-bucket/*\"\n}",
                examples: [{
                    title: "AWS CLI: Safe S3 Sync & Identity Check",
                    lang: "Bash (AWS CLI)",
                    code: "# Verify active IAM identity before running changes\naws sts get-caller-identity\n\n# Upload static build artifacts to S3\naws s3 sync ./dist s3://my-techspace-site --delete",
                    output: "{\n  \"UserId\": \"AIDA...\",\n  \"Account\": \"123456789012\",\n  \"Arn\": \"arn:aws:iam::123456789012:user/deploy-bot\"\n}",
                    lineByLine: ["sts get-caller-identity prevents deploying to the wrong AWS account.", "s3 sync uploads only changed files."]
                }],
                useCases: ["Static hosting (S3 + CloudFront)", "Serverless APIs (API Gateway + Lambda)", "Managed PostgreSQL (RDS)"],
                commonErrors: ["Committing AWS_ACCESS_KEY_ID and AWS_SECRET_ACCESS_KEY to GitHub."],
                bestPractices: ["Use OIDC federation for GitHub Actions -> AWS instead of long-lived IAM keys."],
                recap: "Start every AWS design with IAM least privilege, billing alerts, and managed services.",
                practice: "Why should a web server on EC2 use an IAM Instance Role instead of .env AWS keys?",
                solution: "IAM Roles issue short-lived automatic credentials, eliminating leaked static keys."
            }],
            practicalTask: { title: "Static Hosting Architecture", goal: "Diagram an S3 + CloudFront + Route53 HTTPS hosting pipeline.", steps: ["Keep S3 bucket private with CloudFront OAC.", "Enable HTTPS certificate via ACM."], expected: "Secure global CDN architecture." },
            quiz: [{ q: "Which AWS service manages identities, roles, and permissions?", options: ["VPC", "IAM", "EC2"], answer: 1, explanation: "IAM (Identity and Access Management) governs authentication and permissions." }]
        }],
        projects: [{
            title: "Serverless Contact API Architecture",
            difficulty: "Intermediate",
            description: "Design an API Gateway + AWS Lambda (Python/Node) + DynamoDB serverless endpoint using SAM or Terraform.",
            skills: ["AWS Lambda", "API Gateway", "IAM Least Privilege"],
            requirements: ["Least-privilege DynamoDB PutItem IAM policy.", "Input validation in handler."],
            setup: "AWS SAM CLI or LocalStack for free local simulation.",
            plan: ["Write Lambda handler.", "Define minimal IAM policy.", "Test locally with sam local invoke."],
            starterCode: "def lambda_handler(event, context): return {'statusCode': 200, 'body': 'OK'}",
            explanation: "Lambda scales to zero when idle, keeping student projects within free tier.",
            expectedResult: "Serverless cloud API blueprint.",
            extensions: ["Add CloudWatch latency alarm."]
        }]
    },

    "git-github": {
        id: "git-github",
        title: "Git & GitHub",
        category: "DevOps",
        difficulty: "Beginner",
        intro: "Git tracks every change in your source code locally; GitHub enables team collaboration with branches, pull requests, code reviews, and GitHub Pages hosting.",
        prerequisites: ["None"],
        outcomes: ["Master init, status, add, commit, branch, switch, and merge", "Collaborate cleanly using Pull Requests and .gitignore", "Deploy static projects live on GitHub Pages"],
        modules: [{
            title: "1. Commits, Branching & Pull Requests",
            summary: "Version code cleanly without losing work or committing secrets.",
            lessons: [{
                title: "Daily Git Workflow & Branching",
                overview: "Git snapshots changes in commits; branches let you develop new features safely without breaking the main branch.",
                why: "Every engineering team uses Git branches and Pull Requests to review code before merging.",
                steps: ["Create a .gitignore BEFORE first commit (exclude node_modules, .env, venv).", "Create feature branches: git switch -c feat/login.", "Stage, commit with clear message, push, and open a Pull Request."],
                syntax: "git switch -c feat/search\ngit add .\ngit commit -m \"Add live technology search\"\ngit push -u origin feat/search",
                examples: [{
                    title: "Clean Feature Branch Workflow",
                    lang: "Bash (Git)",
                    code: "git status\ngit switch -c fix/broken-link\n# edit index.html\ngit diff\ngit add index.html\ngit commit -m \"Fix broken course link in catalog\"\ngit push -u origin fix/broken-link",
                    output: "[fix/broken-link a1b2c3d] Fix broken course link in catalog\n 1 file changed, 2 insertions(+), 2 deletions(-)",
                    lineByLine: ["git diff lets you review exact changes before committing.", "Clear commit messages explain WHY/WHAT changed."]
                }],
                useCases: ["Every software team", "Open-source contributions", "Hosting portfolios via GitHub Pages"],
                commonErrors: ["Committing .env or API keys—even deleting them in a later commit leaves them in git history!"],
                bestPractices: ["Pull latest main before starting a new branch; keep commits small and focused."],
                recap: "Branch -> Commit -> Push -> Pull Request keeps repositories clean and collaborative.",
                practice: "Which command shows unstaged line-by-line changes in your working tree?",
                solution: "git diff"
            }],
            practicalTask: { title: "Resolve a Merge Conflict", goal: "Create two branches editing the same line, merge, and resolve conflict markers cleanly.", steps: ["Edit line 1 on branch A and branch B.", "Merge and remove <<<<<<<, =======, >>>>>>> markers."], expected: "Clean merge commit." },
            quiz: [{ q: "Which file tells Git never to track folders like node_modules/ or .env?", options: [".gitkeep", ".gitignore", "README.md"], answer: 1, explanation: ".gitignore specifies untracked files and directories." }]
        }],
        projects: [{
            title: "GitHub Pages Portfolio Deployment",
            difficulty: "Beginner",
            description: "Publish a static website to GitHub Pages using a clean branching and PR workflow.",
            skills: ["Git", "GitHub PRs", "GitHub Pages"],
            requirements: ["Include .gitignore and descriptive README.md.", "Verify live URL loads without 404 assets."],
            setup: "Git + free GitHub account.",
            plan: ["Push repo to GitHub.", "Enable Settings -> Pages -> Deploy from main branch.", "Verify relative ./ asset paths."],
            starterCode: "<link rel=\"stylesheet\" href=\"css/styles.css\">",
            explanation: "Relative paths (css/styles.css, not /css/styles.css) work properly under /repo-name/ subpaths on GitHub Pages.",
            expectedResult: "Live public HTTPS portfolio URL.",
            extensions: ["Add GitHub Actions HTML validator."]
        }]
    },

    "linux-admin": {
        id: "linux-admin",
        title: "Linux Administration",
        category: "DevOps",
        difficulty: "Beginner",
        intro: "Linux runs over 90% of cloud servers and containers. Master filesystem hierarchy, chmod/chown permissions, systemd services, and network diagnostics.",
        prerequisites: ["Basic terminal familiarity"],
        outcomes: ["Navigate Linux directories (/etc, /var/log, /home)", "Manage file permissions (chmod, chown) safely", "Inspect processes, ports, and systemd services"],
        modules: [{
            title: "1. Permissions, Processes & Services",
            summary: "Operate cloud servers confidently from the terminal.",
            lessons: [{
                title: "Permissions (chmod/chown), systemd & Networking",
                overview: "Every Linux file has owner/group/other permissions for read (4), write (2), and execute (1).",
                why: "Understanding 755 vs 600 permissions prevents both 'Permission denied' outages and dangerous world-writable server leaks.",
                steps: ["Inspect permissions with ls -la.", "Keep SSH keys strict: chmod 600 ~/.ssh/id_ed25519.", "Check services with systemctl status nginx and logs with journalctl -u nginx."],
                syntax: "chmod 755 script.sh\nchmod 600 secret.env\nss -tulnp",
                examples: [{
                    title: "Inspecting Listening Ports & Logs",
                    lang: "Bash (Linux)",
                    code: "# List listening TCP/UDP sockets and owning processes\nss -tulnp\n\n# Check last 20 lines of nginx service logs\njournalctl -u nginx -n 20 --no-pager",
                    output: "tcp   LISTEN 0  511  0.0.0.0:80  0.0.0.0:*  users:((\"nginx\",pid=1024,fd=6))",
                    lineByLine: ["ss -tulnp replaces legacy netstat for checking open ports.", "--no-pager prints logs straight to stdout."]
                }],
                useCases: ["Cloud VPS & AWS EC2 administration", "Container debugging", "Security hardening"],
                commonErrors: ["Running chmod 777 on web folders—making every file world-writable and executable."],
                bestPractices: ["Use sudo only when needed; never log in routinely as root over SSH."],
                recap: "Linux permissions, ss, systemctl, and journalctl form the core admin toolkit.",
                practice: "What numeric chmod value gives owner rwx (7) and group/others r-x (5)?",
                solution: "chmod 755 <file>"
            }],
            practicalTask: { title: "Server Diagnostic Checklist", goal: "Check CPU load (uptime), memory (free -h), disk (df -h), and ports (ss -tulnp).", steps: ["Run all 4 commands in terminal/WSL.", "Note available RAM and disk %."], expected: "Complete system snapshot." },
            quiz: [{ q: "Why should you NEVER run chmod 777 on application files on a shared server?", options: ["Deletes files", "Allows any local user/process to modify or execute those files", "Disables SSH"], answer: 1, explanation: "777 grants read, write, and execute permissions to everyone." }]
        }],
        projects: [{
            title: "Hardened Linux Web Server Runbook",
            difficulty: "Intermediate",
            description: "Document and script basic Ubuntu/Debian server setup: non-root sudo user, UFW firewall, and Nginx status check.",
            skills: ["UFW Firewall", "SSH Keys", "systemd", "Permissions"],
            requirements: ["Allow only ports 22, 80, 443 in UFW.", "Disable password SSH login after key verification."],
            setup: "Local Ubuntu VM or WSL.",
            plan: ["Configure ufw allow OpenSSH && ufw allow 'Nginx Full'.", "Verify ufw status."],
            starterCode: "sudo ufw allow 22/tcp && sudo ufw allow 80,443/tcp && sudo ufw enable",
            explanation: "Always allow SSH (22) BEFORE enabling UFW so you don't lock yourself out.",
            expectedResult: "Clean server hardening checklist.",
            extensions: ["Add fail2ban config."]
        }]
    }
});
