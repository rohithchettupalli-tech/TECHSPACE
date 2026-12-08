window.TECHSPACE_COURSES = window.TECHSPACE_COURSES || {};
window.TECHSPACE_COURSES.python = {
  "id": "python",
  "title": "Python",
  "category": "Programming Languages",
  "difficulty": "Beginner",
  "intro": "Learn Python from your very first print statement to object-oriented architecture, concurrency, and databases. Every module builds step by step with clean syntax, practical examples, and real-world workflows.",
  "prerequisites": [
    "No prior programming experience needed",
    "Python 3.10+ installed locally (or use Techspace Playground)"
  ],
  "outcomes": [
    "Write clean, PEP 8 compliant Python 3 programs",
    "Use lists, dicts, sets, functions, decorators, and OOP effectively",
    "Handle files (JSON, CSV), exceptions, logging, and SQLite/SQLAlchemy",
    "Build CLI, automation, and database-backed applications"
  ],
  "modules": [
    {
      "title": "1. Introduction and Setup",
      "summary": "Install Python 3, understand CPython, write your first script, and use PEP 8 & virtual environments.",
      "lessons": [
        {
          "title": "What is Python",
          "html": "<p>Python is a free, high-level programming language created by Guido van Rossum in 1991. It reads almost like English, so it is a good first language. It is used for web apps, automation, data science, AI, games and scripting.</p><pre>print(\"Python is easy\")</pre><p>Python is interpreted (runs line by line), dynamically typed (no type declarations), and object-oriented. It has a huge standard library and over 400,000 packages on PyPI.</p><p>The standard implementation, CPython, compiles your code to bytecode and runs it on a virtual machine. Others exist: PyPy (faster, JIT), Jython, MicroPython. Python trades raw speed for developer speed; heavy work is pushed to C libraries such as NumPy.</p>"
        },
        {
          "title": "Python 2 vs Python 3",
          "html": "<p>Python 2 is dead (ended in 2020). Always learn Python 3.</p><pre># Python 2           # Python 3\nprint \"hi\"          # print(\"hi\")\n5 / 2  # 2          # 5 / 2 = 2.5, 5 // 2 = 2\nxrange(5)           # range(5)\n\"text\" is bytes     # str is Unicode</pre><p>Python 3 made strings Unicode by default, <code>print</code> a function, and iterators lazy (<code>range</code>, <code>zip</code>, <code>dict.items</code>). Use <code>python --version</code> to confirm you are on 3.x.</p>"
        },
        {
          "title": "Installing Python",
          "html": "<p>Windows/macOS: download the installer from python.org. On Windows, tick <b>Add Python to PATH</b>. Linux usually has it already; otherwise <code>sudo apt install python3</code>.</p><pre>python --version     # Windows\npython3 --version    # macOS / Linux</pre><p>If the command is not found, the PATH is not set. Reinstall with the PATH option or add the install folder manually.</p><p>Manage several versions with <code>pyenv</code> (macOS/Linux) or the <code>py -3.12</code> launcher (Windows). Always use a virtual environment per project.</p>"
        },
        {
          "title": "IDEs and editors",
          "html": "<p>You write Python in a text editor or IDE. Good starting choices: <b>VS Code</b> (free, lightweight, install the Python extension), <b>IDLE</b> (ships with Python), <b>Thonny</b> (very beginner friendly).</p><p><b>PyCharm</b> is a full IDE with refactoring and debugging. <b>Jupyter Notebook</b> runs code in cells, ideal for data science and learning.</p><pre>pip install notebook\njupyter notebook</pre><p>Learn your editor's debugger (breakpoints, watch variables), formatter (black), linter (ruff/flake8) and type checker (mypy/pyright). Configure them once per project.</p>"
        },
        {
          "title": "Running Python",
          "html": "<p>Interactive mode: type <code>python</code> in a terminal and run one line at a time (exit with <code>exit()</code>).</p><pre>&gt;&gt;&gt; 2 + 3\n5</pre><p>Script mode: save code in <code>hello.py</code> and run it.</p><pre>python hello.py</pre><pre>python -c \"print(10*2)\"   # one-liner\npython -m venv env        # run a module</pre><p>Use the entry-point guard so a file works as both a script and an importable module.</p><pre>def main():\n    print(\"running\")\n\nif __name__ == \"__main__\":\n    main()</pre>"
        },
        {
          "title": "Your first program",
          "html": "<pre>print(\"Hello, World!\")</pre><p><code>print()</code> shows text on screen. Text goes inside quotes.</p><pre>name = input(\"Your name: \")\nprint(\"Hello,\", name)\nprint(\"Hello, \" + name + \"!\")\nprint(f\"Hello, {name}!\")</pre><pre>print(\"a\", \"b\", sep=\"-\", end=\"!\n\")   # a-b!\nimport sys\nprint(\"error\", file=sys.stderr)</pre>"
        },
        {
          "title": "Comments, indentation, PEP 8",
          "html": "<pre># single-line comment\nx = 5   # inline comment\n\"\"\"\nmulti-line text, often used as a docstring\n\"\"\"</pre><p>Python uses <b>indentation</b> (4 spaces) instead of braces. Wrong indentation causes <code>IndentationError</code>.</p><p>PEP 8 is the official style guide: <code>snake_case</code> for variables and functions, <code>CamelCase</code> for classes, <code>UPPER_CASE</code> for constants, lines under 79-88 characters, two blank lines between functions.</p><p>Automate style: <code>black</code> formats, <code>ruff</code> or <code>flake8</code> lints. Comments should explain <i>why</i>, not what the code already says.</p>"
        },
        {
          "title": "pip and virtual environments",
          "html": "<p><code>pip</code> installs third-party packages.</p><pre>pip install requests\npip uninstall requests\npip list</pre><p>A virtual environment keeps each project's packages separate.</p><pre>python -m venv venv\nvenvScriptsactivate        # Windows\nsource venv/bin/activate     # macOS / Linux\npip install requests\npip freeze &gt; requirements.txt\npip install -r requirements.txt\ndeactivate</pre><p>Pin versions (<code>requests==2.32.3</code>), keep <code>venv/</code> in <code>.gitignore</code>, and consider <code>poetry</code> or <code>uv</code> for dependency locking and faster installs.</p>"
        }
      ],
      "practicalTask": {
        "title": "Environment & Hello CLI",
        "goal": "Create a clean virtual environment and run a script with __main__ guard.",
        "steps": [
          "Run python -m venv venv and activate it.",
          "Create hello.py with a main() function and f-string greeting.",
          "Run python hello.py from your terminal."
        ],
        "starter": "def main():\n    name = input('Enter your name: ')\n    print(f'Welcome to Python, {name}!')\n\nif __name__ == '__main__':\n    main()",
        "expected": "Enter your name: Asha\nWelcome to Python, Asha!"
      },
      "quiz": [
        {
          "q": "Which command creates an isolated Python virtual environment named venv?",
          "options": [
            "python -m venv venv",
            "pip create venv",
            "python --env venv"
          ],
          "answer": 0,
          "explanation": "The built-in venv module is invoked via python -m venv <folder>."
        },
        {
          "q": "How many spaces per indentation level does PEP 8 recommend?",
          "options": [
            "2 spaces",
            "4 spaces",
            "8 spaces"
          ],
          "answer": 1,
          "explanation": "PEP 8 standardizes on 4 spaces per indentation level."
        }
      ]
    },
    {
      "title": "2. Basics",
      "summary": "Master variables, primitive data types, safe type casting, f-strings, and operator precedence.",
      "lessons": [
        {
          "title": "Variables and naming rules",
          "html": "<p>A variable is a name that points to a value. No declaration needed.</p><pre>name = \"Asha\"\nage = 21\nprint(name, age)</pre><p>Rules: start with a letter or _, use letters, digits and _, never use keywords (<code>if</code>, <code>class</code>), and remember names are case-sensitive. Style: <code>snake_case</code>.</p><pre>a, b = 1, 2        # multiple assignment\na, b = b, a        # swap\nx = y = 0          # chained\nMAX_USERS = 100    # constant by convention</pre><p>Variables are references to objects, not boxes. Use <code>id()</code> and <code>is</code> to see it.</p><pre>a = [1, 2]\nb = a\nb.append(3)\nprint(a)           # [1, 2, 3], same object\nprint(a is b)      # True</pre>"
        },
        {
          "title": "Data types",
          "html": "<pre>n = 10          # int\npi = 3.14       # float\nz = 2 + 3j      # complex\ns = \"hi\"        # str\nok = True       # bool\nnothing = None  # NoneType\nprint(type(n))</pre><p>Integers have unlimited size. Floats are approximate.</p><pre>print(2 ** 100)\nprint(0.1 + 0.2)              # 0.30000000000000004\nfrom decimal import Decimal\nprint(Decimal(\"0.1\") + Decimal(\"0.2\"))  # 0.3</pre><p>Everything is an object. <code>bool</code> is a subclass of <code>int</code>, and empty or zero values are \"falsy\".</p><pre>print(isinstance(True, int))   # True\nprint(bool([]), bool(\"\"), bool(0))  # False False False</pre>"
        },
        {
          "title": "Type casting",
          "html": "<p>Convert one type to another.</p><pre>int(\"42\")      # 42\nfloat(\"3.5\")   # 3.5\nstr(100)       # \"100\"\nbool(0)        # False\nint(7.9)       # 7 (cuts, does not round)</pre><pre>age = int(input(\"Age: \"))   # input() always gives str\nlist(\"abc\")                 # ['a','b','c']\ntuple([1, 2]); set([1, 1, 2])</pre><p>Bad conversions raise <code>ValueError</code>. Validate safely.</p><pre>def to_int(s, default=0):\n    try:\n        return int(s)\n    except (ValueError, TypeError):\n        return default</pre>"
        },
        {
          "title": "Input and output",
          "html": "<pre>name = input(\"Name: \")\nprint(\"Hi\", name)</pre><pre>price = 49.5\nprint(f\"Total: {price:.2f}\")      # Total: 49.50\nprint(\"{} is {}\".format(\"Ravi\", 20))\nprint(f\"{'left':&lt;8}|{'right':&gt;8}|\")</pre><pre>import sys\ndata = sys.stdin.read()            # read all piped input\nprint(\"a\", \"b\", sep=\",\", end=\"\")   # control separators\nprint(f\"{1234567:,}\")              # 1,234,567\nprint(f\"{x = }\")                   # debug print (3.8+)</pre>"
        },
        {
          "title": "Operators",
          "html": "<pre>+  -  *  /  //  %  **     # arithmetic\n7 // 2   # 3 (floor)    7 % 2   # 1    2 ** 3  # 8\n==  !=  &gt;  &lt;  &gt;=  &lt;=        # comparison\nand  or  not                  # logical</pre><pre>x += 1                  # assignment (-=, *=, /=)\n\"a\" in \"cat\"            # membership\na is b                  # identity (same object)\n5 &amp; 3, 5 | 3, 5 ^ 3, 1 &lt;&lt; 2   # bitwise: 1 7 6 4</pre><p>Comparisons chain: <code>1 &lt; x &lt; 10</code>. <code>and</code>/<code>or</code> short-circuit and return an operand, not just a bool.</p><pre>name = user_name or \"Guest\"\nprint(0 or \"x\", 5 and 7)    # x 7</pre>"
        },
        {
          "title": "Operator precedence",
          "html": "<p>Python follows math order: brackets, then <code>**</code>, then <code>* / // %</code>, then <code>+ -</code>.</p><pre>print(2 + 3 * 4)     # 14\nprint((2 + 3) * 4)   # 20\nprint(2 ** 3 ** 2)   # 512 (right to left)</pre><p>Order (high to low): <code>()</code>, <code>**</code>, unary <code>-</code>, <code>* / // %</code>, <code>+ -</code>, comparisons, <code>not</code>, <code>and</code>, <code>or</code>.</p><pre>print(not True or True)    # True\nprint(-2 ** 2)             # -4</pre><p>When in doubt, add brackets. Readable code beats clever precedence.</p>"
        }
      ],
      "practicalTask": {
        "title": "Unit Converter Calculator",
        "goal": "Convert Celsius input safely to Fahrenheit and Kelvin.",
        "steps": [
          "Read temperature string with input().",
          "Convert to float inside try/except ValueError.",
          "Format output to 2 decimal places using f-strings."
        ],
        "starter": "raw = '36.6'\nc = float(raw)\nf = c * 9 / 5 + 32\nprint(f'{c:.1f} C = {f:.2f} F')",
        "expected": "36.6 C = 97.88 F"
      },
      "quiz": [
        {
          "q": "What does 7 // 2 evaluate to in Python 3?",
          "options": [
            "3.5",
            "3",
            "4"
          ],
          "answer": 1,
          "explanation": "// performs floor integer division."
        },
        {
          "q": "What type does input() always return?",
          "options": [
            "int",
            "str",
            "Any"
          ],
          "answer": 1,
          "explanation": "input() always returns a string (str), which you cast as needed."
        }
      ]
    },
    {
      "title": "3. Control Flow",
      "summary": "Write clear branching logic with if/elif/else, match-case, while/for loops, and pattern loops.",
      "lessons": [
        {
          "title": "if, elif, else",
          "html": "<pre>marks = 72\nif marks &gt;= 90:\n    print(\"A\")\nelif marks &gt;= 60:\n    print(\"B\")\nelse:\n    print(\"C\")</pre><p>Indentation (4 spaces) defines the block.</p><pre>if 18 &lt;= age &lt; 60 and not banned:\n    print(\"allowed\")\nlabel = \"adult\" if age &gt;= 18 else \"minor\"</pre><p>Prefer early returns over deep nesting, and use truthiness.</p><pre>def process(items):\n    if not items:\n        return None\n    return items[0]</pre>"
        },
        {
          "title": "Ternary expressions",
          "html": "<p>A one-line if/else that produces a value.</p><pre>age = 20\nstatus = \"adult\" if age &gt;= 18 else \"minor\"\nprint(status)</pre><pre>n = 0\nsign = \"positive\" if n &gt; 0 else \"negative\" if n &lt; 0 else \"zero\"\nprint(f\"{n} is {'even' if n % 2 == 0 else 'odd'}\")</pre><p>Use for simple choices only. Nested ternaries hurt readability; switch to a normal <code>if</code>. Also handy for defaults: <code>x = val if val is not None else 10</code>.</p>"
        },
        {
          "title": "match-case",
          "html": "<p>Python 3.10+ has <code>match</code>, like switch in other languages.</p><pre>day = 3\nmatch day:\n    case 1: print(\"Mon\")\n    case 2: print(\"Tue\")\n    case 3: print(\"Wed\")\n    case _: print(\"Other\")   # default</pre><pre>match cmd:\n    case \"start\" | \"go\": print(\"starting\")\n    case \"stop\": print(\"stopping\")\n    case _: print(\"unknown\")</pre><p>It is structural pattern matching: it can destructure data and add guards.</p><pre>match point:\n    case (0, 0): print(\"origin\")\n    case (x, 0): print(\"on x-axis at\", x)\n    case (x, y) if x == y: print(\"diagonal\")\n    case {\"type\": \"circle\", \"r\": r}: print(\"circle\", r)</pre>"
        },
        {
          "title": "while loops",
          "html": "<p>Repeats while a condition is True.</p><pre>count = 1\nwhile count &lt;= 5:\n    print(count)\n    count += 1</pre><p>Always change something inside the loop, or it never ends.</p><pre>while True:\n    pwd = input(\"Password: \")\n    if pwd == \"python\":\n        print(\"Welcome\")\n        break\n    print(\"Try again\")</pre><p><code>while</code> also has an <code>else</code> that runs when the condition becomes False without a <code>break</code>. Use <code>while</code> when the number of repeats is unknown (input, retries, reading streams); use <code>for</code> when it is known.</p><pre>n = 27\nwhile n != 1:\n    n = n // 2 if n % 2 == 0 else 3 * n + 1\nelse:\n    print(\"reached 1\")</pre>"
        },
        {
          "title": "for loops and range()",
          "html": "<pre>for i in range(5):        # 0..4\n    print(i)\nfor ch in \"abc\":\n    print(ch)</pre><pre>for i in range(2, 10, 2): print(i)       # 2 4 6 8\nfor idx, v in enumerate([\"a\", \"b\"], start=1):\n    print(idx, v)\nfor a, b in zip([1, 2], [\"x\", \"y\"]):\n    print(a, b)</pre><p>A loop <code>else</code> runs only if no <code>break</code> happened.</p><pre>for n in range(2, 20):\n    for d in range(2, n):\n        if n % d == 0: break\n    else:\n        print(n, \"is prime\")</pre>"
        },
        {
          "title": "break, continue, pass",
          "html": "<pre>for i in range(1, 10):\n    if i == 5:\n        break        # stop the loop\n    print(i)         # 1 2 3 4\n\nfor i in range(1, 6):\n    if i == 3:\n        continue     # skip this round\n    print(i)         # 1 2 4 5</pre><p><code>pass</code> does nothing. It is a placeholder where code is required.</p><pre>def todo():\n    pass\nclass Empty:\n    pass</pre><p><code>break</code> and <code>continue</code> affect only the innermost loop. To leave nested loops, use a function with <code>return</code> or a flag.</p><pre>def find(grid, target):\n    for r, row in enumerate(grid):\n        for c, v in enumerate(row):\n            if v == target:\n                return r, c</pre>"
        },
        {
          "title": "Nested loops and patterns",
          "html": "<p>A loop inside a loop. The inner loop runs fully for each outer round.</p><pre>for i in range(1, 4):\n    for j in range(1, 4):\n        print(i * j, end=\" \")\n    print()</pre><p>Star patterns:</p><pre>n = 4\nfor i in range(1, n + 1):\n    print(\"*\" * i)            # right triangle\n\nfor i in range(1, n + 1):\n    print(\" \" * (n - i) + \"*\" * (2 * i - 1))   # pyramid</pre><p>Nested loops cost O(n*m). Avoid them for big data; use sets/dicts for lookups or <code>itertools.product</code> for clean cartesian loops.</p><pre>from itertools import product\nfor i, j in product(range(3), range(3)):\n    print(i, j)</pre>"
        }
      ],
      "practicalTask": {
        "title": "Prime & Pattern Generator",
        "goal": "Print prime numbers up to 30 using for-else.",
        "steps": [
          "Loop n from 2 to 30.",
          "Check divisors from 2 up to n-1.",
          "Use loop else to print primes."
        ],
        "starter": "for n in range(2, 30):\n    for d in range(2, n):\n        if n % d == 0:\n            break\n    else:\n        print(n, end=' ')",
        "expected": "2 3 5 7 11 13 17 19 23 29"
      },
      "quiz": [
        {
          "q": "When does a for...else block execute?",
          "options": [
            "Only when break runs",
            "Only when the loop finishes without hitting break",
            "On every iteration"
          ],
          "answer": 1,
          "explanation": "Loop else runs only if no break statement terminated the loop."
        },
        {
          "q": "Which Python version introduced match-case?",
          "options": [
            "3.8",
            "3.10",
            "3.12"
          ],
          "answer": 1,
          "explanation": "Structural pattern matching (match-case) was added in Python 3.10."
        }
      ]
    },
    {
      "title": "4. Strings",
      "summary": "Work confidently with immutable strings, slicing, built-in methods, f-string specifiers, and UTF-8.",
      "lessons": [
        {
          "title": "Creating strings",
          "html": "<pre>a = 'single'\nb = \"double\"\nc = \"\"\"multi\nline\"\"\"\nprint(len(a), a + \" \" + b, a * 2)</pre><pre>print(\"Tab:\tNew line:\nQuote: \"hi\"\")\nprint(r\"C:\new\folder\")      # raw string, no escapes\nprint(\"a\" \"b\")               # joined: ab</pre><p>Strings are immutable sequences of Unicode characters. Building a big string with <code>+=</code> in a loop is slow; collect pieces and join.</p><pre>parts = [str(i) for i in range(5)]\ns = \",\".join(parts)          # \"0,1,2,3,4\"</pre>"
        },
        {
          "title": "Indexing and slicing",
          "html": "<pre>s = \"Python\"\nprint(s[0], s[-1])     # P n\nprint(s[0:3])          # Pyt (end not included)\nprint(s[2:])           # thon</pre><pre>print(s[::2])          # Pto  (step 2)\nprint(s[::-1])         # nohtyP (reverse)\nprint(s[-3:])          # hon</pre><p>Slicing never raises an error for out-of-range ends, but indexing does (<code>IndexError</code>). A slice creates a new string, so <code>s[:]</code> is a copy. Use <code>slice(1, 4)</code> objects to store reusable slices.</p>"
        },
        {
          "title": "String methods",
          "html": "<pre>s = \"  Hello World  \"\nprint(s.strip())            # remove spaces\nprint(s.upper(), s.lower())\nprint(s.replace(\"World\", \"Python\"))\nprint(\"Hello\".startswith(\"He\"))</pre><pre>print(\"a,b,c\".split(\",\"))        # ['a','b','c']\nprint(\"-\".join([\"x\", \"y\"]))      # x-y\nprint(\"hello\".find(\"l\"))         # 2 (-1 if missing)\nprint(\"hello\".count(\"l\"))        # 2\nprint(\"abc\".isalpha(), \"123\".isdigit())\nprint(\"hello world\".title())     # Hello World</pre><p>Strings are immutable: methods return new strings. Use <code>partition</code>, <code>casefold</code> (for caseless compare), <code>str.translate</code>, and <code>splitlines</code> for robust text work.</p><pre>print(\"k=v=x\".partition(\"=\"))   # ('k','=','v=x')\nprint(\"Straße\".casefold() == \"STRASSE\".casefold())</pre>"
        },
        {
          "title": "String formatting",
          "html": "<pre>name, age = \"Asha\", 21\nprint(f\"{name} is {age} years old\")</pre><pre>pi = 3.14159\nprint(f\"{pi:.2f}\")          # 3.14\nprint(f\"{42:05d}\")          # 00042\nprint(f\"{0.256:.1%}\")       # 25.6%\nprint(\"%s is %d\" % (name, age))     # old style\nprint(\"{} is {}\".format(name, age))</pre><pre>w = 10\nprint(f\"{name:&gt;{w}}|{name:&lt;{w}}|{name:^{w}}\")   # dynamic width\nprint(f\"{1_000_000:,}\")                          # 1,000,000\nprint(f\"{name!r}\")                               # repr\nprint(f\"{age = }\")                               # age = 21</pre>"
        },
        {
          "title": "Unicode and encoding",
          "html": "<p>Python 3 strings hold Unicode, so emoji and any language work.</p><pre>print(\"नमस्ते\", \"తెలుగు\", \"😀\")\nprint(len(\"😀\"))   # 1</pre><p>Encoding turns text into bytes; decoding reverses it.</p><pre>b = \"café\".encode(\"utf-8\")   # b'cafÃ©'\nprint(b.decode(\"utf-8\"))\nprint(ord(\"A\"), chr(66))      # 65 B</pre><p>Always pass <code>encoding=\"utf-8\"</code> when opening text files. Handle bad bytes with <code>errors=\"replace\"</code> or <code>\"ignore\"</code>. Use <code>unicodedata.normalize(\"NFC\", s)</code> to compare accented text reliably.</p>"
        }
      ],
      "practicalTask": {
        "title": "Log Line Cleaner",
        "goal": "Normalize whitespace and extract fields from messy log text.",
        "steps": [
          "Strip leading/trailing spaces.",
          "Split by comma and normalize case.",
          "Rejoin cleanly with ' | '."
        ],
        "starter": "raw = '  ERROR ,  Disk Full , 2026  '\nparts = [p.strip().lower() for p in raw.split(',')]\nprint(' | '.join(parts))",
        "expected": "error | disk full | 2026"
      },
      "quiz": [
        {
          "q": "What does 'Python'[::-1] return?",
          "options": [
            "'Pytho'",
            "'nohtyP'",
            "IndexError"
          ],
          "answer": 1,
          "explanation": "Step -1 slices the string in reverse."
        },
        {
          "q": "Are Python strings mutable or immutable?",
          "options": [
            "Mutable",
            "Immutable",
            "Depends on quotes"
          ],
          "answer": 1,
          "explanation": "Strings are immutable; methods always return a new string."
        }
      ]
    },
    {
      "title": "5. Data Structures",
      "summary": "Choose the right collection: lists, tuples, sets, dictionaries, deep copies, and collections helpers.",
      "lessons": [
        {
          "title": "Lists",
          "html": "<pre>nums = [10, 20, 30]\nnums.append(40)\nprint(nums[0], nums[-1], nums[1:3])\nnums.remove(20)\nprint(len(nums))</pre><pre>squares = [x*x for x in range(6) if x % 2 == 0]\nnums.sort(reverse=True)\nsorted_copy = sorted(nums)\ngrid = [[0]*3 for _ in range(3)]   # correct 2D list</pre><p>Lists are dynamic arrays: append is O(1), insert at front is O(n). Beware aliasing.</p><pre>bad = [[0]*3]*3   # same row repeated 3 times!\nimport copy\nb = copy.deepcopy(grid)\nfrom collections import deque   # O(1) at both ends</pre>"
        },
        {
          "title": "Tuples",
          "html": "<p>A tuple is an ordered, <b>immutable</b> collection.</p><pre>t = (10, 20, 30)\nprint(t[0], len(t))\nsingle = (5,)      # comma needed for 1 item</pre><pre>a, b, c = t                 # unpacking\nfirst, *rest = (1, 2, 3, 4) # first=1, rest=[2,3,4]\na, b = b, a                 # swap\nprint(t.count(10), t.index(20))</pre><p>Tuples are hashable (if their items are), so they can be dict keys and set members. They are lighter and faster than lists. Use <code>namedtuple</code> or a dataclass for readable records.</p><pre>from collections import namedtuple\nP = namedtuple(\"P\", \"x y\")\np = P(1, 2); print(p.x)</pre>"
        },
        {
          "title": "Sets",
          "html": "<p>A set stores unique items, unordered.</p><pre>s = {1, 2, 2, 3}\nprint(s)            # {1, 2, 3}\ns.add(4); s.discard(1)\nprint(2 in s)       # True (very fast)</pre><pre>a, b = {1, 2, 3}, {3, 4}\nprint(a | b)   # union        {1,2,3,4}\nprint(a &amp; b)   # intersection {3}\nprint(a - b)   # difference   {1,2}\nprint(a ^ b)   # symmetric    {1,2,4}\nprint(list(set([1, 1, 2])))   # remove duplicates</pre><p>Membership tests are O(1) on average thanks to hashing. Items must be hashable. <code>frozenset</code> is an immutable set. Set comprehension: <code>{x % 3 for x in range(10)}</code>.</p>"
        },
        {
          "title": "Dictionaries",
          "html": "<p>Key-value pairs.</p><pre>user = {\"name\": \"Ravi\", \"age\": 20}\nprint(user[\"name\"])\nuser[\"city\"] = \"Chittoor\"\ndel user[\"age\"]</pre><pre>print(user.get(\"phone\", \"none\"))     # safe lookup\nfor k, v in user.items():\n    print(k, v)\nprint(user.keys(), user.values())\nuser.update({\"age\": 21})</pre><pre>squares = {n: n*n for n in range(5)}     # dict comprehension\nmerged = {**a_dict, **b_dict}            # or a_dict | b_dict (3.9+)\ncounts = {}\nfor w in \"a b a\".split():\n    counts[w] = counts.get(w, 0) + 1\nnested = {\"u\": {\"tags\": [\"x\", \"y\"]}}\nprint(nested[\"u\"][\"tags\"][0])</pre><p>Dicts keep insertion order (3.7+). Keys must be hashable.</p>"
        },
        {
          "title": "Shallow vs deep copy",
          "html": "<p><code>b = a</code> does not copy; both names point to the same list.</p><pre>a = [1, 2]\nb = a\nb.append(3)\nprint(a)     # [1, 2, 3]</pre><pre>c = a.copy()      # or a[:] or list(a): shallow copy\nc.append(9)       # a is unchanged</pre><p>A shallow copy copies only the outer container. Inner objects are still shared.</p><pre>import copy\nx = [[1], [2]]\ns = copy.copy(x); d = copy.deepcopy(x)\nx[0].append(99)\nprint(s[0])   # [1, 99]  shared\nprint(d[0])   # [1]      independent</pre>"
        },
        {
          "title": "collections module",
          "html": "<pre>from collections import Counter\nprint(Counter(\"banana\"))   # {'a':3,'n':2,'b':1}</pre><pre>from collections import defaultdict, deque\nd = defaultdict(list)\nd[\"x\"].append(1)           # no KeyError\nq = deque([1, 2, 3])\nq.appendleft(0); q.pop()   # fast at both ends</pre><p><code>Counter.most_common(n)</code> for top items, <code>deque(maxlen=n)</code> for sliding windows, <code>OrderedDict.move_to_end</code> for LRU caches, <code>ChainMap</code> for layered settings, <code>namedtuple</code> for lightweight records.</p>"
        }
      ],
      "practicalTask": {
        "title": "Word Frequency Counter",
        "goal": "Count word occurrences and print top 3 words using Counter.",
        "steps": [
          "Split sample text into lowercase words.",
          "Pass to collections.Counter.",
          "Print most_common(3)."
        ],
        "starter": "from collections import Counter\ntext = 'python is fast and python is clean'\nprint(Counter(text.split()).most_common(3))",
        "expected": "[('python', 2), ('is', 2), ('fast', 1)]"
      },
      "quiz": [
        {
          "q": "Which built-in collection automatically removes duplicate items?",
          "options": [
            "list",
            "tuple",
            "set"
          ],
          "answer": 2,
          "explanation": "Sets store only unique hashable items."
        },
        {
          "q": "How do you safely read a dictionary key with a fallback default?",
          "options": [
            "d.get(k, default)",
            "d[k] ?? default",
            "d.find(k)"
          ],
          "answer": 0,
          "explanation": "dict.get(key, default) returns the default instead of raising KeyError."
        }
      ]
    },
    {
      "title": "6. Functions",
      "summary": "Design reusable functions with *args/**kwargs, LEGB scope, recursion, closures, decorators, and generators.",
      "lessons": [
        {
          "title": "Functions: defining and calling",
          "html": "<pre>def greet(name):\n    return \"Hello, \" + name\n\nprint(greet(\"Ravi\"))</pre><pre>def power(base, exp=2):\n    \"\"\"Return base raised to exp.\"\"\"\n    return base ** exp\n\nprint(power(3), power(2, exp=5))\ndef stats(a, b):\n    return a + b, a * b      # returns a tuple\ns, p = stats(3, 4)</pre><p>Never use a mutable default argument.</p><pre>def add(x, bucket=None):\n    if bucket is None:\n        bucket = []\n    bucket.append(x)\n    return bucket\n\ndef typed(n: int) -&gt; str:\n    return str(n)</pre>"
        },
        {
          "title": "Arguments, *args, **kwargs",
          "html": "<pre>def intro(name, age=18):\n    print(name, age)\nintro(\"Asha\")            # positional\nintro(age=25, name=\"Ravi\")  # keyword</pre><pre>def total(*nums):          # tuple of extras\n    return sum(nums)\nprint(total(1, 2, 3))\n\ndef show(**info):          # dict of extras\n    print(info)\nshow(a=1, b=2)</pre><p>Force styles with <code>/</code> (positional-only) and <code>*</code> (keyword-only). Unpack when calling.</p><pre>def f(a, /, b, *, c): ...\nf(1, 2, c=3)\nargs, kw = (1, 2), {\"c\": 3}\nf(*args, **kw)</pre>"
        },
        {
          "title": "Scope (LEGB)",
          "html": "<pre>x = \"global\"\ndef f():\n    x = \"local\"\n    print(x)     # local\nf(); print(x)    # global</pre><p>Python looks up names in order: <b>L</b>ocal, <b>E</b>nclosing, <b>G</b>lobal, <b>B</b>uilt-in.</p><pre>count = 0\ndef inc():\n    global count\n    count += 1\n\ndef outer():\n    n = 0\n    def inner():\n        nonlocal n\n        n += 1\n    inner(); return n</pre><p>Assigning to a name anywhere in a function makes it local for the whole function, which causes <code>UnboundLocalError</code> if you read it first. Prefer parameters and return values over <code>global</code>.</p>"
        },
        {
          "title": "Lambda, map, filter, reduce",
          "html": "<pre>square = lambda x: x * x\nprint(square(5))    # 25</pre><pre>nums = [1, 2, 3, 4]\nprint(list(map(lambda x: x * 2, nums)))        # [2,4,6,8]\nprint(list(filter(lambda x: x % 2 == 0, nums)))# [2,4]\nfrom functools import reduce\nprint(reduce(lambda a, b: a + b, nums))        # 10\nprint(sorted([\"bb\", \"a\"], key=len))</pre><p>List comprehensions are usually clearer than <code>map</code>/<code>filter</code>: <code>[x*2 for x in nums if x &gt; 1]</code>. Lambdas allow a single expression only; use <code>def</code> for anything bigger.</p>"
        },
        {
          "title": "Recursion",
          "html": "<p>A function that calls itself. It needs a base case to stop.</p><pre>def fact(n):\n    if n &lt;= 1:\n        return 1\n    return n * fact(n - 1)\nprint(fact(5))   # 120</pre><pre>def fib(n):\n    return n if n &lt; 2 else fib(n-1) + fib(n-2)</pre><p>This is slow because it repeats work.</p><pre>from functools import lru_cache\n@lru_cache(maxsize=None)\ndef fib(n):\n    return n if n &lt; 2 else fib(n-1) + fib(n-2)\nprint(fib(80))\nimport sys; print(sys.getrecursionlimit())  # ~1000</pre><p>Python has no tail-call optimisation. For deep recursion, convert to a loop or a stack.</p>"
        },
        {
          "title": "Closures",
          "html": "<p>An inner function that remembers variables from its outer function.</p><pre>def multiplier(n):\n    def times(x):\n        return x * n\n    return times\ndouble = multiplier(2)\nprint(double(5))   # 10</pre><pre>def counter():\n    c = 0\n    def step():\n        nonlocal c\n        c += 1\n        return c\n    return step\ntick = counter(); tick(); print(tick())  # 2</pre><p>Closures capture variables, not values. In loops, bind with a default argument.</p><pre>fs = [lambda i=i: i for i in range(3)]\nprint([f() for f in fs])   # [0,1,2]\nprint(tick.__closure__[0].cell_contents)</pre>"
        },
        {
          "title": "Decorators",
          "html": "<p>A decorator wraps a function to add behaviour.</p><pre>def shout(fn):\n    def wrapper():\n        print(\"Before\")\n        fn()\n        print(\"After\")\n    return wrapper\n\n@shout\ndef hello():\n    print(\"Hello\")\nhello()</pre><pre>from functools import wraps\nimport time\ndef timer(fn):\n    @wraps(fn)\n    def wrapper(*args, **kwargs):\n        t = time.time()\n        r = fn(*args, **kwargs)\n        print(fn.__name__, time.time() - t)\n        return r\n    return wrapper</pre><p>Decorators with arguments need one more layer.</p><pre>def repeat(n):\n    def deco(fn):\n        @wraps(fn)\n        def w(*a, **k):\n            for _ in range(n): r = fn(*a, **k)\n            return r\n        return w\n    return deco\n\n@repeat(3)\ndef hi(): print(\"hi\")</pre>"
        },
        {
          "title": "Generators and yield",
          "html": "<p>A generator produces values one at a time with <code>yield</code>.</p><pre>def count_up(n):\n    for i in range(1, n + 1):\n        yield i\nfor x in count_up(3):\n    print(x)</pre><pre>squares = (x*x for x in range(10))   # generator expression\nprint(next(squares), sum(squares))</pre><p>Generators are lazy, so they handle huge or infinite streams with tiny memory.</p><pre>def fib():\n    a, b = 0, 1\n    while True:\n        yield a\n        a, b = b, a + b\nfrom itertools import islice\nprint(list(islice(fib(), 10)))\n# yield from delegates to another generator</pre>"
        },
        {
          "title": "Iterators",
          "html": "<p>An iterable (list, str, dict) can be looped over. <code>iter()</code> gives an iterator; <code>next()</code> gets the next item.</p><pre>it = iter([10, 20])\nprint(next(it), next(it))\n# next(it) now raises StopIteration</pre><pre>class Countdown:\n    def __init__(self, n): self.n = n\n    def __iter__(self): return self\n    def __next__(self):\n        if self.n &lt;= 0: raise StopIteration\n        self.n -= 1\n        return self.n + 1\nprint(list(Countdown(3)))   # [3,2,1]</pre><p>A <code>for</code> loop calls <code>iter()</code> then <code>next()</code> until <code>StopIteration</code>. Iterators are single-use. Tools in <code>itertools</code> (<code>chain</code>, <code>cycle</code>, <code>groupby</code>, <code>islice</code>) build lazy pipelines.</p>"
        }
      ],
      "practicalTask": {
        "title": "Timing Decorator",
        "goal": "Write a decorator preserving function metadata with @wraps.",
        "steps": [
          "Import wraps from functools and time.",
          "Wrap fn(*args, **kwargs).",
          "Measure elapsed time and return result."
        ],
        "starter": "from functools import wraps\nimport time\n\ndef timer(fn):\n    @wraps(fn)\n    def wrapper(*args, **kwargs):\n        t0 = time.perf_counter()\n        res = fn(*args, **kwargs)\n        print(f'{fn.__name__} took {time.perf_counter()-t0:.6f}s')\n        return res\n    return wrapper\n\n@timer\ndef work(): return sum(range(1000))\nprint(work())",
        "expected": "work took 0.000020s\n499500"
      },
      "quiz": [
        {
          "q": "Why should you avoid def add(x, items=[]):?",
          "options": [
            "SyntaxError",
            "The default list is shared across every call",
            "Lists cannot be defaults"
          ],
          "answer": 1,
          "explanation": "Mutable defaults are evaluated once at function definition time."
        },
        {
          "q": "Which keyword turns a function into a lazy generator?",
          "options": [
            "return",
            "yield",
            "async"
          ],
          "answer": 1,
          "explanation": "yield pauses the function and emits one value at a time."
        }
      ]
    },
    {
      "title": "7. Modules and Packages",
      "summary": "Organize multi-file codebases into modules, packages, standard library tools, and PyPI dependencies.",
      "lessons": [
        {
          "title": "Importing modules",
          "html": "<h4>Syntax</h4><pre>import module\nimport module as alias\nfrom module import name1, name2\nfrom module import *      # avoid</pre><h4>How to use</h4><p>A module is a .py file. Import it to reuse its functions.</p><pre>import math\nprint(math.sqrt(16))\nfrom random import randint\nimport datetime as dt\nprint(randint(1, 6), dt.date.today())</pre><p>Python searches <code>sys.path</code> in order. Imports run once and are cached in <code>sys.modules</code>. Put imports at the top: standard library, third-party, then your own. Use <code>importlib.reload(m)</code> to reload.</p>"
        },
        {
          "title": "Creating modules and packages",
          "html": "<h4>Syntax</h4><pre>mytools/            # package folder\n    __init__.py     # makes it a package\n    maths.py\nmain.py</pre><h4>How to use</h4><pre># mytools/maths.py\ndef add(a, b): return a + b\n\n# main.py\nfrom mytools.maths import add\nfrom mytools import maths\nprint(add(2, 3))</pre><p>Use <code>__init__.py</code> to expose a clean API (<code>from .maths import add</code>). Relative imports (<code>from . import x</code>) work only inside packages. Guard scripts with <code>if __name__ == \"__main__\":</code>.</p>"
        },
        {
          "title": "Standard library tour",
          "html": "<h4>Syntax</h4><pre>import module\nmodule.function(args)</pre><h4>How to use</h4><pre>import math, random, datetime, os, sys, json, re\nprint(math.pi, math.ceil(2.1))\nprint(random.choice([\"a\", \"b\"]))\nprint(datetime.datetime.now().strftime(\"%d-%m-%Y\"))\nprint(os.getcwd(), sys.version)\nfrom itertools import permutations\nfrom functools import lru_cache\nfrom statistics import mean\nprint(mean([1, 2, 3]))</pre><p>Know these: <code>pathlib</code> (paths), <code>shutil</code> (copy/move), <code>glob</code> (find files), <code>collections</code>, <code>argparse</code>, <code>subprocess</code>, <code>logging</code>, <code>time</code>. Check docs.python.org before installing a package.</p>"
        },
        {
          "title": "Third-party packages",
          "html": "<h4>Syntax</h4><pre>pip install package\npip install package==1.2.3\npip install -r requirements.txt</pre><h4>How to use</h4><pre>pip install requests\n\nimport requests\nr = requests.get(\"https://api.github.com\")\nprint(r.status_code)</pre><p>Install inside a virtual environment. Save versions with <code>pip freeze &gt; requirements.txt</code>. Check a package's maintenance and licence on PyPI before depending on it, and upgrade with <code>pip install -U name</code>.</p>"
        }
      ],
      "practicalTask": {
        "title": "Utility Package Layout",
        "goal": "Structure a reusable package with __init__.py and requirements.txt.",
        "steps": [
          "Create folder utils/ with __init__.py and math_ops.py.",
          "Import add from utils.math_ops.",
          "Pin packages via pip freeze > requirements.txt."
        ],
        "starter": "# utils/math_ops.py\ndef clamp(val, lo, hi):\n    return max(lo, min(val, hi))\n\nprint(clamp(15, 0, 10))",
        "expected": "10"
      },
      "quiz": [
        {
          "q": "Which file traditionally marks a folder as a regular Python package?",
          "options": [
            "package.json",
            "__init__.py",
            "main.py"
          ],
          "answer": 1,
          "explanation": "__init__.py initializes a package and controls exported symbols."
        }
      ]
    },
    {
      "title": "8. File Handling",
      "summary": "Read and write text, CSV, JSON, and Excel files safely using with-blocks and pathlib.",
      "lessons": [
        {
          "title": "Reading and writing files",
          "html": "<h4>Syntax</h4><pre>f = open(\"file.txt\", mode, encoding=\"utf-8\")\nf.read() / f.readline() / f.readlines()\nf.write(text)\nf.close()</pre><p>Modes: <code>r</code> read, <code>w</code> overwrite, <code>a</code> append, <code>x</code> create, <code>b</code> binary, <code>+</code> read+write.</p><h4>How to use</h4><pre>f = open(\"notes.txt\", \"w\", encoding=\"utf-8\")\nf.write(\"Hello\nPython\n\")\nf.close()\n\nf = open(\"notes.txt\", encoding=\"utf-8\")\nfor line in f:\n    print(line.strip())\nf.close()</pre><p>Iterate over the file object for big files (reads one line at a time). <code>w</code> erases existing content. Binary files (images, pdf) need <code>rb</code>/<code>wb</code>.</p>"
        },
        {
          "title": "with statement",
          "html": "<h4>Syntax</h4><pre>with open(\"file.txt\") as f:\n    data = f.read()</pre><h4>How to use</h4><p><code>with</code> closes the file automatically, even if an error occurs. Always prefer it.</p><pre>with open(\"in.txt\") as src, open(\"out.txt\", \"w\") as dst:\n    for line in src:\n        dst.write(line.upper())</pre><p>Any object with <code>__enter__</code> and <code>__exit__</code> works (locks, DB connections, temporary directories). Create your own with <code>contextlib.contextmanager</code>.</p>"
        },
        {
          "title": "CSV files",
          "html": "<h4>Syntax</h4><pre>import csv\ncsv.reader(f)   csv.writer(f)\ncsv.DictReader(f)   csv.DictWriter(f, fieldnames)</pre><h4>How to use</h4><pre>import csv\nwith open(\"s.csv\", \"w\", newline=\"\") as f:\n    w = csv.writer(f)\n    w.writerow([\"name\", \"marks\"])\n    w.writerow([\"Asha\", 90])\n\nwith open(\"s.csv\", newline=\"\") as f:\n    for row in csv.DictReader(f):\n        print(row[\"name\"], row[\"marks\"])</pre><p>Always open with <code>newline=\"\"</code>. Values are read as strings, so convert them. For large analysis use <code>pandas.read_csv()</code>.</p>"
        },
        {
          "title": "JSON files",
          "html": "<h4>Syntax</h4><pre>import json\njson.dumps(obj) / json.loads(text)   # string\njson.dump(obj, f) / json.load(f)     # file</pre><h4>How to use</h4><pre>import json\ndata = {\"name\": \"Ravi\", \"skills\": [\"py\", \"sql\"]}\nwith open(\"d.json\", \"w\") as f:\n    json.dump(data, f, indent=2)\nwith open(\"d.json\") as f:\n    print(json.load(f)[\"skills\"])</pre><p>JSON maps: dict-object, list-array, str, int/float, True-true, None-null. Custom types need <code>default=</code> in <code>dump</code>. Catch <code>json.JSONDecodeError</code> for bad input.</p>"
        },
        {
          "title": "Excel files",
          "html": "<h4>Syntax</h4><pre>pip install openpyxl pandas\npd.read_excel(\"f.xlsx\")   df.to_excel(\"o.xlsx\", index=False)</pre><h4>How to use</h4><pre>import pandas as pd\ndf = pd.read_excel(\"marks.xlsx\", sheet_name=\"Sheet1\")\nprint(df.head())\ndf[\"total\"] = df[\"maths\"] + df[\"science\"]\ndf.to_excel(\"out.xlsx\", index=False)\n\nfrom openpyxl import Workbook\nwb = Workbook(); ws = wb.active\nws[\"A1\"] = \"Hello\"; ws.append([1, 2, 3])\nwb.save(\"new.xlsx\")</pre><p>Use <code>openpyxl</code> for formatting, formulas and charts; use <code>pandas</code> for data work. Read only needed columns with <code>usecols=</code> for speed.</p>"
        },
        {
          "title": "pathlib and os",
          "html": "<h4>Syntax</h4><pre>from pathlib import Path\np = Path(\"folder\") / \"file.txt\"\np.exists()  p.read_text()  p.write_text(s)\np.name  p.suffix  p.parent</pre><h4>How to use</h4><pre>from pathlib import Path\nPath(\"data\").mkdir(exist_ok=True)\nfor f in Path(\".\").glob(\"*.py\"):\n    print(f.name, f.stat().st_size)\nimport os\nprint(os.listdir(\".\"), os.getenv(\"HOME\"))\nos.rename(\"a.txt\", \"b.txt\")</pre><p><code>pathlib</code> is cross-platform and cleaner than string paths. Use <code>shutil.copy</code>, <code>shutil.rmtree</code> and <code>os.walk</code> for bulk operations.</p>"
        }
      ],
      "practicalTask": {
        "title": "JSON Config Loader",
        "goal": "Save and reload app settings with Path and json.",
        "steps": [
          "Use pathlib.Path to define settings.json.",
          "Write a dict with json.dumps(indent=2).",
          "Read back and verify values."
        ],
        "starter": "import json\ndata = {'theme': 'dark', 'autosave': True}\ntext = json.dumps(data, indent=2)\nloaded = json.loads(text)\nprint(loaded['theme'])",
        "expected": "dark"
      },
      "quiz": [
        {
          "q": "Why use with open(...) instead of open() + close()?",
          "options": [
            "Faster disk I/O",
            "Automatically closes the file even if an exception occurs",
            "Supports binary only"
          ],
          "answer": 1,
          "explanation": "Context managers guarantee cleanup on normal exit or error."
        }
      ]
    },
    {
      "title": "9. Exception Handling",
      "summary": "Handle runtime failures cleanly with specific exceptions, custom error classes, logging, and pdb.",
      "lessons": [
        {
          "title": "try, except, else, finally",
          "html": "<pre>try:\n    n = int(input(\"Number: \"))\n    print(10 / n)\nexcept ValueError:\n    print(\"Not a number\")\nexcept ZeroDivisionError:\n    print(\"Cannot divide by zero\")</pre><pre>try:\n    f = open(\"data.txt\")\nexcept FileNotFoundError:\n    print(\"missing\")\nelse:\n    print(\"read ok\")      # runs if no error\nfinally:\n    print(\"always runs\")</pre><p>Catch specific exceptions, chain causes, and never use a bare <code>except:</code>.</p><pre>class AppError(Exception): pass\ntry:\n    int(\"x\")\nexcept ValueError as e:\n    raise AppError(\"bad input\") from e</pre>"
        },
        {
          "title": "Raising exceptions",
          "html": "<h4>Syntax</h4><pre>raise ExceptionType(\"message\")\nraise                 # re-raise current error\nraise New from old</pre><h4>How to use</h4><pre>def set_age(a):\n    if a &lt; 0:\n        raise ValueError(\"age cannot be negative\")\n    return a\n\ntry:\n    set_age(-1)\nexcept ValueError as e:\n    print(\"Error:\", e)</pre><p>Pick the most specific built-in (<code>ValueError</code>, <code>TypeError</code>, <code>KeyError</code>). Use <code>assert cond, \"msg\"</code> only for internal sanity checks, not user input.</p>"
        },
        {
          "title": "Custom exceptions",
          "html": "<h4>Syntax</h4><pre>class MyError(Exception):\n    pass</pre><h4>How to use</h4><pre>class InsufficientFunds(Exception):\n    def __init__(self, balance, amount):\n        super().__init__(f\"Need {amount - balance} more\")\n        self.balance, self.amount = balance, amount\n\ndef withdraw(bal, amt):\n    if amt &gt; bal:\n        raise InsufficientFunds(bal, amt)\n    return bal - amt\n\ntry: withdraw(100, 150)\nexcept InsufficientFunds as e: print(e)</pre><p>Make one base exception per library (<code>class AppError(Exception)</code>) and subclass it, so callers can catch everything or something specific.</p>"
        },
        {
          "title": "Logging",
          "html": "<h4>Syntax</h4><pre>import logging\nlogging.basicConfig(level=logging.INFO, format=\"...\")\nlogging.debug/info/warning/error/critical(\"msg\")</pre><h4>How to use</h4><pre>import logging\nlogging.basicConfig(\n    filename=\"app.log\", level=logging.INFO,\n    format=\"%(asctime)s %(levelname)s %(message)s\")\nlog = logging.getLogger(__name__)\nlog.info(\"started\")\ntry: 1 / 0\nexcept ZeroDivisionError:\n    log.exception(\"math failed\")   # includes traceback</pre><p>Use one logger per module, handlers for file and console, and levels to control noise. Prefer logging over <code>print</code> in real apps.</p>"
        },
        {
          "title": "Debugging with pdb",
          "html": "<h4>Syntax</h4><pre>breakpoint()            # Python 3.7+\nimport pdb; pdb.set_trace()\npython -m pdb script.py</pre><h4>How to use</h4><pre>def avg(xs):\n    breakpoint()\n    return sum(xs) / len(xs)\navg([])</pre><p>Commands: <code>n</code> next line, <code>s</code> step into, <code>c</code> continue, <code>p var</code> print, <code>l</code> list code, <code>q</code> quit.</p><p>Use <code>python -m pdb -c continue script.py</code> to stop at crashes, and your IDE's debugger for breakpoints and watches. Read the traceback bottom-up.</p>"
        }
      ],
      "practicalTask": {
        "title": "Validated Input Parser",
        "goal": "Raise a custom exception when input falls outside allowed range.",
        "steps": [
          "Subclass Exception as ValidationError.",
          "Validate numeric range in a function.",
          "Catch and log the exception cleanly."
        ],
        "starter": "class ValidationError(Exception): pass\n\ndef set_score(s):\n    if not 0 <= s <= 100:\n        raise ValidationError('Score must be 0-100')\n    return s\n\ntry:\n    set_score(120)\nexcept ValidationError as e:\n    print('Caught:', e)",
        "expected": "Caught: Score must be 0-100"
      },
      "quiz": [
        {
          "q": "When does the else block in try/except/else/finally run?",
          "options": [
            "Always",
            "Only if no exception was raised in try",
            "Only when an error occurs"
          ],
          "answer": 1,
          "explanation": "else runs if the try block succeeded without raising an exception."
        }
      ]
    },
    {
      "title": "10. Object-Oriented Programming",
      "summary": "Model real-world entities with classes, inheritance, polymorphism, properties, and dataclasses.",
      "lessons": [
        {
          "title": "Classes and objects",
          "html": "<h4>Syntax</h4><pre>class ClassName:\n    def __init__(self, params):\n        self.attr = params\n    def method(self):\n        ...\nobj = ClassName(args)</pre><h4>How to use</h4><pre>class Student:\n    school = \"ABC\"                 # class variable\n    def __init__(self, name, marks):\n        self.name = name           # instance variable\n        self.marks = marks\n    def grade(self):\n        return \"A\" if self.marks &gt;= 80 else \"B\"\n\ns = Student(\"Asha\", 90)\nprint(s.name, s.grade(), Student.school)</pre><p><code>self</code> is the instance. <code>@classmethod</code> gets the class (<code>cls</code>), <code>@staticmethod</code> gets nothing. Everything in Python, even classes, is an object.</p>"
        },
        {
          "title": "Inheritance",
          "html": "<h4>Syntax</h4><pre>class Child(Parent):\n    def __init__(self, ...):\n        super().__init__(...)</pre><h4>How to use</h4><pre>class Animal:\n    def __init__(self, name): self.name = name\n    def speak(self): return \"...\"\n\nclass Dog(Animal):\n    def speak(self): return \"Woof\"\n\nd = Dog(\"Rex\")\nprint(d.name, d.speak(), isinstance(d, Animal))</pre><p>Multiple inheritance <code>class C(A, B)</code> follows the MRO (see <code>C.__mro__</code>); <code>super()</code> follows it too. Prefer composition (has-a) when inheritance (is-a) does not fit.</p>"
        },
        {
          "title": "Polymorphism",
          "html": "<h4>Syntax</h4><pre>Same method name, different class behaviour.\nOverride a parent method in the child.</pre><h4>How to use</h4><pre>class Circle:\n    def __init__(self, r): self.r = r\n    def area(self): return 3.14 * self.r ** 2\nclass Square:\n    def __init__(self, s): self.s = s\n    def area(self): return self.s ** 2\n\nfor shape in [Circle(2), Square(3)]:\n    print(shape.area())</pre><p>Python uses duck typing: if it has the method, it works. No shared parent is required. Operator overloading (<code>__add__</code>) is also polymorphism.</p>"
        },
        {
          "title": "Encapsulation",
          "html": "<h4>Syntax</h4><pre>self.public\nself._protected    # convention only\nself.__private     # name-mangled</pre><h4>How to use</h4><pre>class Account:\n    def __init__(self, bal):\n        self.__bal = bal\n    def deposit(self, amt):\n        if amt &gt; 0: self.__bal += amt\n    def balance(self): return self.__bal\n\na = Account(100)\na.deposit(50)\nprint(a.balance())\n# a.__bal raises AttributeError</pre><p>Python has no true private; <code>__bal</code> becomes <code>_Account__bal</code>. Prefer one underscore and <code>@property</code> for controlled access.</p>"
        },
        {
          "title": "Abstraction",
          "html": "<h4>Syntax</h4><pre>from abc import ABC, abstractmethod\nclass Base(ABC):\n    @abstractmethod\n    def method(self): ...</pre><h4>How to use</h4><pre>class Payment(ABC):\n    @abstractmethod\n    def pay(self, amt): ...\n\nclass UPI(Payment):\n    def pay(self, amt): print(\"Paid\", amt)\n\nUPI().pay(100)\n# Payment() raises TypeError</pre><p>Abstract classes define a contract that subclasses must implement. For lighter contracts use <code>typing.Protocol</code>.</p>"
        },
        {
          "title": "Magic methods",
          "html": "<h4>Syntax</h4><pre>def __init__(self)   def __str__(self)   def __repr__(self)\ndef __len__(self)    def __add__(self, o) def __eq__(self, o)\ndef __getitem__(self, i)   def __call__(self)</pre><h4>How to use</h4><pre>class Vec:\n    def __init__(self, x, y): self.x, self.y = x, y\n    def __add__(self, o): return Vec(self.x + o.x, self.y + o.y)\n    def __str__(self): return f\"({self.x}, {self.y})\"\n    def __eq__(self, o): return (self.x, self.y) == (o.x, o.y)\nprint(Vec(1, 2) + Vec(3, 4))   # (4, 6)</pre><p><code>__repr__</code> is for developers (unambiguous), <code>__str__</code> for users. Define <code>__hash__</code> whenever you define <code>__eq__</code> on objects used in sets or dicts. Also learn <code>__enter__/__exit__</code>, <code>__iter__</code>, <code>__lt__</code>.</p>"
        },
        {
          "title": "Properties",
          "html": "<h4>Syntax</h4><pre>@property\ndef attr(self): ...\n@attr.setter\ndef attr(self, value): ...</pre><h4>How to use</h4><pre>class Temp:\n    def __init__(self, c): self._c = c\n    @property\n    def f(self): return self._c * 9 / 5 + 32\n    @property\n    def c(self): return self._c\n    @c.setter\n    def c(self, v):\n        if v &lt; -273.15: raise ValueError(\"too cold\")\n        self._c = v\nt = Temp(25); t.c = 30; print(t.f)</pre><p>Properties let you start with a plain attribute and add validation later without changing callers. Use <code>functools.cached_property</code> for costly values.</p>"
        },
        {
          "title": "Dataclasses",
          "html": "<h4>Syntax</h4><pre>from dataclasses import dataclass, field\n@dataclass\nclass Name:\n    attr: type = default</pre><h4>How to use</h4><pre>@dataclass\nclass Product:\n    name: str\n    price: float\n    tags: list = field(default_factory=list)\n\np = Product(\"Pen\", 10.5)\nprint(p)              # Product(name='Pen', price=10.5, tags=[])\nprint(p == Product(\"Pen\", 10.5))   # True</pre><p>It auto-writes <code>__init__</code>, <code>__repr__</code>, <code>__eq__</code>. Options: <code>frozen=True</code> (immutable), <code>order=True</code>, <code>slots=True</code> (3.10+). Never use a mutable default; use <code>default_factory</code>.</p>"
        },
        {
          "title": "Metaclasses",
          "html": "<h4>Syntax</h4><pre>class Meta(type):\n    def __new__(mcs, name, bases, ns): ...\nclass A(metaclass=Meta): ...</pre><h4>How to use</h4><p>A class is an object, and a metaclass is the class of a class (default: <code>type</code>).</p><pre>class Register(type):\n    classes = []\n    def __new__(mcs, name, bases, ns):\n        cls = super().__new__(mcs, name, bases, ns)\n        mcs.classes.append(name)\n        return cls\nclass A(metaclass=Register): pass\nclass B(metaclass=Register): pass\nprint(Register.classes)   # ['A', 'B']</pre><p>Used by frameworks (Django models, ORMs). Try <code>__init_subclass__</code> or class decorators first; they solve most cases more simply.</p>"
        }
      ],
      "practicalTask": {
        "title": "Dataclass Inventory Model",
        "goal": "Create a Product dataclass with price validation.",
        "steps": [
          "Import dataclass from dataclasses.",
          "Define name, price, qty fields.",
          "Add a total_value() method."
        ],
        "starter": "from dataclasses import dataclass\n\n@dataclass\nclass Item:\n    name: str\n    price: float\n    qty: int = 1\n    def total(self): return self.price * self.qty\n\nprint(Item('Keyboard', 45.0, 2).total())",
        "expected": "90.0"
      },
      "quiz": [
        {
          "q": "Which decorator automatically generates __init__, __repr__, and __eq__?",
          "options": [
            "@property",
            "@dataclass",
            "@classmethod"
          ],
          "answer": 1,
          "explanation": "@dataclass generates boilerplate dunder methods from type-annotated fields."
        }
      ]
    },
    {
      "title": "11. Advanced Python",
      "summary": "Write idiomatic Python with comprehensions, context managers, walrus operator, type hints, and regex.",
      "lessons": [
        {
          "title": "Comprehensions",
          "html": "<p>A comprehension builds a list, set, dict or generator in one readable line instead of a loop plus <code>append</code>.</p><h4>Syntax</h4><pre>[expr for item in iterable if condition]        # list\n{expr for item in iterable if condition}        # set\n{key: value for item in iterable if condition}  # dict\n(expr for item in iterable if condition)        # generator</pre><h4>How to use</h4><pre>squares = [n * n for n in range(1, 6)]            # [1,4,9,16,25]\nevens   = [n for n in range(10) if n % 2 == 0]\nlabels  = [\"even\" if n % 2 == 0 else \"odd\" for n in range(4)]\nlengths = {w: len(w) for w in [\"sun\", \"moon\"]}\nunique  = {c.lower() for c in \"HeLLo\"}\nflat    = [x for row in [[1, 2], [3, 4]] for x in row]   # nested\ntotal   = sum(n * n for n in range(1000))                # no list built</pre><p>Use them for simple transform/filter. If it needs more than one condition and a nested loop, write a normal loop for readability.</p>"
        },
        {
          "title": "Context managers",
          "html": "<p>A context manager runs setup code when entering a <code>with</code> block and cleanup code when leaving it, even after errors. Files, locks and database connections use them.</p><h4>Syntax (class based)</h4><pre>class Name:\n    def __enter__(self):\n        # setup; the returned value goes after \"as\"\n        return self\n    def __exit__(self, exc_type, exc, tb):\n        # cleanup; return True to swallow the error\n        return False</pre><h4>Syntax (function based)</h4><pre>from contextlib import contextmanager\n\n@contextmanager\ndef opened(path):\n    f = open(path)\n    try:\n        yield f          # block runs here\n    finally:\n        f.close()\n\nwith opened(\"a.txt\") as f:\n    print(f.read())</pre><h4>Handy tools</h4><pre>from contextlib import suppress, redirect_stdout\nwith suppress(FileNotFoundError):\n    open(\"missing.txt\")</pre>"
        },
        {
          "title": "Walrus operator",
          "html": "<p>The walrus operator <code>:=</code> (Python 3.8+) assigns a value to a name <b>inside an expression</b>, so you avoid computing something twice.</p><h4>Syntax</h4><pre>(name := expression)</pre><h4>How to use</h4><pre># in if: use and test the value at once\nif (n := len(data)) &gt; 10:\n    print(f\"too long: {n}\")\n\n# in while: read until empty\nwhile (line := input(\"&gt; \")) != \"quit\":\n    print(line)\n\n# in comprehension: call a function once\nresults = [y for x in nums if (y := f(x)) is not None]</pre><p>Always wrap it in parentheses. Use sparingly; plain assignment is clearer when it works.</p>"
        },
        {
          "title": "Type hints",
          "html": "<p>Type hints document what types a function expects and returns. Python does not enforce them at run time, but editors and tools like <code>mypy</code> and <code>pyright</code> use them to find bugs.</p><h4>Syntax</h4><pre>variable: type = value\ndef func(param: type, other: type = default) -&gt; return_type:</pre><h4>How to use</h4><pre>from typing import Optional, Union, Callable, Any\n\nname: str = \"Asha\"\nscores: list[int] = [90, 80]              # 3.9+ built-in generics\nages: dict[str, int] = {\"a\": 1}\npoint: tuple[int, int] = (1, 2)\n\ndef find(items: list[str], key: str) -&gt; Optional[int]:\n    \"\"\"Return index or None.\"\"\"\n    return items.index(key) if key in items else None\n\ndef apply(fn: Callable[[int], int], x: int) -&gt; int:\n    return fn(x)\n\nid_: int | str = 5                         # 3.10+ union syntax</pre><p>Check with <code>pip install mypy</code> then <code>mypy file.py</code>.</p>"
        },
        {
          "title": "Regular expressions",
          "html": "<p>A regular expression (regex) is a pattern for searching and validating text. Python provides it in the <code>re</code> module. Use raw strings (<code>r\"...\"</code>) for patterns.</p><h4>Functions</h4><pre>import re\nre.search(p, s)     # first match anywhere (or None)\nre.match(p, s)      # match at the start only\nre.fullmatch(p, s)  # whole string must match\nre.findall(p, s)    # list of all matches\nre.sub(p, repl, s)  # replace\nre.split(p, s)      # split by pattern\nre.compile(p)       # reuse a pattern</pre><h4>Pattern cheat sheet</h4><pre>.  any char     \\d digit   \\w word char   \\s space\n^  start        $  end     *  0 or more    +  1 or more\n?  optional     {3}  exactly 3    {2,4}  2 to 4\n[abc] one of    [^abc] not    (a|b) either    (...) group</pre><h4>Example</h4><pre>text = \"Call 98765-43210 or 91234-56789\"\nprint(re.findall(r\"\\d{5}-\\d{5}\", text))\nm = re.search(r\"(\\w+)@(\\w+)\\.com\", \"mail ravi@site.com\")\nif m:\n    print(m.group(1), m.group(2))     # ravi site\nprint(re.sub(r\"\\s+\", \" \", \"a   b    c\"))   # a b c</pre>"
        },
        {
          "title": "Descriptors and __slots__",
          "html": "<p><b>__slots__</b> fixes the attributes a class may have, saving memory and blocking typos. A <b>descriptor</b> is an object that controls how an attribute is read, set or deleted. Properties are built on descriptors.</p><h4>__slots__ syntax</h4><pre>class Point:\n    __slots__ = (\"x\", \"y\")\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n\np = Point(1, 2)\np.z = 3        # AttributeError: no __dict__</pre><h4>Descriptor syntax</h4><pre>class Positive:\n    def __set_name__(self, owner, name):\n        self.name = \"_\" + name\n    def __get__(self, obj, owner=None):\n        return getattr(obj, self.name)\n    def __set__(self, obj, value):\n        if value &lt;= 0:\n            raise ValueError(\"must be positive\")\n        setattr(obj, self.name, value)\n\nclass Item:\n    price = Positive()\n    def __init__(self, price):\n        self.price = price\n\nItem(5); Item(-1)   # ValueError</pre><p>Use <code>__slots__</code> when creating millions of small objects.</p>"
        },
        {
          "title": "Memory management",
          "html": "<p>Python manages memory automatically using <b>reference counting</b> plus a <b>cyclic garbage collector</b>. When no name refers to an object, it is freed.</p><h4>Tools</h4><pre>import sys, gc, weakref\na = [1, 2, 3]\nprint(sys.getrefcount(a))      # references (includes the call)\nprint(sys.getsizeof(a))        # bytes used by the list itself\ndel a                           # removes the name, not always the object\ngc.collect()                    # force a cycle collection\ngc.get_stats()\n\nimport tracemalloc\ntracemalloc.start()\ndata = [i for i in range(100000)]\nprint(tracemalloc.get_traced_memory())   # (current, peak)</pre><h4>How to save memory</h4><p>Use generators instead of big lists, <code>__slots__</code> for many small objects, process files line by line, and use <code>weakref</code> for caches so they do not keep objects alive. Small ints and interned strings are shared, so compare values with <code>==</code>, not <code>is</code>.</p>"
        }
      ],
      "practicalTask": {
        "title": "Typed Regex Email Extractor",
        "goal": "Extract valid emails from text using re and type hints.",
        "steps": [
          "Annotate function parameters and return type.",
          "Use re.findall with raw regex string.",
          "Return unique sorted addresses."
        ],
        "starter": "import re\n\ndef extract_emails(text: str) -> list[str]:\n    return sorted(set(re.findall(r'[\\w.+-]+@[\\w-]+\\.[\\w.-]+', text)))\n\nprint(extract_emails('Contact a@b.com or c@d.org'))",
        "expected": "['a@b.com', 'c@d.org']"
      },
      "quiz": [
        {
          "q": "Are Python type hints enforced automatically at runtime?",
          "options": [
            "Yes, always",
            "No, they are checked by tools like mypy/pyright",
            "Only in classes"
          ],
          "answer": 1,
          "explanation": "Python stores annotations without runtime enforcement; static checkers validate them."
        }
      ]
    },
    {
      "title": "12. Concurrency",
      "summary": "Understand threading, multiprocessing, the GIL, concurrent.futures, and async/await with asyncio.",
      "lessons": [
        {
          "title": "Threading",
          "html": "<p>A thread is a lightweight unit of execution inside one process. Threads are best for <b>I/O-bound</b> work (network, files, waiting) because they run while others wait.</p><h4>Syntax</h4><pre>import threading\nt = threading.Thread(target=func, args=(a, b), daemon=False)\nt.start()      # begin running\nt.join()       # wait for it to finish\nthreading.Lock()    # protect shared data</pre><h4>Example</h4><pre>import threading, time\n\ncounter = 0\nlock = threading.Lock()\n\ndef work(n):\n    global counter\n    time.sleep(0.1)            # simulates I/O\n    with lock:                 # avoid race conditions\n        counter += n\n\nthreads = [threading.Thread(target=work, args=(1,)) for _ in range(10)]\nfor t in threads: t.start()\nfor t in threads: t.join()\nprint(counter)                 # 10</pre><p>Without the lock, two threads can update <code>counter</code> at the same moment and lose increments. Other tools: <code>Event</code>, <code>Semaphore</code>, <code>queue.Queue</code> (thread-safe).</p>"
        },
        {
          "title": "Multiprocessing",
          "html": "<p>Multiprocessing starts separate Python processes, each with its own interpreter and memory, so they run in <b>true parallel</b> on several CPU cores. Best for <b>CPU-bound</b> work (maths, image processing).</p><h4>Syntax</h4><pre>from multiprocessing import Process, Pool, Queue, cpu_count\n\nProcess(target=func, args=(x,)).start()\nwith Pool(processes=4) as pool:\n    results = pool.map(func, iterable)</pre><h4>Example</h4><pre>from multiprocessing import Pool\n\ndef square(n):\n    return n * n\n\nif __name__ == \"__main__\":          # required on Windows/macOS\n    with Pool() as pool:\n        print(pool.map(square, range(10)))</pre><p>Data is copied between processes (pickled), so passing huge objects is slow. Share state with <code>Queue</code>, <code>Pipe</code> or <code>Value</code>/<code>Array</code>.</p>"
        },
        {
          "title": "The GIL",
          "html": "<p>The <b>Global Interpreter Lock</b> in CPython lets only <b>one thread execute Python bytecode at a time</b>. It protects memory management but means threads do not speed up CPU-heavy code.</p><h4>What it means</h4><pre>I/O-bound (network, disk)  -&gt; threads or asyncio work well\nCPU-bound (loops, maths)   -&gt; use multiprocessing, or NumPy/C code\n                              (they release the GIL)</pre><h4>Demonstration</h4><pre>import time, threading\n\ndef burn():\n    n = 0\n    for _ in range(20_000_000): n += 1\n\nt = time.time(); burn(); burn(); print(\"serial  \", time.time() - t)\n\nt = time.time()\na = threading.Thread(target=burn); b = threading.Thread(target=burn)\na.start(); b.start(); a.join(); b.join()\nprint(\"threads \", time.time() - t)     # about the same, not 2x faster</pre><p>Python 3.13 adds an optional free-threaded build without the GIL (experimental).</p>"
        },
        {
          "title": "concurrent.futures",
          "html": "<p>A high-level, simple interface to run functions in threads or processes and collect results with the same API.</p><h4>Syntax</h4><pre>from concurrent.futures import ThreadPoolExecutor, ProcessPoolExecutor, as_completed\n\nwith ThreadPoolExecutor(max_workers=5) as ex:\n    future = ex.submit(func, arg)        # run one task\n    print(future.result())                # waits; re-raises errors\n    results = list(ex.map(func, items))   # many, keeps order</pre><h4>Example</h4><pre>import requests\nfrom concurrent.futures import ThreadPoolExecutor, as_completed\n\nurls = [\"https://example.com\"] * 5\n\ndef fetch(u):\n    return u, requests.get(u, timeout=10).status_code\n\nwith ThreadPoolExecutor(max_workers=5) as ex:\n    jobs = [ex.submit(fetch, u) for u in urls]\n    for job in as_completed(jobs):        # in finishing order\n        print(job.result())</pre><p>Swap in <code>ProcessPoolExecutor</code> for CPU-bound work. Prefer this over manual <code>Thread</code> management.</p>"
        },
        {
          "title": "asyncio",
          "html": "<p><code>asyncio</code> runs many tasks on <b>one thread</b> using cooperative multitasking: while one task waits (<code>await</code>), another runs. It handles thousands of network connections cheaply.</p><h4>Syntax</h4><pre>import asyncio\n\nasync def name(params):      # a coroutine\n    result = await other_coroutine()\n    return result\n\nasyncio.run(main())          # start the event loop\nasyncio.gather(c1(), c2())   # run together\nasyncio.create_task(c())     # schedule in background</pre><h4>Example</h4><pre>import asyncio\n\nasync def download(n):\n    print(\"start\", n)\n    await asyncio.sleep(1)          # non-blocking wait\n    print(\"done\", n)\n    return n * 10\n\nasync def main():\n    results = await asyncio.gather(download(1), download(2), download(3))\n    print(results)                  # about 1 second total, not 3\n\nasyncio.run(main())</pre><p>Never call blocking code (<code>time.sleep</code>, <code>requests</code>) inside a coroutine; use <code>await asyncio.sleep</code>, <code>aiohttp</code> or <code>asyncio.to_thread</code>.</p>"
        }
      ],
      "practicalTask": {
        "title": "Concurrent Async Tasks",
        "goal": "Run three simulated async tasks concurrently with asyncio.gather.",
        "steps": [
          "Define an async def fetch(n) coroutine.",
          "Use await asyncio.sleep(0.1).",
          "Run all 3 via asyncio.gather inside asyncio.run()."
        ],
        "starter": "import asyncio\n\nasync def task(n):\n    await asyncio.sleep(0.05)\n    return n * 2\n\nasync def main():\n    print(await asyncio.gather(task(1), task(2), task(3)))\n\nasyncio.run(main())",
        "expected": "[2, 4, 6]"
      },
      "quiz": [
        {
          "q": "Which concurrency tool runs true parallel CPU-bound Python across multiple cores?",
          "options": [
            "threading",
            "multiprocessing",
            "asyncio"
          ],
          "answer": 1,
          "explanation": "Separate processes each have their own interpreter and bypass the GIL."
        }
      ]
    },
    {
      "title": "13. Databases",
      "summary": "Query SQL databases with sqlite3, PostgreSQL/MySQL drivers, SQLAlchemy ORM, and MongoDB.",
      "lessons": [
        {
          "title": "SQL basics",
          "html": "<p>SQL (Structured Query Language) talks to relational databases that store data in tables of rows and columns.</p><h4>Core commands</h4><pre>CREATE TABLE students (\n    id INTEGER PRIMARY KEY,\n    name TEXT NOT NULL,\n    marks INTEGER\n);\nINSERT INTO students (name, marks) VALUES ('Asha', 90);\nSELECT name, marks FROM students WHERE marks &gt; 80 ORDER BY marks DESC LIMIT 5;\nUPDATE students SET marks = 95 WHERE name = 'Asha';\nDELETE FROM students WHERE id = 3;</pre><h4>More</h4><pre>SELECT COUNT(*), AVG(marks), MAX(marks) FROM students;\nSELECT city, COUNT(*) FROM students GROUP BY city HAVING COUNT(*) &gt; 1;\nSELECT s.name, c.title FROM students s\nJOIN courses c ON c.student_id = s.id;      -- combine tables\nCREATE INDEX idx_name ON students(name);    -- speed up search</pre><p>Keys: <b>PRIMARY KEY</b> uniquely identifies a row; <b>FOREIGN KEY</b> links to another table.</p>"
        },
        {
          "title": "SQLite with sqlite3",
          "html": "<p>SQLite is a file-based database built into Python (module <code>sqlite3</code>), perfect for learning and small apps. No server or install.</p><h4>Syntax</h4><pre>import sqlite3\nconn = sqlite3.connect(\"school.db\")      # creates file if missing\ncur = conn.cursor()\ncur.execute(sql, params)                 # one statement\ncur.executemany(sql, list_of_params)\nconn.commit()                            # save changes\ncur.fetchone() / cur.fetchall()\nconn.close()</pre><h4>CRUD example</h4><pre>import sqlite3\nwith sqlite3.connect(\"school.db\") as conn:\n    cur = conn.cursor()\n    cur.execute(\"CREATE TABLE IF NOT EXISTS s(id INTEGER PRIMARY KEY, name TEXT, marks INT)\")\n    cur.execute(\"INSERT INTO s(name, marks) VALUES (?, ?)\", (\"Asha\", 90))   # Create\n    cur.executemany(\"INSERT INTO s(name, marks) VALUES (?, ?)\", [(\"Ravi\", 70), (\"Sita\", 85)])\n    for row in cur.execute(\"SELECT * FROM s WHERE marks &gt; ?\", (75,)):    # Read\n        print(row)\n    cur.execute(\"UPDATE s SET marks = ? WHERE name = ?\", (95, \"Ravi\"))     # Update\n    cur.execute(\"DELETE FROM s WHERE name = ?\", (\"Sita\",))                 # Delete</pre><p><b>Always use ? placeholders</b>, never f-strings, to prevent SQL injection.</p>"
        },
        {
          "title": "MySQL and PostgreSQL",
          "html": "<p>These are server databases for real applications. You need the server running plus a Python driver.</p><h4>Install and connect</h4><pre>pip install mysql-connector-python     # MySQL\npip install psycopg2-binary            # PostgreSQL\n\n# MySQL\nimport mysql.connector\nconn = mysql.connector.connect(host=\"localhost\", user=\"root\",\n                               password=\"secret\", database=\"school\")\n\n# PostgreSQL\nimport psycopg2\nconn = psycopg2.connect(host=\"localhost\", dbname=\"school\",\n                        user=\"postgres\", password=\"secret\")</pre><h4>Use (same pattern as sqlite3)</h4><pre>cur = conn.cursor()\ncur.execute(\"SELECT * FROM students WHERE marks &gt; %s\", (80,))   # %s placeholder\nprint(cur.fetchall())\ncur.execute(\"INSERT INTO students(name, marks) VALUES (%s, %s)\", (\"Asha\", 90))\nconn.commit()\ncur.close(); conn.close()</pre><p>Keep passwords in environment variables (<code>os.environ[\"DB_PASS\"]</code>), not in code. Use connection pools in web apps.</p>"
        },
        {
          "title": "SQLAlchemy ORM",
          "html": "<p>An ORM maps tables to Python classes so you work with objects instead of raw SQL. SQLAlchemy supports SQLite, MySQL, PostgreSQL and more. Install: <code>pip install sqlalchemy</code>.</p><h4>Example (SQLAlchemy 2.x)</h4><pre>from sqlalchemy import create_engine, String, select\nfrom sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, Session\n\nclass Base(DeclarativeBase): pass\n\nclass Student(Base):\n    __tablename__ = \"students\"\n    id: Mapped[int] = mapped_column(primary_key=True)\n    name: Mapped[str] = mapped_column(String(50))\n    marks: Mapped[int]\n\nengine = create_engine(\"sqlite:///school.db\")   # or postgresql://user:pw@host/db\nBase.metadata.create_all(engine)\n\nwith Session(engine) as s:\n    s.add_all([Student(name=\"Asha\", marks=90), Student(name=\"Ravi\", marks=70)])\n    s.commit()\n    top = s.scalars(select(Student).where(Student.marks &gt; 80)).all()\n    for st in top: print(st.name)\n    ravi = s.scalars(select(Student).filter_by(name=\"Ravi\")).first()\n    ravi.marks = 75; s.commit()                 # update\n    s.delete(ravi); s.commit()                  # delete</pre><p>Change only the engine URL to switch databases. Use Alembic for migrations.</p>"
        },
        {
          "title": "MongoDB with pymongo",
          "html": "<p>MongoDB is a NoSQL database that stores flexible JSON-like documents in collections (no fixed columns). Install: <code>pip install pymongo</code> and run MongoDB locally or use Atlas.</p><h4>Syntax</h4><pre>from pymongo import MongoClient\nclient = MongoClient(\"mongodb://localhost:27017\")\ndb = client[\"school\"]\ncol = db[\"students\"]</pre><h4>CRUD</h4><pre>col.insert_one({\"name\": \"Asha\", \"marks\": 90, \"skills\": [\"python\"]})\ncol.insert_many([{\"name\": \"Ravi\", \"marks\": 70}, {\"name\": \"Sita\", \"marks\": 85}])\n\nprint(col.find_one({\"name\": \"Asha\"}))\nfor d in col.find({\"marks\": {\"$gt\": 75}}).sort(\"marks\", -1).limit(5):\n    print(d[\"name\"])\n\ncol.update_one({\"name\": \"Ravi\"}, {\"$set\": {\"marks\": 75}})\ncol.delete_one({\"name\": \"Sita\"})\ncol.create_index(\"name\")</pre><p>Query operators: <code>$gt $lt $in $and $or</code>. Update operators: <code>$set $inc $push</code>. Each document gets an automatic <code>_id</code>.</p>"
        }
      ],
      "practicalTask": {
        "title": "In-Memory SQLite CRUD",
        "goal": "Create a students table in :memory: SQLite and query high scorers.",
        "steps": [
          "Connect to sqlite3.connect(':memory:').",
          "Create table and insert parameterized rows using ? placeholders.",
          "Select and print rows above 80."
        ],
        "starter": "import sqlite3\nwith sqlite3.connect(':memory:') as conn:\n    cur = conn.cursor()\n    cur.execute('CREATE TABLE s(name TEXT, marks INT)')\n    cur.executemany('INSERT INTO s VALUES(?,?)', [('Asha', 92), ('Ravi', 74)])\n    print(cur.execute('SELECT * FROM s WHERE marks > ?', (80,)).fetchall())",
        "expected": "[('Asha', 92)]"
      },
      "quiz": [
        {
          "q": "Why must you use ? or %s placeholders instead of f-strings in SQL queries?",
          "options": [
            "Shorter syntax",
            "Prevents SQL injection vulnerabilities",
            "Required for CREATE TABLE"
          ],
          "answer": 1,
          "explanation": "Parameterized queries keep user data separate from SQL syntax."
        }
      ]
    }
  ],
  "projects": [
    {
      "title": "CLI Expense Tracker & Budget Reporter",
      "difficulty": "Beginner",
      "description": "Build a persistent command-line expense tracker that logs daily spending, categorizes expenses, and exports monthly summaries.",
      "skills": [
        "Variables & Types",
        "Functions",
        "Dictionaries",
        "JSON File I/O",
        "Exception Handling"
      ],
      "requirements": [
        "Add a new expense with amount, category, and note.",
        "List all expenses and filter by category.",
        "Calculate total spending and category breakdown.",
        "Persist data to expenses.json automatically."
      ],
      "setup": "Create a folder expense_tracker/ with tracker.py and run using Python 3.10+.",
      "plan": [
        "Create load_data() and save_data() helpers using pathlib.Path and json.",
        "Validate numeric amounts inside a try/except ValueError block.",
        "Build a menu loop with match-case for Add, View, Summary, and Exit.",
        "Compute category totals using collections.defaultdict(float)."
      ],
      "starterCode": "import json\nfrom pathlib import Path\nfrom collections import defaultdict\n\nDB = Path('expenses.json')\n\ndef load_items():\n    return json.loads(DB.read_text()) if DB.exists() else []\n\ndef add_item(amount: float, category: str, note: str):\n    items = load_items()\n    items.append({'amount': amount, 'category': category, 'note': note})\n    DB.write_text(json.dumps(items, indent=2))\n\nadd_item(12.5, 'Food', 'Lunch')\nprint('Saved items:', len(load_items()))",
      "explanation": "Path.exists() prevents FileNotFoundError on first run. json.dumps(indent=2) keeps the storage human-readable while defaultdict avoids KeyError when summing categories.",
      "expectedResult": "Running the script creates expenses.json and prints category summaries cleanly without crashing on invalid inputs.",
      "extensions": [
        "Add monthly date filtering using datetime.date.",
        "Export a CSV report using csv.DictWriter."
      ]
    },
    {
      "title": "SQLite Student Gradebook & Analytics Manager",
      "difficulty": "Intermediate",
      "description": "Create an OOP-powered gradebook backed by SQLite that manages courses, student scores, GPA calculation, and CSV import.",
      "skills": [
        "OOP & Dataclasses",
        "sqlite3",
        "CSV",
        "Logging",
        "Type Hints"
      ],
      "requirements": [
        "Store students and grades in normalized SQLite tables.",
        "Provide parameterized CRUD operations (no SQL injection).",
        "Import bulk student rows from CSV and log errors to app.log."
      ],
      "setup": "Requires only Python standard library (sqlite3, csv, dataclasses, logging).",
      "plan": [
        "Define a Student dataclass and GradebookDB context manager.",
        "Create tables with FOREIGN KEY constraints.",
        "Implement add_student(), record_grade(), and top_students(limit).",
        "Log every database mutation and test edge cases."
      ],
      "starterCode": "import sqlite3\nfrom dataclasses import dataclass\n\n@dataclass\nclass Student:\n    name: str\n    marks: int\n\nwith sqlite3.connect(':memory:') as conn:\n    conn.execute('CREATE TABLE students(id INTEGER PRIMARY KEY, name TEXT, marks INT)')\n    conn.execute('INSERT INTO students(name, marks) VALUES (?, ?)', ('Asha', 94))\n    print(conn.execute('SELECT name, marks FROM students').fetchall())",
      "explanation": "Using 'with sqlite3.connect(...)' automatically commits successful transactions or rolls back on error, while '?' placeholders sanitize every query.",
      "expectedResult": "A reliable gradebook CLI persisting student records in gradebook.db and printing class averages and honor rolls.",
      "extensions": [
        "Upgrade the storage layer to SQLAlchemy ORM.",
        "Add unit tests with pytest or unittest."
      ]
    },
    {
      "title": "Async Website Uptime & Status Monitor",
      "difficulty": "Advanced",
      "description": "Build a concurrent health checker using asyncio and ThreadPoolExecutor/aiohttp that polls multiple endpoints, logs latency, and outputs JSON reports.",
      "skills": [
        "asyncio",
        "concurrent.futures",
        "Decorators",
        "JSON",
        "Error Handling"
      ],
      "requirements": [
        "Check 10+ URLs concurrently with configurable timeouts.",
        "Measure response latency per endpoint using time.perf_counter().",
        "Write structured uptime logs and handle DNS/timeout exceptions."
      ],
      "setup": "Works with standard library urllib + asyncio.to_thread, or pip install aiohttp.",
      "plan": [
        "Read target URLs from targets.json.",
        "Wrap urllib.request.urlopen inside asyncio.to_thread for non-blocking checks.",
        "Gather all results concurrently with asyncio.gather(..., return_exceptions=True).",
        "Generate a status summary table and save history."
      ],
      "starterCode": "import asyncio, time, urllib.request\n\nasync def check(url: str):\n    t0 = time.perf_counter()\n    try:\n        code = await asyncio.to_thread(lambda: urllib.request.urlopen(url, timeout=5).status)\n        return {'url': url, 'status': code, 'ms': round((time.perf_counter()-t0)*1000, 1)}\n    except Exception as e:\n        return {'url': url, 'error': str(e)}\n\nasync def main():\n    res = await asyncio.gather(check('https://example.com'))\n    print(res)\n\nasyncio.run(main())",
      "explanation": "Because urllib is synchronous, asyncio.to_thread delegates blocking I/O to a worker thread so the event loop stays responsive across all targets.",
      "expectedResult": "All endpoints are checked concurrently in roughly the time of the slowest single request, outputting clean latency metrics.",
      "extensions": [
        "Store historical latency in SQLite.",
        "Add a retry decorator with exponential backoff."
      ]
    }
  ]
};
