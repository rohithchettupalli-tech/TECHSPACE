window.TECHSPACE_COURSES = window.TECHSPACE_COURSES || {};
window.TECHSPACE_COURSES.javascript = {
  "id": "javascript",
  "title": "JavaScript",
  "category": "Programming Languages",
  "difficulty": "Beginner",
  "intro": "Master modern JavaScript from foundational syntax, arrays, and objects to DOM manipulation, async/await, Fetch API, Node.js backend basics, and the event loop.",
  "prerequisites": [
    "Basic familiarity with HTML & web browsers",
    "No prior JavaScript experience needed"
  ],
  "outcomes": [
    "Write clean ES6+ JavaScript using let/const, arrow functions, and destructuring",
    "Build interactive browser UIs with DOM events, forms, and LocalStorage",
    "Handle asynchronous workflows with Promises, async/await, and Fetch API",
    "Understand closures, prototypes, the event loop, and Node.js basics"
  ],
  "modules": [
    {
      "title": "1. JavaScript Foundations",
      "summary": "8 interactive lessons covering JavaScript Foundations",
      "lessons": [
        {
          "title": "What is JavaScript?",
          "overview": "JavaScript is the programming language of the web. HTML gives a page its structure, CSS gives it style and JavaScript gives it behaviour: reacting to clicks, validating forms, loading data and updating content without reloading.",
          "steps": [
            "It is also used on servers (Node.js), in mobile and desktop apps, and in tools. It is dynamically typed, interpreted by an engine and supports several styles: procedural, object-oriented and functional.",
            "Every browser has a JavaScript engine, so you can start with nothing but a browser and a text editor."
          ],
          "examples": [
            {
              "title": "What is JavaScript? in Action",
              "lang": "JavaScript",
              "code": "const message = \"Hello, JavaScript!\";\nconsole.log(message);",
              "output": "Hello, JavaScript!"
            }
          ],
          "commonErrors": [
            "Thinking JavaScript is only for websites. It runs almost everywhere."
          ],
          "practice": "Open DevTools on any site and run `document.title` in the Console.",
          "solution": "// In the Console:\ndocument.title\n// or in code:\nconsole.log('Hello from JS');",
          "recap": "You learned the core behavior and best practices for What is JavaScript?."
        },
        {
          "title": "JavaScript vs Java",
          "overview": "Despite the name, they are different languages. The name 'JavaScript' was a marketing choice in 1995. Java is compiled, statically typed and used for Android and enterprise back ends; JavaScript is dynamically typed and interpreted by browsers and Node.",
          "steps": [
            "Their syntax looks similar (both use braces and `if`/`for`), but the type systems, runtimes and standard libraries are unrelated. Learning one doesn't automatically teach you the other."
          ],
          "examples": [
            {
              "title": "JavaScript vs Java in Action",
              "lang": "JavaScript",
              "code": "const language = \"JavaScript\";\nconsole.log(language);",
              "output": "JavaScript"
            }
          ],
          "commonErrors": [
            "Searching for Java tutorials when you want JavaScript."
          ],
          "practice": "List three differences between the two languages in your own words.",
          "solution": "// 1. JS is dynamically typed; Java is statically typed.\n// 2. JS runs in browsers/Node; Java runs on the JVM.\n// 3. JS is prototype-based; Java is class-based.\nconsole.log('Different languages, similar names');",
          "recap": "You learned the core behavior and best practices for JavaScript vs Java."
        },
        {
          "title": "Where JavaScript runs",
          "overview": "JavaScript needs an engine. Browsers have one (V8 in Chrome/Edge, SpiderMonkey in Firefox, JavaScriptCore in Safari). Node.js, Deno and Bun embed engines to run JavaScript on servers and computers.",
          "steps": [
            "The language is the same everywhere, but each environment provides different APIs: browsers give `document`, `window` and `fetch`; Node gives `fs`, `http` and `process`."
          ],
          "examples": [
            {
              "title": "Where JavaScript runs in Action",
              "lang": "JavaScript",
              "code": "console.log(typeof window);   // 'object' in a browser, 'undefined' in Node\nconsole.log(typeof process);  // 'undefined' in a browser, 'object' in Node",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Using `document` in Node.js or `fs` in the browser."
          ],
          "practice": "Run `typeof window` in the browser console and `typeof process` in Node.",
          "solution": "console.log(typeof window);   // 'object' in a browser, 'undefined' in Node\nconsole.log(typeof process);  // 'undefined' in a browser, 'object' in Node",
          "recap": "You learned the core behavior and best practices for Where JavaScript runs."
        },
        {
          "title": "Browser console and DevTools",
          "overview": "DevTools (F12) is your built-in workshop. The Console runs JavaScript and shows messages; Elements inspects and edits HTML/CSS live; Network lists every request; Sources lets you set breakpoints.",
          "steps": [
            "Type code straight into the Console to experiment safely. Errors show a message and a clickable file:line."
          ],
          "examples": [
            {
              "title": "Browser console and DevTools in Action",
              "lang": "JavaScript",
              "code": "console.log('info');\nconsole.warn('careful');\nconsole.error('something broke');\nconsole.table([{ id: 1, n: 'A' }, { id: 2, n: 'B' }]);",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Forgetting that changes made in DevTools disappear on reload."
          ],
          "practice": "Open DevTools on any page, change a heading in Elements and read its text from the Console.",
          "solution": "// Elements tab: double-click the heading and edit it, then in Console:\ndocument.querySelector('h1').textContent",
          "recap": "You learned the core behavior and best practices for Browser console and DevTools."
        },
        {
          "title": "Node.js overview",
          "overview": "Node.js runs JavaScript on your computer, with modules like `fs`, `http` and `os`, and npm for packages. Install the LTS version and check `node -v`.",
          "steps": [
            "Use it for scripts, tools and servers. `node` alone starts a REPL for quick tests."
          ],
          "examples": [
            {
              "title": "Node.js overview in Action",
              "lang": "JavaScript",
              "code": "const os = require('os');\nconsole.log(os.platform(), os.cpus().length + ' CPUs');",
              "output": "linux 4 CPUs (varies by machine)"
            }
          ],
          "commonErrors": [
            "Installing a non-LTS version for production work."
          ],
          "practice": "Run `node -v`, open the REPL and compute `2 ** 10`.",
          "solution": "// terminal: node -v\n// REPL: node, then type:\nconsole.log(2 ** 10); // 1024",
          "recap": "You learned the core behavior and best practices for Node.js overview."
        },
        {
          "title": "Setting up VS Code",
          "overview": "VS Code is a free editor. Install Node.js, then VS Code, open a folder, create `index.js` and run it with `node index.js` in the integrated terminal (Ctrl+`).",
          "steps": [
            "Helpful extensions: ESLint (finds problems) and Prettier (formats code). Turn on format-on-save."
          ],
          "examples": [
            {
              "title": "Setting up VS Code in Action",
              "lang": "JavaScript",
              "code": "// 1. mkdir hello && cd hello && code .\n// 2. create index.js containing: console.log('It works!');\n// 3. in the terminal run: node index.js",
              "output": "It works!"
            }
          ],
          "commonErrors": [
            "Saving the file with the wrong extension (e.g. `.txt`)."
          ],
          "practice": "Create `hello.js`, print your name and run it from the terminal.",
          "solution": "// hello.js\nconsole.log('My name is Asha');\n// terminal: node hello.js",
          "recap": "You learned the core behavior and best practices for Setting up VS Code."
        },
        {
          "title": "Your first JavaScript program",
          "overview": "A program is a list of instructions the engine runs top to bottom. Start with `console.log`, then add variables and a small calculation. In a web page, add `<script src=\"app.js\"></script>` before `</body>`.",
          "steps": [
            "Read error messages: they point to the line that failed."
          ],
          "examples": [
            {
              "title": "Your first JavaScript program in Action",
              "lang": "JavaScript",
              "code": "let name = 'Asha';\nconsole.log('Hello, ' + name + '!');\nname = 'Ravi';\nconsole.log('Hello, ' + name + '!');",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Typing a curly quote or missing a bracket, causing a SyntaxError."
          ],
          "practice": "Store your name and age in variables and print a sentence with them.",
          "solution": "let name = 'Asha';\nlet age = 21;\nconsole.log(`${name} is ${age} years old.`);",
          "recap": "You learned the core behavior and best practices for Your first JavaScript program."
        },
        {
          "title": "Comments and code style",
          "overview": "Use `//` for single-line and `/* */` for multi-line comments. Good comments explain why something is done, not what the code obviously does.",
          "steps": [
            "Consistent style helps readers: camelCase names, 2-space indentation, semicolons used consistently and short functions. Let Prettier handle formatting."
          ],
          "examples": [
            {
              "title": "Comments and code style in Action",
              "lang": "JavaScript",
              "code": "// Price after 18% tax (GST rate)\nconst price = 100;\nconst total = price * 1.18;\n/* multi-line\n   comment */\nconsole.log(total);",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Leaving outdated comments that contradict the code."
          ],
          "practice": "Add comments to a snippet explaining the reason for each non-obvious line.",
          "solution": "const price = 100;\n// Total with 18% GST added\nconst total = price * 1.18;\n// Round to 2 decimals for display\nconsole.log(total.toFixed(2));",
          "recap": "You learned the core behavior and best practices for Comments and code style."
        }
      ],
      "practicalTask": {
        "title": "JavaScript Foundations Mini-Challenge",
        "goal": "Apply JavaScript Foundations concepts inside the Techspace JavaScript Playground.",
        "steps": [
          "Open the Coding Playground in Web/JS mode.",
          "Pick two concepts from 1. JavaScript Foundations and combine them in a small working snippet.",
          "Test edge cases and verify console output."
        ]
      },
      "quiz": [
        {
          "q": "Where can JavaScript run today?",
          "options": [
            "Only inside Chrome",
            "In web browsers and server runtimes like Node.js",
            "Only on Windows"
          ],
          "answer": 1,
          "explanation": "JavaScript runs in every browser and on servers via Node.js, Deno, and Bun."
        }
      ]
    },
    {
      "title": "2. Variables and Data Types",
      "summary": "8 interactive lessons covering Variables and Data Types",
      "lessons": [
        {
          "title": "var, let, and const",
          "overview": "`const` creates a binding that can't be reassigned; `let` creates one that can; `var` is the old form with function scope and hoisting quirks. Use `const` by default, `let` when the value must change, and avoid `var`.",
          "steps": [
            "`const` doesn't make objects immutable: you can still change their contents. Both `let` and `const` are block-scoped and can't be used before their declaration (temporal dead zone)."
          ],
          "examples": [
            {
              "title": "var, let, and const in Action",
              "lang": "JavaScript",
              "code": "let score = 10;\nscore = 12;\nconst player = \"Mia\";\nconsole.log(score, player);",
              "output": "12 Mia"
            }
          ],
          "commonErrors": [
            "Using `var` in loops and getting a shared variable in callbacks."
          ],
          "practice": "Declare each kind, try to reassign it, and note which ones throw.",
          "recap": "You learned the core behavior and best practices for var, let, and const."
        },
        {
          "title": "Variable naming rules",
          "overview": "Names can contain letters, digits, `_` and `$`, can't start with a digit, can't be reserved words (`class`, `let`) and are case-sensitive. The convention is camelCase for variables and functions, PascalCase for classes and UPPER_SNAKE_CASE for constants.",
          "steps": [
            "Choose names that explain meaning: `totalPrice`, not `tp`. Boolean names read well as questions: `isActive`, `hasAccess`."
          ],
          "examples": [
            {
              "title": "Variable naming rules in Action",
              "lang": "JavaScript",
              "code": "let userName = 'Asha';\nlet user_name = 'Ravi';\nconsole.log(userName !== user_name);\n// let 1st = 5;  // SyntaxError",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Using vague names like `data2` or `temp` throughout a program."
          ],
          "practice": "Rename `x`, `y2` and `fn1` in a small snippet to meaningful names.",
          "solution": "// Before: let x = 5, y2 = 10; function fn1(){}\nlet itemCount = 5, totalPrice = 10;\nfunction calculateTotal() {}\nconsole.log(itemCount, totalPrice);",
          "recap": "You learned the core behavior and best practices for Variable naming rules."
        },
        {
          "title": "Primitive data types",
          "overview": "JavaScript has seven primitives: `string`, `number`, `bigint`, `boolean`, `undefined`, `null` and `symbol`. Primitives are immutable and compared by value. Everything else (objects, arrays, functions) is an object, compared by reference.",
          "steps": [
            "Use `bigint` for integers beyond 2^53. Strings and numbers have wrapper methods, which is why `'hi'.toUpperCase()` works."
          ],
          "examples": [
            {
              "title": "Primitive data types in Action",
              "lang": "JavaScript",
              "code": "const name = \"Asha\";\nconst age = 18;\nconst active = true;\nconsole.log(typeof name, typeof age, typeof active);",
              "output": "string number boolean"
            }
          ],
          "commonErrors": [
            "Mixing `number` and `bigint` in one calculation, which throws."
          ],
          "practice": "Log `typeof` for one example of each primitive.",
          "recap": "You learned the core behavior and best practices for Primitive data types."
        },
        {
          "title": "typeof operator",
          "overview": "`typeof` returns the type of a value as a string: `'number'`, `'string'`, `'boolean'`, `'undefined'`, `'function'`, `'object'`, `'symbol'`, `'bigint'`. Two quirks: `typeof null` is `'object'`, and arrays are also `'object'`.",
          "steps": [
            "Use `Array.isArray(x)` for arrays and `x === null` for null. `typeof` on an undeclared variable is safe and returns `'undefined'`."
          ],
          "examples": [
            {
              "title": "typeof operator in Action",
              "lang": "JavaScript",
              "code": "console.log(typeof 42, typeof 'hi', typeof true);\nconsole.log(typeof undefined, typeof null);\nconsole.log(typeof [], Array.isArray([]));",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Using `typeof x === 'object'` to detect real objects without excluding `null`."
          ],
          "practice": "Write `kind(x)` that returns 'array', 'null' or the normal typeof result.",
          "recap": "You learned the core behavior and best practices for typeof operator."
        },
        {
          "title": "Undefined and null",
          "overview": "`undefined` means 'no value has been assigned'; JavaScript uses it for missing arguments, uninitialised variables and absent properties. `null` is an intentional 'no value' set by the programmer.",
          "steps": [
            "`null == undefined` is true but `null === undefined` is false. Check both with `x == null` or `x ?? default`."
          ],
          "examples": [
            {
              "title": "Undefined and null in Action",
              "lang": "JavaScript",
              "code": "let a;\nconst b = null;\nconsole.log(a, b);\nconsole.log(a == b, a === b);",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Checking `if (value)` when `0` or `''` are valid values."
          ],
          "practice": "Write a function that returns `null` when nothing is found and test with `??`.",
          "recap": "You learned the core behavior and best practices for Undefined and null."
        },
        {
          "title": "Type conversion",
          "overview": "Explicit conversion uses `Number()`, `String()`, `Boolean()`, `parseInt` and `parseFloat`. `Number('')` is `0` and `Number('abc')` is `NaN`, while `parseInt('12px')` gives `12`.",
          "steps": [
            "Always validate converted numbers with `Number.isNaN`. For form input, convert once and use the converted value."
          ],
          "examples": [
            {
              "title": "Type conversion in Action",
              "lang": "JavaScript",
              "code": "console.log(Number('42') + 1);\nconsole.log(Number('abc'));\nconsole.log(String(99) + '!');\nconsole.log(parseInt('15px'));",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Doing math on form input strings without converting them."
          ],
          "practice": "Convert `'42'`, `''`, `'4px'` and `null` to numbers and explain each result.",
          "recap": "You learned the core behavior and best practices for Type conversion."
        },
        {
          "title": "Type coercion",
          "overview": "Coercion is JavaScript converting a value's type automatically. With `+`, if either side is a string, the other side becomes a string and they are joined. With `-`, `*` and `/`, both sides become numbers.",
          "steps": [
            "This is why `'5' + 2` is `'52'` but `'5' - 2` is `3`. Comparisons with `==` coerce too, which is why strict `===` is safer.",
            "You don't need to memorise every rule. Convert types yourself with `Number()` and `String()` so the result is obvious to the next reader."
          ],
          "examples": [
            {
              "title": "Type coercion in Action",
              "lang": "JavaScript",
              "code": "console.log('5' + 2);\nconsole.log('5' - 2);\nconsole.log(true + 1);\nconsole.log([] + {});",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Adding a number to input from a form. Input values are strings, so `'2' + 3` gives `'23'`."
          ],
          "practice": "Predict `'3' * '4'`, `[] + 1` and `true + true`, then run them and explain each result.",
          "recap": "You learned the core behavior and best practices for Type coercion."
        },
        {
          "title": "Truthy and falsy values",
          "overview": "Conditions like `if (x)` don't need a real boolean. JavaScript converts the value: the falsy ones are `false`, `0`, `-0`, `0n`, `''`, `null`, `undefined` and `NaN`. Everything else is truthy.",
          "steps": [
            "This is handy for checks such as `if (name)` for a non-empty string. But it can hide bugs: `if (count)` treats a valid `0` as missing. Use explicit checks like `count !== undefined` or `??` when `0` or `''` are legal.",
            "Surprising truthy values include `'0'`, `'false'`, `[]` and `{}`. An empty array is truthy, so check `arr.length`."
          ],
          "examples": [
            {
              "title": "Truthy and falsy values in Action",
              "lang": "JavaScript",
              "code": "for (const v of [0, '', null, 'hi', [], '0']) {\n  console.log(JSON.stringify(v), Boolean(v));\n}",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Writing `if (arr)` to test for an empty array. Use `arr.length > 0`."
          ],
          "practice": "Write `isEmpty(value)` that returns true for `''`, `[]`, `{}`, `null` and `undefined`, but false for `0` and `false`.",
          "recap": "You learned the core behavior and best practices for Truthy and falsy values."
        }
      ],
      "practicalTask": {
        "title": "Variables and Data Types Mini-Challenge",
        "goal": "Apply Variables and Data Types concepts inside the Techspace JavaScript Playground.",
        "steps": [
          "Open the Coding Playground in Web/JS mode.",
          "Pick two concepts from 2. Variables and Data Types and combine them in a small working snippet.",
          "Test edge cases and verify console output."
        ]
      },
      "quiz": []
    },
    {
      "title": "3. Operators",
      "summary": "8 interactive lessons covering Operators",
      "lessons": [
        {
          "title": "Arithmetic operators",
          "overview": "Besides `+ - * /`, JavaScript has `%` (remainder), `**` (power) and `++`/`--`. The remainder operator is great for even/odd checks (`n % 2`) and wrapping around, like clock hours.",
          "steps": [
            "All numbers are 64-bit floats, so `0.1 + 0.2` is `0.30000000000000004`. For money, work in whole units (paise or cents) or round with `toFixed`. Dividing by zero gives `Infinity`, not an error."
          ],
          "examples": [
            {
              "title": "Arithmetic operators in Action",
              "lang": "JavaScript",
              "code": "console.log(7 % 3, 2 ** 5);\nconsole.log(0.1 + 0.2);\nconsole.log((0.1 + 0.2).toFixed(2));",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Trusting floating-point results for exact decimal comparisons."
          ],
          "practice": "Write `isEven(n)`, and compute a total with 18% tax correctly rounded to 2 decimals.",
          "recap": "You learned the core behavior and best practices for Arithmetic operators."
        },
        {
          "title": "Assignment operators",
          "overview": "`=` assigns; compound operators (`+=`, `-=`, `*=`, `/=`, `%=`, `**=`) update a value using itself. Newer logical assignments are `??=`, `||=` and `&&=`.",
          "steps": [
            "`x++` returns the old value and then adds, while `++x` adds first and returns the new value. Use them as separate statements to avoid confusion."
          ],
          "examples": [
            {
              "title": "Assignment operators in Action",
              "lang": "JavaScript",
              "code": "let x = 10;\nx += 5;\nx *= 2;\nx++;\nconsole.log(x);",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Confusing `=` (assign) with `===` (compare) in an `if`."
          ],
          "practice": "Use `??=` to give an options object default values.",
          "recap": "You learned the core behavior and best practices for Assignment operators."
        },
        {
          "title": "Comparison operators",
          "overview": "`===` (strict equality) compares value and type with no conversion. `==` (loose equality) converts types first using complicated rules, which creates surprises like `0 == ''` being true.",
          "steps": [
            "Use `===` and `!==` by default. The one common exception is `x == null`, which conveniently checks both `null` and `undefined`.",
            "Objects and arrays are compared by reference, not content, so `[1] === [1]` is `false`. Strings compare by character code, and `NaN` is not equal to anything, even itself: use `Number.isNaN`."
          ],
          "examples": [
            {
              "title": "Comparison operators in Action",
              "lang": "JavaScript",
              "code": "console.log(5 == '5', 5 === '5');\nconsole.log(0 == false, 0 === false);\nconsole.log(10 > 9, 'a' < 'b');",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Comparing two objects with `===` to see whether their contents match. Compare fields, or use `JSON.stringify` for simple data."
          ],
          "practice": "Predict `[] == false`, `null == 0`, `'1' === 1` and `NaN === NaN`, then run them.",
          "recap": "You learned the core behavior and best practices for Comparison operators."
        },
        {
          "title": "Logical operators",
          "overview": "`&&`, `||` and `!` don't just return true/false: `&&` returns the first falsy operand (or the last), `||` returns the first truthy operand (or the last). This is called short-circuit evaluation: the right side runs only if needed.",
          "steps": [
            "That allows patterns such as `user && user.name` as a guard and `name || 'Guest'` as a default. Use `??` when `0` or `''` are valid values."
          ],
          "examples": [
            {
              "title": "Logical operators in Action",
              "lang": "JavaScript",
              "code": "console.log(true && 'yes');\nconsole.log(0 || 'fallback');\nconsole.log(!0);",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Assuming `a || b` always gives a boolean."
          ],
          "practice": "Predict `0 || 'x'`, `'a' && 'b'`, `null ?? 5` and `!!'0'`, then check.",
          "recap": "You learned the core behavior and best practices for Logical operators."
        },
        {
          "title": "Nullish coalescing",
          "overview": "`a ?? b` returns `b` only when `a` is `null` or `undefined`. It was added because `||` treats every falsy value as missing, including `0`, `''` and `false`, which are often valid.",
          "steps": [
            "Use `??` for defaults such as a count, a volume of `0` or an empty text field. Use `||` only when any falsy value should trigger the fallback.",
            "The assignment form `x ??= 5` sets a value only if it is currently nullish."
          ],
          "examples": [
            {
              "title": "Nullish coalescing in Action",
              "lang": "JavaScript",
              "code": "const count = 0;\nconsole.log(count || 10);  // 10 (wrong)\nconsole.log(count ?? 10);  // 0 (right)",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Using `||` for a default and accidentally replacing a real `0`."
          ],
          "practice": "Write `getVolume(settings)` returning `settings.volume` or 50, and make sure a volume of 0 is respected.",
          "recap": "You learned the core behavior and best practices for Nullish coalescing."
        },
        {
          "title": "Optional chaining",
          "overview": "Reading a property of `undefined` throws a `TypeError`. `?.` prevents that by stopping the chain and returning `undefined` as soon as something is `null` or `undefined`.",
          "steps": [
            "It works in three forms: `obj?.prop`, `obj?.[key]` and `fn?.()`. Combine it with `??` to give a default: `user?.address?.city ?? 'Unknown'`.",
            "Don't overuse it. If data must exist, let the error show, because silent `undefined` values can hide real bugs."
          ],
          "examples": [
            {
              "title": "Optional chaining in Action",
              "lang": "JavaScript",
              "code": "const user = { profile: { city: 'Chittoor' } };\nconsole.log(user.profile?.city);\nconsole.log(user.address?.street);\nconsole.log(user.greet?.());",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Chaining `?.` everywhere, which makes broken data look normal."
          ],
          "practice": "Given nested API data with some missing parts, print each user's city or 'Unknown' without errors.",
          "recap": "You learned the core behavior and best practices for Optional chaining."
        },
        {
          "title": "Ternary operator",
          "overview": "`condition ? valueIfTrue : valueIfFalse` is an expression, so it can be used inside template strings, arguments and returns, unlike `if` statements.",
          "steps": [
            "It's great for short choices. Nesting ternaries quickly becomes unreadable: switch to `if/else` or a lookup object."
          ],
          "examples": [
            {
              "title": "Ternary operator in Action",
              "lang": "JavaScript",
              "code": "const age = 20;\nconst label = age >= 18 ? 'adult' : 'minor';\nconsole.log(label);",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Nesting ternaries three levels deep."
          ],
          "practice": "Write a function returning 'Adult', 'Teen' or 'Child' using one clear structure.",
          "recap": "You learned the core behavior and best practices for Ternary operator."
        },
        {
          "title": "Operator precedence",
          "overview": "Precedence decides which operator runs first: grouping `()`, then `**`, then `* / %`, then `+ -`, then comparisons, then `&&`, then `||`, then `??` and assignment. `&&` binds tighter than `||`.",
          "steps": [
            "When in doubt, add parentheses. Clear code is better than memorised rules."
          ],
          "examples": [
            {
              "title": "Operator precedence in Action",
              "lang": "JavaScript",
              "code": "console.log(2 + 3 * 4);\nconsole.log((2 + 3) * 4);\nconsole.log(true || false && false);",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Expecting `a || b && c` to run left to right."
          ],
          "practice": "Predict `2 + 3 * 4 ** 2` and `true || false && false`, then check.",
          "recap": "You learned the core behavior and best practices for Operator precedence."
        }
      ],
      "practicalTask": {
        "title": "Operators Mini-Challenge",
        "goal": "Apply Operators concepts inside the Techspace JavaScript Playground.",
        "steps": [
          "Open the Coding Playground in Web/JS mode.",
          "Pick two concepts from 3. Operators and combine them in a small working snippet.",
          "Test edge cases and verify console output."
        ]
      },
      "quiz": []
    },
    {
      "title": "4. Control Flow",
      "summary": "7 interactive lessons covering Control Flow",
      "lessons": [
        {
          "title": "if, else if, else",
          "overview": "Branches are tested in order and only the first true one runs. Because of that, put specific conditions first and the broadest last. `else` catches everything left.",
          "steps": [
            "Braces are optional for one-line bodies but recommended. Early returns (`if (!x) return;`) keep code flat and easier to read than deep nesting."
          ],
          "examples": [
            {
              "title": "if, else if, else in Action",
              "lang": "JavaScript",
              "code": "const marks = 72;\nif (marks >= 90) console.log('A');\nelse if (marks >= 70) console.log('B');\nelse console.log('C');",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Ordering conditions badly, so a broad test hides a more specific one."
          ],
          "practice": "Write `grade(marks)` that returns A, B, C or Fail, and handles invalid input first.",
          "recap": "You learned the core behavior and best practices for if, else if, else."
        },
        {
          "title": "switch statement",
          "overview": "`switch` compares a value against several `case` labels using strict equality and runs the matching block. Without `break`, execution 'falls through' into the next case, which is sometimes useful for grouping.",
          "steps": [
            "Use `switch` for many fixed choices of one value, like menu options or days. For ranges or complex conditions, `if/else` is clearer. `default` handles everything unmatched."
          ],
          "examples": [
            {
              "title": "switch statement in Action",
              "lang": "JavaScript",
              "code": "const day = 3;\nswitch (day) {\n  case 1: console.log('Mon'); break;\n  case 3: console.log('Wed'); break;\n  default: console.log('Other');\n}",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Forgetting `break`, so several cases run."
          ],
          "practice": "Write `dayType(n)` returning 'weekend' for 6 and 7 using fall-through, 'weekday' otherwise.",
          "recap": "You learned the core behavior and best practices for switch statement."
        },
        {
          "title": "for loop",
          "overview": "A classic `for` has three parts: initialisation, condition and update. It's best when you need the index or a known count. `for...of` iterates values of arrays and strings; `for...in` iterates object keys.",
          "steps": [
            "Watch out for off-by-one errors: an array of length `n` has indexes `0` to `n - 1`, so the condition is `i < n`. Prefer `for...of` or array methods when you don't need the index."
          ],
          "examples": [
            {
              "title": "for loop in Action",
              "lang": "JavaScript",
              "code": "for (let i = 1; i <= 3; i++) console.log('Round', i);\nfor (const fruit of ['apple', 'mango']) console.log(fruit);",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Using `<=` with `array.length` and reading past the end."
          ],
          "practice": "Print the multiplication table of 7, then the sum of an array using `for...of`.",
          "recap": "You learned the core behavior and best practices for for loop."
        },
        {
          "title": "while loop",
          "overview": "`while (condition)` repeats while its condition is true and checks before every pass, so it may never run. It's ideal when you don't know the number of repetitions in advance, such as reading until data runs out.",
          "steps": [
            "Always make sure something inside the loop moves toward ending it, otherwise the page freezes. `break` is a safety exit."
          ],
          "examples": [
            {
              "title": "while loop in Action",
              "lang": "JavaScript",
              "code": "let n = 3;\nwhile (n > 0) {\n  console.log(n);\n  n--;\n}\nconsole.log('Go!');",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Forgetting to update the variable, creating an infinite loop."
          ],
          "practice": "Use `while` to count how many times you can halve 100 before it drops below 1.",
          "recap": "You learned the core behavior and best practices for while loop."
        },
        {
          "title": "do...while loop",
          "overview": "`do { ... } while (condition)` runs the body first and then checks the condition, so it always runs at least once. That suits tasks like 'ask for input until valid'.",
          "steps": [
            "Remember the semicolon-less syntax: the `while (...)` follows the closing brace."
          ],
          "examples": [
            {
              "title": "do...while loop in Action",
              "lang": "JavaScript",
              "code": "let i = 10;\ndo {\n  console.log('ran with', i);\n  i++;\n} while (i < 5);",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Using it where zero repetitions should be possible."
          ],
          "practice": "Generate random numbers until you get one above 0.9, counting the tries.",
          "recap": "You learned the core behavior and best practices for do...while loop."
        },
        {
          "title": "break and continue",
          "overview": "`break` leaves the nearest loop (or `switch`) immediately. `continue` skips the rest of the current iteration and moves to the next. Labels let you break out of nested loops.",
          "steps": [
            "Use them sparingly: often a clearer condition or `find`/`some` gets the same result."
          ],
          "examples": [
            {
              "title": "break and continue in Action",
              "lang": "JavaScript",
              "code": "for (let i = 1; i <= 6; i++) {\n  if (i === 2) continue;\n  if (i === 5) break;\n  console.log(i);\n}",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Using `continue` in `forEach`; it needs `return` instead."
          ],
          "practice": "Print numbers 1-20, skipping multiples of 3 and stopping at 15.",
          "recap": "You learned the core behavior and best practices for break and continue."
        },
        {
          "title": "Nested loops",
          "overview": "A nested loop runs the inner loop completely for each iteration of the outer loop, so the total work is outer × inner. They handle grids, tables and combinations.",
          "steps": [
            "Be careful with large inputs: two loops over 10,000 items means 100 million steps. Use different variable names (`i`, `j`) for each loop."
          ],
          "examples": [
            {
              "title": "Nested loops in Action",
              "lang": "JavaScript",
              "code": "for (let r = 1; r <= 3; r++) {\n  let row = '';\n  for (let c = 1; c <= 3; c++) row += r * c + ' ';\n  console.log(row);\n}",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Reusing the same counter name in inner and outer loops."
          ],
          "practice": "Print a 5x5 multiplication table and a triangle of stars.",
          "recap": "You learned the core behavior and best practices for Nested loops."
        }
      ],
      "practicalTask": {
        "title": "Control Flow Mini-Challenge",
        "goal": "Apply Control Flow concepts inside the Techspace JavaScript Playground.",
        "steps": [
          "Open the Coding Playground in Web/JS mode.",
          "Pick two concepts from 4. Control Flow and combine them in a small working snippet.",
          "Test edge cases and verify console output."
        ]
      },
      "quiz": []
    },
    {
      "title": "5. Strings",
      "summary": "7 interactive lessons covering Strings",
      "lessons": [
        {
          "title": "Creating strings",
          "overview": "Strings can use `'single'`, `\"double\"` or `` `backticks` ``. Backticks support interpolation (`${}`) and multi-line text. Escape special characters with `\\`: `\\n` (newline), `\\t` (tab), `\\'`.",
          "steps": [
            "Strings are immutable, so operations produce new strings."
          ],
          "examples": [
            {
              "title": "Creating strings in Action",
              "lang": "JavaScript",
              "code": "const a = 'single', b = \"double\";\nconst c = `backtick`;\nconsole.log(a, b, c);\nconsole.log('line1\\nline2');\nconsole.log('It\\'s fine');",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Mixing quote types without escaping, e.g. `'It's'`."
          ],
          "practice": "Create a three-line string using a template literal.",
          "recap": "You learned the core behavior and best practices for Creating strings."
        },
        {
          "title": "Template literals",
          "overview": "Template literals use backticks. Inside `${}` you can put any expression: variables, math, function calls or even ternaries. They also keep line breaks, so multi-line text no longer needs `\\n` or `+`.",
          "steps": [
            "They are the easiest way to build messages, HTML snippets and URLs. For user-supplied text in HTML, escape it first, since templates don't do that for you.",
            "Tagged templates (`tag`text ${x}``) let a function process the pieces. Libraries use this for styling and SQL."
          ],
          "examples": [
            {
              "title": "Template literals in Action",
              "lang": "JavaScript",
              "code": "const item = 'pen', qty = 3, price = 5;\nconsole.log(`${qty} x ${item} = ₹${qty * price}`);",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Using normal quotes and expecting `${name}` to work. It only works inside backticks."
          ],
          "practice": "Build an invoice line like `3 x Pen = ₹15 (tax ₹2.70)` using variables and a calculation inside `${}`.",
          "recap": "You learned the core behavior and best practices for Template literals."
        },
        {
          "title": "String indexing and length",
          "overview": "Each character has an index starting at 0: `s[0]` is the first, `s.length - 1` the last (or `s.at(-1)`). `length` counts UTF-16 units. Assigning `s[0] = 'x'` silently does nothing because strings are immutable.",
          "steps": [
            "Use `slice(start, end)` to cut part of a string."
          ],
          "examples": [
            {
              "title": "String indexing and length in Action",
              "lang": "JavaScript",
              "code": "const s = 'JavaScript';\nconsole.log(s[0], s.length, s.at(-1));\nconsole.log(s.charAt(4));",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Using `s[s.length]`, which is `undefined`."
          ],
          "practice": "Print the first, last and middle character of a word.",
          "recap": "You learned the core behavior and best practices for String indexing and length."
        },
        {
          "title": "String methods",
          "overview": "Strings are immutable: every method returns a new string and the original is never changed. Useful ones: `trim`, `toUpperCase`, `toLowerCase`, `slice`, `padStart`, `repeat` and `includes`.",
          "steps": [
            "Chain them for clean pipelines: `input.trim().toLowerCase()`. Remember to store the result, because calling a method alone does nothing visible."
          ],
          "examples": [
            {
              "title": "String methods in Action",
              "lang": "JavaScript",
              "code": "const s = '  Hello JS  ';\nconsole.log(s.trim().toUpperCase());\nconsole.log(s.includes('JS'));\nconsole.log(s.trim().slice(0, 5));",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Calling `s.toUpperCase()` without saving the result."
          ],
          "practice": "Normalise a username: trim, lowercase and replace spaces with underscores.",
          "recap": "You learned the core behavior and best practices for String methods."
        },
        {
          "title": "Searching strings",
          "overview": "`indexOf` returns the position of the first match or `-1`. `includes`, `startsWith` and `endsWith` return booleans and are easier to read for yes/no questions. `lastIndexOf` searches from the end.",
          "steps": [
            "These are case-sensitive, so lowercase both sides when needed. For patterns, use regular expressions."
          ],
          "examples": [
            {
              "title": "Searching strings in Action",
              "lang": "JavaScript",
              "code": "const s = 'learn javascript';\nconsole.log(s.indexOf('java'), s.indexOf('xyz'));\nconsole.log(s.startsWith('learn'), s.endsWith('js'));",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Writing `if (s.indexOf(x))`: index 0 is falsy and -1 is truthy."
          ],
          "practice": "Check whether an email ends with '.com' and find the position of '@'.",
          "recap": "You learned the core behavior and best practices for Searching strings."
        },
        {
          "title": "Replacing and splitting",
          "overview": "`replace` changes only the first match unless you use a global regex; `replaceAll` changes every match. `split(separator)` turns a string into an array, and `join` reverses that.",
          "steps": [
            "Splitting on `''` gives characters; on `' '` gives words. A good combination for reversing words is `split(' ').reverse().join(' ')`."
          ],
          "examples": [
            {
              "title": "Replacing and splitting in Action",
              "lang": "JavaScript",
              "code": "const s = 'a-b-c';\nconsole.log(s.replace('-', '+'));\nconsole.log(s.replaceAll('-', '+'));\nconsole.log(s.split('-').reverse().join('-'));",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Expecting `replace('a','b')` to replace all occurrences."
          ],
          "practice": "Turn 'hello world' into 'Hello World' using `split`, `map` and `join`.",
          "recap": "You learned the core behavior and best practices for Replacing and splitting."
        },
        {
          "title": "Unicode and encoding",
          "overview": "JavaScript strings are UTF-16. Common characters take one unit; emoji and some symbols take two, so `'😀'.length` is 2. Spread (`[...s]`) and `codePointAt` handle full code points.",
          "steps": [
            "`encodeURIComponent` makes text safe for URLs; `normalize()` unifies accented letters."
          ],
          "examples": [
            {
              "title": "Unicode and encoding in Action",
              "lang": "JavaScript",
              "code": "const s = 'hi😀';\nconsole.log(s.length, [...s].length);\nconsole.log('A'.codePointAt(0), String.fromCodePoint(128512));\nconsole.log(encodeURIComponent('a b&c'));",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Counting characters with `length` for text containing emoji."
          ],
          "practice": "Compare the `length` of 'café' written two ways, then use `normalize`.",
          "recap": "You learned the core behavior and best practices for Unicode and encoding."
        }
      ],
      "practicalTask": {
        "title": "Strings Mini-Challenge",
        "goal": "Apply Strings concepts inside the Techspace JavaScript Playground.",
        "steps": [
          "Open the Coding Playground in Web/JS mode.",
          "Pick two concepts from 5. Strings and combine them in a small working snippet.",
          "Test edge cases and verify console output."
        ]
      },
      "quiz": []
    },
    {
      "title": "6. Arrays",
      "summary": "12 interactive lessons covering Arrays",
      "lessons": [
        {
          "title": "Creating arrays",
          "overview": "An array is an ordered list. Create one with a literal `[]`, `Array.from` or `new Array(n).fill(x)`. Items can be of mixed types, and `length` always reflects the highest index plus one.",
          "steps": [
            "Prefer literals for clarity. `new Array(3)` makes three empty slots, not three values, which behaves strangely with `map`."
          ],
          "examples": [
            {
              "title": "Creating arrays in Action",
              "lang": "JavaScript",
              "code": "const nums = [10, 20, 30];\nconsole.log(nums.length, nums[0], nums[nums.length - 1]);\nconsole.log(Array.from({ length: 3 }, (_, i) => i * 2));",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Using `new Array(3).map(...)`, which skips empty slots."
          ],
          "practice": "Create an array of the numbers 1 to 10 using `Array.from`, and a 3x3 grid of zeros.",
          "recap": "You learned the core behavior and best practices for Creating arrays."
        },
        {
          "title": "Indexing and updating",
          "overview": "Read with `arr[i]`, update with `arr[i] = v`. Reading beyond the end gives `undefined`; writing beyond it leaves holes. `at(-1)` reads from the end.",
          "steps": [
            "Use `indexOf`/`includes` to search and `length` to count."
          ],
          "examples": [
            {
              "title": "Indexing and updating in Action",
              "lang": "JavaScript",
              "code": "const a = ['x', 'y', 'z'];\na[1] = 'Y';\nconsole.log(a, a.indexOf('z'), a.includes('q'));\nconsole.log(a.at(-1));",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Setting `arr[arr.length + 5]`, which creates empty slots."
          ],
          "practice": "Replace the second item of an array and read the last item with `at(-1)`.",
          "recap": "You learned the core behavior and best practices for Indexing and updating."
        },
        {
          "title": "Array methods: push and pop",
          "overview": "`push` and `pop` work at the end of an array; `unshift` and `shift` at the start. All change the original array and return something: `push` returns the new length, `pop` returns the removed item.",
          "steps": [
            "End operations are fast. Start operations must move every other item, so they are slower on big arrays. Together, `push`/`pop` make a stack (last in, first out); `push`/`shift` make a queue."
          ],
          "examples": [
            {
              "title": "Array methods: push and pop in Action",
              "lang": "JavaScript",
              "code": "const a = [1, 2];\na.push(3);\nconsole.log(a);\nconsole.log(a.pop(), a);\na.unshift(0);\nconsole.log(a);",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Using the return value of `push` as if it were the array."
          ],
          "practice": "Reverse a string using a stack built with `push` and `pop`.",
          "recap": "You learned the core behavior and best practices for Array methods: push and pop."
        },
        {
          "title": "slice and splice",
          "overview": "The names are similar but the behaviour is different. `slice(start, end)` copies a section and leaves the original unchanged. `splice(start, deleteCount, ...items)` changes the original by removing and/or inserting items, and returns what it removed.",
          "steps": [
            "Both treat negative numbers as positions from the end. `slice` excludes the `end` index.",
            "Prefer non-mutating code in modern projects: `toSpliced` and `slice` plus spread give you the same results without changing the source array."
          ],
          "examples": [
            {
              "title": "slice and splice in Action",
              "lang": "JavaScript",
              "code": "const a = [1, 2, 3, 4, 5];\nconsole.log(a.slice(1, 3), a);\na.splice(1, 2, 'x');\nconsole.log(a);",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Using `splice` when you only want a copy. It modifies your data."
          ],
          "practice": "Remove the middle item of `[1,2,3,4,5]` with `splice`, then do the same without mutating using `slice` and spread.",
          "recap": "You learned the core behavior and best practices for slice and splice."
        },
        {
          "title": "forEach",
          "overview": "`forEach` calls a function for each item, giving you `(item, index, array)`. It returns `undefined`, so it is only for side effects like logging or updating the page.",
          "steps": [
            "It can't be stopped with `break` and doesn't wait for `await` inside it. For early exit use `for...of`, `some` or `find`; for new arrays use `map`."
          ],
          "examples": [
            {
              "title": "forEach in Action",
              "lang": "JavaScript",
              "code": "['a', 'b'].forEach((item, index) => {\n  console.log(index, item);\n});",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Using `await` inside `forEach` and expecting it to wait."
          ],
          "practice": "Print each item with its number, then rewrite the loop with `for...of` and `break` on a condition.",
          "recap": "You learned the core behavior and best practices for forEach."
        },
        {
          "title": "map",
          "overview": "`map` creates a new array by transforming each item with a callback. The result always has the same length as the original, and the original is not changed.",
          "steps": [
            "It is for transformations, not side effects. The callback must `return` a value; with an arrow function and no braces, the return is automatic."
          ],
          "examples": [
            {
              "title": "map in Action",
              "lang": "JavaScript",
              "code": "const numbers = [1, 2, 3];\nconst doubled = numbers.map(n => n * 2);\nconsole.log(doubled);",
              "output": "[2, 4, 6]"
            }
          ],
          "commonErrors": [
            "Using `map` just to loop, ignoring the result. Use `forEach`."
          ],
          "practice": "Turn an array of users into an array of their names, then into `<li>` strings.",
          "recap": "You learned the core behavior and best practices for map."
        },
        {
          "title": "filter",
          "overview": "`filter` keeps items for which the callback returns a truthy value and returns a new, shorter (or equal) array. The original stays unchanged.",
          "steps": [
            "Combine with `map` to select and transform: `users.filter(u => u.active).map(u => u.name)`."
          ],
          "examples": [
            {
              "title": "filter in Action",
              "lang": "JavaScript",
              "code": "const numbers = [1, 2, 3, 4];\nconst even = numbers.filter(n => n % 2 === 0);\nconsole.log(even);",
              "output": "[2, 4]"
            }
          ],
          "commonErrors": [
            "Returning the item instead of a boolean, which keeps falsy items out unexpectedly."
          ],
          "practice": "From a list of numbers keep the even ones that are greater than 10.",
          "recap": "You learned the core behavior and best practices for filter."
        },
        {
          "title": "find and findIndex",
          "overview": "`find` returns the first item whose callback returns true, or `undefined`. `findIndex` returns its position, or `-1`. They stop at the first match, so they're efficient. `some` and `every` return booleans.",
          "steps": [
            "Use `find` for objects looked up by id. Remember to handle `undefined`, since nothing may match."
          ],
          "examples": [
            {
              "title": "find and findIndex in Action",
              "lang": "JavaScript",
              "code": "const users = [{ id: 1, n: 'Ana' }, { id: 2, n: 'Raj' }];\nconsole.log(users.find(u => u.id === 2));\nconsole.log(users.findIndex(u => u.id === 9));",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Using `filter(...)[0]` instead of `find`, which processes the whole array."
          ],
          "practice": "Find the first user older than 30, and check whether every user has an email.",
          "recap": "You learned the core behavior and best practices for find and findIndex."
        },
        {
          "title": "reduce",
          "overview": "`reduce` folds an array into a single value. The callback receives an accumulator and the current item, and returns the new accumulator. The second argument is the starting value.",
          "steps": [
            "It can compute sums, group items into objects, flatten arrays or count occurrences. If a loop is clearer, use the loop."
          ],
          "examples": [
            {
              "title": "reduce in Action",
              "lang": "JavaScript",
              "code": "const numbers = [2, 3, 4];\nconst total = numbers.reduce((sum, n) => sum + n, 0);\nconsole.log(total);",
              "output": "9"
            }
          ],
          "commonErrors": [
            "Forgetting the initial value, which breaks on empty arrays."
          ],
          "practice": "Count how often each letter appears in a word using `reduce`.",
          "recap": "You learned the core behavior and best practices for reduce."
        },
        {
          "title": "sort and reverse",
          "overview": "`sort()` changes the array in place and, by default, compares items as strings, so `[10, 9, 1].sort()` gives `[1, 10, 9]`. For numbers, pass a compare function: negative means `a` comes first, positive means `b` comes first.",
          "steps": [
            "For objects, subtract a field (`a.age - b.age`) or use `localeCompare` for text. `reverse()` also changes the array in place.",
            "Modern JavaScript has `toSorted()` and `toReversed()` that return new arrays and leave the original alone."
          ],
          "examples": [
            {
              "title": "sort and reverse in Action",
              "lang": "JavaScript",
              "code": "const n = [10, 9, 1];\nconsole.log([...n].sort());\nconsole.log([...n].sort((a, b) => a - b));\nconsole.log([...n].reverse());",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Forgetting the compare function and sorting numbers alphabetically."
          ],
          "practice": "Sort an array of people by age, then by name for equal ages, without changing the original array.",
          "recap": "You learned the core behavior and best practices for sort and reverse."
        },
        {
          "title": "Array destructuring",
          "overview": "Array destructuring assigns by position: `const [a, b] = arr`. Skip items with extra commas, give defaults with `=`, and collect the rest with `...rest`.",
          "steps": [
            "It shines when a function returns several values (`const [x, y] = getPoint()`) and for swapping variables without a temp."
          ],
          "examples": [
            {
              "title": "Array destructuring in Action",
              "lang": "JavaScript",
              "code": "const [first, , third = 'none'] = ['x', 'y'];\nconsole.log(first, third);\nlet p = 1, q = 2;\n[p, q] = [q, p];\nconsole.log(p, q);",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Assuming a value exists at that index. Add defaults for safety."
          ],
          "practice": "Swap two variables, then take the first two items and the rest of an array.",
          "recap": "You learned the core behavior and best practices for Array destructuring."
        },
        {
          "title": "Spread and rest with arrays",
          "overview": "Spread expands an array in place: `[...a, ...b]` merges, `[...a]` copies. Rest collects leftovers in destructuring or parameters: `const [first, ...rest] = arr`.",
          "steps": [
            "The copy is shallow, so nested arrays are still shared."
          ],
          "examples": [
            {
              "title": "Spread and rest with arrays in Action",
              "lang": "JavaScript",
              "code": "const a = [1, 2], b = [...a, 3];\nconst [head, ...tail] = b;\nconsole.log(b, head, tail);\nconst copy = [...a]; copy.push(9);\nconsole.log(a, copy);",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Expecting a deep copy from `[...arr]`."
          ],
          "practice": "Merge two arrays, then split the first item from the rest.",
          "recap": "You learned the core behavior and best practices for Spread and rest with arrays."
        }
      ],
      "practicalTask": {
        "title": "Arrays Mini-Challenge",
        "goal": "Apply Arrays concepts inside the Techspace JavaScript Playground.",
        "steps": [
          "Open the Coding Playground in Web/JS mode.",
          "Pick two concepts from 6. Arrays and combine them in a small working snippet.",
          "Test edge cases and verify console output."
        ]
      },
      "quiz": []
    },
    {
      "title": "7. Objects",
      "summary": "7 interactive lessons covering Objects",
      "lessons": [
        {
          "title": "Object literals and properties",
          "overview": "An object groups related values under names. Add or change properties by assignment, remove them with `delete`, and test with `in` or `hasOwn`. Property names are strings (or symbols).",
          "steps": [
            "`const` stops you reassigning the variable, but you can still change the object's contents. Use `Object.freeze` to prevent changes."
          ],
          "examples": [
            {
              "title": "Object literals and properties in Action",
              "lang": "JavaScript",
              "code": "const car = { brand: 'Tata', year: 2022 };\ncar.color = 'blue';\ndelete car.year;\nconsole.log(car);",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Thinking `const obj` makes the object immutable."
          ],
          "practice": "Create a `book` object, add a property, delete one and check with `'title' in book`.",
          "recap": "You learned the core behavior and best practices for Object literals and properties."
        },
        {
          "title": "Accessing properties",
          "overview": "Dot notation (`obj.name`) is for fixed names; bracket notation (`obj[key]`) is for dynamic names or ones with spaces/symbols. Missing properties give `undefined`.",
          "steps": [
            "Use `?.` for safe deep access and `in`/`Object.hasOwn` to test existence."
          ],
          "examples": [
            {
              "title": "Accessing properties in Action",
              "lang": "JavaScript",
              "code": "const o = { name: 'Asha', 'home town': 'Chittoor' };\nconst key = 'name';\nconsole.log(o.name, o[key], o['home town']);",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Using `obj.key` when `key` is a variable."
          ],
          "practice": "Read a property using a variable name and a name containing a space.",
          "recap": "You learned the core behavior and best practices for Accessing properties."
        },
        {
          "title": "Methods and this",
          "overview": "A method is a function stored on an object. When you call `obj.method()`, JavaScript sets `this` to `obj`, so the method can read and change the object's own data.",
          "steps": [
            "The value of `this` is decided by how the function is called, not where it is written. If you pull a method out (`const f = obj.method; f()`), the link to `obj` is lost and `this` becomes `undefined` or the global object.",
            "Fix this with `bind`, a wrapper arrow function, or by using an arrow function where you want to keep the outer `this`."
          ],
          "examples": [
            {
              "title": "Methods and this in Action",
              "lang": "JavaScript",
              "code": "const user = {\n  name: 'Asha',\n  hi() { return 'Hi ' + this.name; }\n};\nconsole.log(user.hi());",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Passing `obj.method` as a callback and getting `undefined` for `this`."
          ],
          "practice": "Create a `counter` object with `count` and `inc()`. Then pass `counter.inc` to `setTimeout` and fix it with `bind`.",
          "recap": "You learned the core behavior and best practices for Methods and this."
        },
        {
          "title": "Nested objects",
          "overview": "Objects can hold objects and arrays, such as `user.address.city` or `user.orders[0].total`. Chain accesses, using `?.` where parts may be missing, and destructure deep values: `const { address: { city } } = user`.",
          "steps": [
            "Copies are shallow unless you use `structuredClone`."
          ],
          "examples": [
            {
              "title": "Nested objects in Action",
              "lang": "JavaScript",
              "code": "const user = { name: 'Asha', address: { city: 'Chittoor', geo: { lat: 13.2 } }, tags: ['a', 'b'] };\nconsole.log(user.address.geo.lat, user.tags[1]);\nconst { address: { city } } = user;\nconsole.log(city, user.job?.title);",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Changing a nested object in a 'copy' and altering the original."
          ],
          "practice": "Update a nested value immutably using spread at each level.",
          "recap": "You learned the core behavior and best practices for Nested objects."
        },
        {
          "title": "Object.keys, values, entries",
          "overview": "These static methods turn objects into arrays so you can use array tools. `keys` gives names, `values` gives values and `entries` gives `[key, value]` pairs. `Object.fromEntries` converts pairs back to an object.",
          "steps": [
            "Together they let you transform objects: `Object.fromEntries(Object.entries(o).map(...))`."
          ],
          "examples": [
            {
              "title": "Object.keys, values, entries in Action",
              "lang": "JavaScript",
              "code": "const o = { a: 1, b: 2 };\nconsole.log(Object.keys(o));\nconsole.log(Object.values(o));\nfor (const [k, v] of Object.entries(o)) console.log(k, v);",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Looping with `for...in`, which also visits inherited properties."
          ],
          "practice": "Double every value in `{ a: 1, b: 2, c: 3 }` using `entries` and `fromEntries`.",
          "recap": "You learned the core behavior and best practices for Object.keys, values, entries."
        },
        {
          "title": "Object destructuring",
          "overview": "Object destructuring reads properties by name: `const { a, b } = obj`. Rename with `a: x`, default with `a = 1`, go deeper with nesting and gather leftovers with `...rest`.",
          "steps": [
            "It is especially nice in function parameters, so callers pass a single options object and readers see which fields the function uses."
          ],
          "examples": [
            {
              "title": "Object destructuring in Action",
              "lang": "JavaScript",
              "code": "const user = { name: 'Asha', age: 25 };\nconst { name, age: years, role = 'guest' } = user;\nconsole.log(name, years, role);",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Destructuring from `undefined`. Provide `= {}` as a fallback."
          ],
          "practice": "Write a function taking `{ name, role = 'user', tags = [] }` and returning a summary string.",
          "recap": "You learned the core behavior and best practices for Object destructuring."
        },
        {
          "title": "Object copying",
          "overview": "Objects are stored by reference. `const b = a` doesn't copy anything; both names point to the same object, so changing one changes the other.",
          "steps": [
            "A spread copy `{ ...a }` or `Object.assign({}, a)` makes a new top-level object, but nested objects are still shared. This is a shallow copy.",
            "`structuredClone(a)` makes a deep copy, including nested objects, arrays, dates, maps and sets. It can't copy functions. For simple JSON-like data, `JSON.parse(JSON.stringify(a))` also works but drops dates and `undefined`."
          ],
          "examples": [
            {
              "title": "Object copying in Action",
              "lang": "JavaScript",
              "code": "const a = { x: 1, nested: { y: 2 } };\nconst shallow = { ...a };\nconst deep = structuredClone(a);\na.nested.y = 99;\nconsole.log(shallow.nested.y, deep.nested.y);",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Using spread and assuming nested objects were copied too."
          ],
          "practice": "Copy an object with a nested array three ways (assignment, spread, structuredClone), mutate the nested array, and compare.",
          "recap": "You learned the core behavior and best practices for Object copying."
        }
      ],
      "practicalTask": {
        "title": "Objects Mini-Challenge",
        "goal": "Apply Objects concepts inside the Techspace JavaScript Playground.",
        "steps": [
          "Open the Coding Playground in Web/JS mode.",
          "Pick two concepts from 7. Objects and combine them in a small working snippet.",
          "Test edge cases and verify console output."
        ]
      },
      "quiz": []
    },
    {
      "title": "8. Functions",
      "summary": "11 interactive lessons covering Functions",
      "lessons": [
        {
          "title": "Function declarations",
          "overview": "A declaration starts with `function name(params)`. It is hoisted, so you can call it before its definition. Declarations describe reusable steps: give them one clear job and a verb name like `calculateTotal`.",
          "steps": [
            "Values passed in are arguments; the function returns one result with `return`. Keep functions short and avoid hidden changes to outside variables."
          ],
          "examples": [
            {
              "title": "Function declarations in Action",
              "lang": "JavaScript",
              "code": "console.log(add(2, 3));\nfunction add(a, b) {\n  return a + b;\n}",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Forgetting `return` and getting `undefined`."
          ],
          "practice": "Write `average(numbers)` handling an empty array safely.",
          "recap": "You learned the core behavior and best practices for Function declarations."
        },
        {
          "title": "Function expressions",
          "overview": "A function expression creates a function as a value, usually stored in a variable: `const f = function () {}`. Unlike declarations it's not hoisted, so it can only be used after its line.",
          "steps": [
            "Because functions are values, you can pass them as arguments, return them and store them in arrays and objects. Arrow functions are a shorter form of function expressions."
          ],
          "examples": [
            {
              "title": "Function expressions in Action",
              "lang": "JavaScript",
              "code": "const square = function (n) {\n  return n * n;\n};\nconsole.log(square(4));",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Calling an expression before defining it."
          ],
          "practice": "Store three math functions in an object and call them by name.",
          "recap": "You learned the core behavior and best practices for Function expressions."
        },
        {
          "title": "Arrow functions",
          "overview": "Arrow functions are a shorter syntax: `(a, b) => a + b`. With one parameter parentheses are optional, and with a single expression the `return` is implicit. Returning an object literal needs parentheses: `() => ({ a: 1 })`.",
          "steps": [
            "They don't have their own `this`, `arguments` or `new` behaviour, which is perfect for callbacks but wrong for object methods and constructors."
          ],
          "examples": [
            {
              "title": "Arrow functions in Action",
              "lang": "JavaScript",
              "code": "const double = number => number * 2;\nconsole.log(double(4));",
              "output": "8"
            }
          ],
          "commonErrors": [
            "Using an arrow function as an object method that relies on `this`."
          ],
          "practice": "Rewrite three normal functions as arrows, one returning an object.",
          "recap": "You learned the core behavior and best practices for Arrow functions."
        },
        {
          "title": "Parameters and return",
          "overview": "Parameters are placeholders; arguments are the actual values you pass. Missing arguments are `undefined`. `return` ends the function and gives back a value; without it you get `undefined`.",
          "steps": [
            "To return multiple values, return an array or an object and destructure it. Prefer pure functions that depend only on their inputs."
          ],
          "examples": [
            {
              "title": "Parameters and return in Action",
              "lang": "JavaScript",
              "code": "function area(w, h) {\n  return w * h;\n}\nfunction noReturn() {}\nconsole.log(area(3, 4), noReturn());",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Writing code after `return`, which never runs."
          ],
          "practice": "Write `minMax(arr)` returning an object with `min` and `max`.",
          "recap": "You learned the core behavior and best practices for Parameters and return."
        },
        {
          "title": "Default parameters",
          "overview": "Default values apply only when the argument is `undefined` (not `null`, `0` or `''`). They can use earlier parameters and even call functions.",
          "steps": [
            "This replaces old `x = x || 5` patterns, which wrongly overrode valid falsy values."
          ],
          "examples": [
            {
              "title": "Default parameters in Action",
              "lang": "JavaScript",
              "code": "function greet(name = 'friend') {\n  return `Hi, ${name}`;\n}\nconsole.log(greet());\nconsole.log(greet('Ravi'));",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Expecting a default to apply when `null` is passed."
          ],
          "practice": "Write `makeUser(name, role = 'guest', created = new Date())` and test with missing and `null` arguments.",
          "recap": "You learned the core behavior and best practices for Default parameters."
        },
        {
          "title": "Rest parameters",
          "overview": "`...args` collects all remaining arguments into a real array. It must be last. This lets functions accept any number of inputs, like `sum(1, 2, 3)`.",
          "steps": [
            "Unlike the old `arguments` object, it's a true array and works in arrow functions. Spread (`fn(...arr)`) is the opposite: it expands an array into arguments."
          ],
          "examples": [
            {
              "title": "Rest parameters in Action",
              "lang": "JavaScript",
              "code": "function sum(...nums) {\n  return nums.reduce((a, b) => a + b, 0);\n}\nconsole.log(sum(1, 2, 3, 4));",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Putting the rest parameter before others, which is a syntax error."
          ],
          "practice": "Write `maxOf(...nums)` and call it with an array using spread.",
          "recap": "You learned the core behavior and best practices for Rest parameters."
        },
        {
          "title": "Callbacks",
          "overview": "A callback is just a function you hand to other code so it can call you back at the right moment: after a click, after a timer, after each array item. Callbacks can be synchronous (`forEach`) or asynchronous (`setTimeout`).",
          "steps": [
            "The problem comes when async steps depend on each other. Nesting callbacks inside callbacks creates a pyramid that is hard to read and handle errors in. Promises and `async/await` were created to flatten this.",
            "Still, callbacks remain the foundation of events, array methods and many Node.js APIs, so understanding them is essential."
          ],
          "examples": [
            {
              "title": "Callbacks in Action",
              "lang": "JavaScript",
              "code": "function repeat(n, action) {\n  for (let i = 0; i < n; i++) action(i);\n}\nrepeat(3, i => console.log('call', i));",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Calling the callback immediately with parentheses: `setTimeout(run(), 100)` runs it now. Pass `run` or `() => run()`."
          ],
          "practice": "Write `retry(fn, times)` that calls `fn` up to `times` times until it doesn't throw.",
          "recap": "You learned the core behavior and best practices for Callbacks."
        },
        {
          "title": "Scope",
          "overview": "Scope decides where a variable can be seen. There are three levels: global (everywhere), function (inside one function) and block (inside `{}`). `let` and `const` respect blocks; `var` only respects functions.",
          "steps": [
            "When JavaScript looks up a name, it starts in the current scope and moves outward until it finds it. This is the scope chain. Inner code can read outer variables, but outer code can never reach inner ones.",
            "Keep scopes small. Fewer global variables mean fewer name clashes and easier debugging."
          ],
          "examples": [
            {
              "title": "Scope in Action",
              "lang": "JavaScript",
              "code": "const g = 'global';\nfunction f() {\n  const local = 'local';\n  if (true) { let block = 'block'; }\n  return g + ' ' + local + ' ' + typeof block;\n}\nconsole.log(f());",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Declaring a variable inside an `if` with `var` and expecting it to stay inside the block. It leaks to the whole function."
          ],
          "practice": "Declare the same name in three nested scopes and log it at each level to see which value wins (shadowing).",
          "recap": "You learned the core behavior and best practices for Scope."
        },
        {
          "title": "Closures",
          "overview": "A closure is a function bundled together with the variables from the place where it was created. Normally a function's local variables disappear when it finishes. But if an inner function still refers to them, JavaScript keeps them alive.",
          "steps": [
            "This gives you private state. In the example, `count` cannot be reached from outside, so the only way to change it is through the returned function. Each call to `counter()` creates a brand-new `count`, so two counters never interfere with each other.",
            "Closures power many everyday patterns: event handlers that remember data, `setTimeout` callbacks, factory functions, memoization and module-style code. If you've ever used a callback that read a variable from its surrounding function, you've used a closure."
          ],
          "examples": [
            {
              "title": "Closures in Action",
              "lang": "JavaScript",
              "code": "function counter() {\n  let count = 0;\n  return () => ++count;\n}\nconst next = counter();\nconsole.log(next(), next(), next());",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Creating functions in a loop with `var`: every function shares the same variable, so they all see its final value. Use `let`, which creates a new variable per iteration."
          ],
          "practice": "Write `makeAdder(n)` that returns a function adding `n` to its argument. Then build a `bankAccount()` closure with private `balance` and `deposit`/`getBalance` functions.",
          "recap": "You learned the core behavior and best practices for Closures."
        },
        {
          "title": "Recursion",
          "overview": "A recursive function solves a problem by calling itself on a smaller version of the same problem. Every recursive function needs two parts: a base case that stops the process and a recursive step that moves toward it.",
          "steps": [
            "Recursion fits naturally with nested data such as folders, trees and JSON. For simple repetition a loop is usually faster and uses less memory.",
            "Each call is added to the call stack. Without a base case, or with too many levels, you get a 'Maximum call stack size exceeded' error."
          ],
          "examples": [
            {
              "title": "Recursion in Action",
              "lang": "JavaScript",
              "code": "function factorial(n) {\n  if (n <= 1) return 1;   // base case\n  return n * factorial(n - 1);\n}\nconsole.log(factorial(5));",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Forgetting the base case, causing infinite recursion."
          ],
          "practice": "Write a recursive `sumTo(n)`, then `flatten(array)` for arbitrarily nested arrays.",
          "recap": "You learned the core behavior and best practices for Recursion."
        },
        {
          "title": "Higher-order functions",
          "overview": "A higher-order function either accepts a function as an argument or returns one. Functions are values in JavaScript, so you can pass them around like numbers.",
          "steps": [
            "`map`, `filter` and `reduce` take a callback that describes what to do with each item, while the method handles the looping. This separates 'what' from 'how' and makes code shorter and easier to test.",
            "Functions that return functions (like `times(3)`) let you build specialised tools from a general one. This idea is called currying or partial application."
          ],
          "examples": [
            {
              "title": "Higher-order functions in Action",
              "lang": "JavaScript",
              "code": "const times = n => x => x * n;\nconst triple = times(3);\nconsole.log(triple(5));\nconsole.log([1, 2, 3].map(triple));",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Forgetting to return a value inside a `map` callback written with braces. It produces an array of `undefined`."
          ],
          "practice": "Write `compose(f, g)` that returns a function running `g` then `f`. Test it with `trim` and `toUpperCase`.",
          "recap": "You learned the core behavior and best practices for Higher-order functions."
        }
      ],
      "practicalTask": {
        "title": "Functions Mini-Challenge",
        "goal": "Apply Functions concepts inside the Techspace JavaScript Playground.",
        "steps": [
          "Open the Coding Playground in Web/JS mode.",
          "Pick two concepts from 8. Functions and combine them in a small working snippet.",
          "Test edge cases and verify console output."
        ]
      },
      "quiz": []
    },
    {
      "title": "9. Modern JavaScript",
      "summary": "9 interactive lessons covering Modern JavaScript",
      "lessons": [
        {
          "title": "Destructuring",
          "overview": "Destructuring unpacks values from arrays or objects into variables in one line. Arrays unpack by position, objects unpack by property name.",
          "steps": [
            "You can rename (`{ a: x }`), set defaults (`{ a = 1 }`), skip items (`[, second]`) and go into nested structures. It works directly in function parameters, which makes options objects pleasant to use.",
            "It is also the cleanest way to swap two variables: `[a, b] = [b, a]`."
          ],
          "examples": [
            {
              "title": "Destructuring in Action",
              "lang": "JavaScript",
              "code": "const { a, b } = { a: 1, b: 2 };\nconst [x, y] = [10, 20];\nconst show = ({ id, tag }) => id + tag;\nconsole.log(a + b, x + y, show({ id: 7, tag: '#js' }));",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Destructuring `null` or `undefined`, which throws. Give a default: `const { a } = obj ?? {}`."
          ],
          "practice": "Write `describe({ name, age = 18, city: town = 'unknown' })` and call it with different objects.",
          "recap": "You learned the core behavior and best practices for Destructuring."
        },
        {
          "title": "Spread syntax",
          "overview": "Spread (`...`) expands an iterable or object where several values are expected: function arguments, array literals and object literals. It creates shallow copies and merges, without mutating the originals.",
          "steps": [
            "In objects, later properties override earlier ones: `{ ...defaults, ...options }`. Spread differs from rest: spread expands, rest collects."
          ],
          "examples": [
            {
              "title": "Spread syntax in Action",
              "lang": "JavaScript",
              "code": "const a = [1, 2], b = [3];\nconsole.log([...a, ...b, 4]);\nconsole.log({ ...{ x: 1, y: 2 }, y: 9 });\nconsole.log(Math.max(...a));",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Assuming spread makes a deep copy."
          ],
          "practice": "Merge default settings with user settings and add a new array item without mutation.",
          "recap": "You learned the core behavior and best practices for Spread syntax."
        },
        {
          "title": "Rest syntax",
          "overview": "Rest (`...name`) collects the remaining items into an array (or object when destructuring). It must come last. In functions it replaces the old `arguments` object.",
          "steps": [
            "Use it for variadic functions and to separate 'the first item' from 'everything else'."
          ],
          "examples": [
            {
              "title": "Rest syntax in Action",
              "lang": "JavaScript",
              "code": "const [first, ...others] = [1, 2, 3];\nconst { id, ...info } = { id: 5, n: 'A', age: 9 };\nconsole.log(first, others, id, info);",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Placing rest in the middle of a parameter list."
          ],
          "practice": "Write `logAll(first, ...others)` that prints the first value and the count of the rest.",
          "recap": "You learned the core behavior and best practices for Rest syntax."
        },
        {
          "title": "Enhanced object literals",
          "overview": "Modern literals have shorthand properties (`{ name }`), shorthand methods (`{ greet() {} }`) and computed keys (`{ [key]: value }`). They make configuration objects and dynamic data concise.",
          "steps": [
            "Shorthand methods can use `super`; arrow properties can't."
          ],
          "examples": [
            {
              "title": "Enhanced object literals in Action",
              "lang": "JavaScript",
              "code": "const name = 'Asha', key = 'score';\nconst o = {\n  name,\n  [key + '1']: 90,\n  hi() { return 'Hi ' + this.name; }\n};\nconsole.log(o, o.hi());",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Using a computed key without brackets."
          ],
          "practice": "Build an object with a computed key from a variable and a shorthand method.",
          "recap": "You learned the core behavior and best practices for Enhanced object literals."
        },
        {
          "title": "Modules: import and export",
          "overview": "A module is a file with its own scope. `export` makes values available; `import` pulls them in. Named exports (`export const a`) are imported with braces; a default export (`export default`) is imported without.",
          "steps": [
            "Modules run once and are cached, and imports are live bindings. In browsers use `<script type=\"module\">`."
          ],
          "examples": [
            {
              "title": "Modules: import and export in Action",
              "lang": "JavaScript",
              "code": "// math.js\nexport const PI = 3.14;\nexport default function add(a, b) { return a + b; }\n\n// app.js\nimport add, { PI } from './math.js';\nconsole.log(add(1, 2), PI);",
              "output": "3 3.14"
            }
          ],
          "commonErrors": [
            "Importing a default export with braces."
          ],
          "practice": "Split a helper function into `utils.js` and import it into `main.js`.",
          "solution": "// utils.js\nexport const double = n => n * 2;\n// main.js\nimport { double } from './utils.js';\nconsole.log(double(4));",
          "recap": "You learned the core behavior and best practices for Modules: import and export."
        },
        {
          "title": "Classes",
          "overview": "A class is a template for creating objects with the same structure and behaviour. `constructor` runs on `new` and sets up each instance with `this`. Methods defined in the class are shared by all instances.",
          "steps": [
            "Use `#name` for truly private fields and `static` for things that belong to the class. Classes are syntax over prototypes, so everything about the prototype chain still applies.",
            "Use a class when you need many objects with shared behaviour and state. For a single object, an object literal is simpler."
          ],
          "examples": [
            {
              "title": "Classes in Action",
              "lang": "JavaScript",
              "code": "class Dog {\n  constructor(name) { this.name = name; }\n  speak() { return `${this.name} says woof`; }\n}\nconsole.log(new Dog('Bruno').speak());",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Calling a class without `new`, which throws a TypeError."
          ],
          "practice": "Create a `BankAccount` class with private balance, `deposit`, `withdraw` that rejects overdrafts, and a `balance` getter.",
          "recap": "You learned the core behavior and best practices for Classes."
        },
        {
          "title": "Getters and setters",
          "overview": "A getter runs code when a property is read; a setter runs when it is assigned. They let you validate input, compute values on demand and keep internal data private while keeping a simple `obj.prop` interface.",
          "steps": [
            "A getter without a setter makes a read-only property. Avoid heavy work in getters, since callers expect property access to be cheap."
          ],
          "examples": [
            {
              "title": "Getters and setters in Action",
              "lang": "JavaScript",
              "code": "class Temp {\n  #c = 0;\n  get f() { return this.#c * 1.8 + 32; }\n  set c(v) { if (v < -273) throw Error('too cold'); this.#c = v; }\n}\nconst t = new Temp(); t.c = 100;\nconsole.log(t.f);",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Naming the setter's backing field the same as the property, causing infinite recursion."
          ],
          "practice": "Make a `Rectangle` class with `width`, `height` and a read-only `area` getter.",
          "recap": "You learned the core behavior and best practices for Getters and setters."
        },
        {
          "title": "Inheritance",
          "overview": "Inheritance lets a child class reuse and extend a parent class. `class Child extends Parent` links them. The child's constructor must call `super(...)` before using `this`.",
          "steps": [
            "Children can override methods and still call the parent's version with `super.method()`. This is useful for specialised versions of a general idea, such as `Admin` extending `User`.",
            "Don't build deep hierarchies. If the relationship is 'has a' rather than 'is a', combine objects (composition) instead."
          ],
          "examples": [
            {
              "title": "Inheritance in Action",
              "lang": "JavaScript",
              "code": "class Animal { speak() { return 'sound'; } }\nclass Cat extends Animal {\n  speak() { return super.speak() + ': meow'; }\n}\nconsole.log(new Cat().speak());",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Using `this` in the child's constructor before calling `super()`."
          ],
          "practice": "Create `Shape` with `area()`, then `Circle` and `Rectangle` that override it. Print each area.",
          "recap": "You learned the core behavior and best practices for Inheritance."
        },
        {
          "title": "Static methods",
          "overview": "`static` members belong to the class, not its instances. Call them as `ClassName.method()`. Use them for utilities and factory methods related to the class, such as `Date.now()` or `Array.isArray()`.",
          "steps": [
            "Instances can't call static methods directly, and `this` inside a static method refers to the class itself."
          ],
          "examples": [
            {
              "title": "Static methods in Action",
              "lang": "JavaScript",
              "code": "class MathX {\n  static double(n) { return n * 2; }\n}\nconsole.log(MathX.double(21));",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Calling a static method on an instance."
          ],
          "practice": "Add `static fromString('Asha,25')` to a `Person` class that returns a new instance.",
          "recap": "You learned the core behavior and best practices for Static methods."
        }
      ],
      "practicalTask": {
        "title": "Modern JavaScript Mini-Challenge",
        "goal": "Apply Modern JavaScript concepts inside the Techspace JavaScript Playground.",
        "steps": [
          "Open the Coding Playground in Web/JS mode.",
          "Pick two concepts from 9. Modern JavaScript and combine them in a small working snippet.",
          "Test edge cases and verify console output."
        ]
      },
      "quiz": []
    },
    {
      "title": "10. DOM and Browser",
      "summary": "10 interactive lessons covering DOM and Browser",
      "lessons": [
        {
          "title": "What is the DOM?",
          "overview": "The Document Object Model is the browser's live, tree-shaped representation of your HTML. Every tag becomes an element node, text becomes a text node, and the whole tree hangs from `document`.",
          "steps": [
            "JavaScript can read and change this tree, and the browser immediately redraws the page. That is how every interactive website works: you find nodes, change them, and react to user events.",
            "The DOM isn't part of the JavaScript language itself. It is an API provided by browsers, which is why `document` doesn't exist in Node.js."
          ],
          "examples": [
            {
              "title": "What is the DOM? in Action",
              "lang": "JavaScript",
              "code": "console.log(document.title);\nconsole.log(document.body.children.length);\nconsole.log(document.documentElement.tagName);",
              "output": "Page title, number of body children, HTML"
            }
          ],
          "commonErrors": [
            "Running DOM code before the page has loaded. Put scripts at the end of `body` or use `defer`."
          ],
          "practice": "In DevTools, log `document.body.children` and `document.title`, then change the title.",
          "solution": "console.log(document.body.children, document.title);\ndocument.title = 'Changed!';",
          "recap": "You learned the core behavior and best practices for What is the DOM?."
        },
        {
          "title": "Selecting elements",
          "overview": "`querySelector(css)` returns the first match and `querySelectorAll(css)` returns all matches as a static list. You use normal CSS selectors: `#id`, `.class`, `tag`, `[attr]`.",
          "steps": [
            "`getElementById` is a faster special case. Once you have an element you can read its `textContent`, `value`, `dataset` and attributes.",
            "If nothing matches, `querySelector` returns `null`, so check before using the result."
          ],
          "examples": [
            {
              "title": "Selecting elements in Action",
              "lang": "JavaScript",
              "code": "// HTML: <p id=\"message\">Old text</p>\nconst paragraph = document.querySelector(\"#message\");\nconsole.log(paragraph.textContent);",
              "output": "Old text"
            }
          ],
          "commonErrors": [
            "Using a selector that doesn't match and then reading a property of `null`."
          ],
          "practice": "Select all `li` elements and log their text; then select the first one by class.",
          "solution": "const items = document.querySelectorAll('li');\nitems.forEach(li => console.log(li.textContent));\nconst first = document.querySelector('.item');",
          "recap": "You learned the core behavior and best practices for Selecting elements."
        },
        {
          "title": "Changing text and HTML",
          "overview": "`textContent` replaces an element's text and treats everything as plain text, which is safe. `innerHTML` parses a string as HTML, which is powerful but dangerous if the string contains user input, because it enables XSS attacks.",
          "steps": [
            "Prefer `textContent`, or build elements with `createElement`. Use `setAttribute` and properties like `href` and `src` to change attributes."
          ],
          "examples": [
            {
              "title": "Changing text and HTML in Action",
              "lang": "JavaScript",
              "code": "const h = document.querySelector('h1');\nh.textContent = 'Hello DOM';\nh.innerHTML = '<em>Styled</em> title';",
              "output": "Heading text changes on the page"
            }
          ],
          "commonErrors": [
            "Inserting user input with `innerHTML`."
          ],
          "practice": "Write a function that shows a user's name in a heading safely, then try a name containing `<b>` tags.",
          "solution": "function showName(name) {\n  document.querySelector('h1').textContent = name; // safe: tags stay plain text\n}\nshowName('<b>Asha</b>');",
          "recap": "You learned the core behavior and best practices for Changing text and HTML."
        },
        {
          "title": "Changing styles and classes",
          "overview": "The cleanest way to change looks is to toggle CSS classes with `classList.add`, `remove`, `toggle` and `contains`. This keeps design in CSS and logic in JavaScript.",
          "steps": [
            "`element.style.property` sets inline styles using camelCase (`backgroundColor`). It's fine for dynamic values like a progress width, but classes are better for states."
          ],
          "examples": [
            {
              "title": "Changing styles and classes in Action",
              "lang": "JavaScript",
              "code": "const box = document.querySelector('.box');\nbox.classList.toggle('active');\nbox.style.backgroundColor = 'gold';",
              "output": "The box gets/loses the 'active' class and turns gold"
            }
          ],
          "commonErrors": [
            "Writing `style.background-color` with a hyphen. Use camelCase."
          ],
          "practice": "Make a button that toggles dark mode by toggling a class on `body`.",
          "solution": "document.querySelector('#toggle').addEventListener('click', () => {\n  document.body.classList.toggle('dark');\n});",
          "recap": "You learned the core behavior and best practices for Changing styles and classes."
        },
        {
          "title": "Creating and removing elements",
          "overview": "`document.createElement('li')` builds an element in memory. Set its text and attributes, then attach it with `append`, `prepend` or `insertBefore`. It only appears once it's attached.",
          "steps": [
            "`element.remove()` deletes it. For many items, build them inside a `DocumentFragment` or append in one go, to avoid slow repeated redraws."
          ],
          "examples": [
            {
              "title": "Creating and removing elements in Action",
              "lang": "JavaScript",
              "code": "const li = document.createElement('li');\nli.textContent = 'New item';\ndocument.querySelector('ul').append(li);\nsetTimeout(() => li.remove(), 2000);",
              "output": "A new list item appears and disappears after 2 seconds"
            }
          ],
          "commonErrors": [
            "Creating an element but forgetting to append it."
          ],
          "practice": "Add a button that appends a new list item each click, with a delete button inside each item.",
          "solution": "const ul = document.querySelector('ul');\ndocument.querySelector('#add').onclick = () => {\n  const li = document.createElement('li');\n  li.textContent = 'Item ';\n  const del = document.createElement('button');\n  del.textContent = 'Delete';\n  del.onclick = () => li.remove();\n  li.append(del);\n  ul.append(li);\n};",
          "recap": "You learned the core behavior and best practices for Creating and removing elements."
        },
        {
          "title": "Events and event listeners",
          "overview": "`addEventListener(type, handler)` runs your function when something happens: click, input, keydown, submit. You can attach many listeners to the same element, and remove one with `removeEventListener` using the same function reference.",
          "steps": [
            "Handlers get an event object with details. Prefer `addEventListener` over inline `onclick` attributes, since it keeps code and markup separate."
          ],
          "examples": [
            {
              "title": "Events and event listeners in Action",
              "lang": "JavaScript",
              "code": "// HTML: <button id=\"hello\">Click</button>\ndocument.querySelector(\"#hello\").addEventListener(\"click\", () => {\n  console.log(\"Button clicked!\");\n});",
              "output": "Click the button to see “Button clicked!” in the console."
            }
          ],
          "commonErrors": [
            "Passing `handler()` with parentheses, which runs it immediately."
          ],
          "practice": "Count clicks on a button and display the total on the page.",
          "solution": "let count = 0;\ndocument.querySelector('#hello').addEventListener('click', () => {\n  count++;\n  document.querySelector('#total').textContent = count;\n});",
          "recap": "You learned the core behavior and best practices for Events and event listeners."
        },
        {
          "title": "Event object",
          "overview": "The event object tells you what happened: `type`, `target` (where it started), `currentTarget` (where the listener is), `key` for keyboard events and `clientX`/`clientY` for mouse position.",
          "steps": [
            "`preventDefault()` cancels the browser's default action, such as form submission or link navigation, and `stopPropagation()` stops bubbling."
          ],
          "examples": [
            {
              "title": "Event object in Action",
              "lang": "JavaScript",
              "code": "document.addEventListener('keydown', e => {\n  console.log(e.type, e.key);\n  if (e.key === 'Enter') e.preventDefault();\n});",
              "output": "keydown a"
            }
          ],
          "commonErrors": [
            "Confusing `target` with `currentTarget` in delegated handlers."
          ],
          "practice": "Log the key for each keypress and prevent the default action when 'Enter' is pressed in an input.",
          "solution": "input.addEventListener('keydown', e => {\n  console.log(e.key);\n  if (e.key === 'Enter') e.preventDefault();\n});",
          "recap": "You learned the core behavior and best practices for Event object."
        },
        {
          "title": "Event bubbling and delegation",
          "overview": "When you click an element, the event runs on it, then 'bubbles' up through each parent to the document. So a click on a button inside a list also reaches the list.",
          "steps": [
            "Delegation uses this: attach one listener to the parent and check `event.target` (or use `closest`) to see which child was clicked. It works for items added later and uses less memory than many listeners.",
            "Use `stopPropagation()` rarely, because it can break other code that depends on the event."
          ],
          "examples": [
            {
              "title": "Event bubbling and delegation in Action",
              "lang": "JavaScript",
              "code": "document.querySelector('ul').addEventListener('click', e => {\n  if (e.target.matches('li')) console.log(e.target.textContent);\n});",
              "output": "Logs the text of whichever <li> you click"
            }
          ],
          "commonErrors": [
            "Adding a listener to every item in a long list, and missing items added dynamically."
          ],
          "practice": "Build a list where clicking any item, including newly added ones, toggles a 'done' class using one listener.",
          "solution": "document.querySelector('ul').addEventListener('click', e => {\n  const li = e.target.closest('li');\n  if (li) li.classList.toggle('done');\n});",
          "recap": "You learned the core behavior and best practices for Event bubbling and delegation."
        },
        {
          "title": "Forms and validation",
          "overview": "Listen to the form's `submit` event, call `preventDefault()` and read values from the fields. Validate before using them: required text, email format, password length.",
          "steps": [
            "HTML attributes like `required` and `type=email` give free basic validation, but always check again in JavaScript, and again on the server, because users can bypass the browser."
          ],
          "examples": [
            {
              "title": "Forms and validation in Action",
              "lang": "JavaScript",
              "code": "form.addEventListener('submit', e => {\n  e.preventDefault();\n  const email = form.email.value.trim();\n  msg.textContent = /^\\S+@\\S+\\.\\S+$/.test(email) ? 'Valid' : 'Invalid email';\n});",
              "output": "Shows 'Valid' or 'Invalid email'"
            }
          ],
          "commonErrors": [
            "Validating only on the client and trusting the data on the server."
          ],
          "practice": "Build a signup form that shows an error message under each invalid field.",
          "solution": "form.addEventListener('submit', e => {\n  e.preventDefault();\n  const email = form.email.value.trim();\n  form.querySelector('.err').textContent =\n    email.includes('@') ? '' : 'Enter a valid email';\n});",
          "recap": "You learned the core behavior and best practices for Forms and validation."
        },
        {
          "title": "LocalStorage and SessionStorage",
          "overview": "Both store string key-value pairs in the browser. `localStorage` stays until cleared; `sessionStorage` lasts for the tab. Each gives about 5 MB per site.",
          "steps": [
            "Store objects by converting to JSON, and parse on read. Never store passwords or tokens you can't afford to leak: scripts on your page can read it. Data is also per-browser, not shared across devices."
          ],
          "examples": [
            {
              "title": "LocalStorage and SessionStorage in Action",
              "lang": "JavaScript",
              "code": "localStorage.setItem('user', JSON.stringify({ n: 'Asha' }));\nconst u = JSON.parse(localStorage.getItem('user'));\nconsole.log(u.n);\nlocalStorage.removeItem('user');",
              "output": "Asha"
            }
          ],
          "commonErrors": [
            "Storing an object directly and getting '[object Object]'."
          ],
          "practice": "Save a theme choice ('dark' or 'light') and re-apply it when the page loads.",
          "solution": "const saved = localStorage.getItem('theme') || 'light';\ndocument.body.dataset.theme = saved;\nbtn.onclick = () => {\n  const next = document.body.dataset.theme === 'dark' ? 'light' : 'dark';\n  document.body.dataset.theme = next;\n  localStorage.setItem('theme', next);\n};",
          "recap": "You learned the core behavior and best practices for LocalStorage and SessionStorage."
        }
      ],
      "practicalTask": {
        "title": "DOM and Browser Mini-Challenge",
        "goal": "Apply DOM and Browser concepts inside the Techspace JavaScript Playground.",
        "steps": [
          "Open the Coding Playground in Web/JS mode.",
          "Pick two concepts from 10. DOM and Browser and combine them in a small working snippet.",
          "Test edge cases and verify console output."
        ]
      },
      "quiz": []
    },
    {
      "title": "11. Asynchronous JavaScript",
      "summary": "10 interactive lessons covering Asynchronous JavaScript",
      "lessons": [
        {
          "title": "Synchronous vs asynchronous",
          "overview": "Synchronous code runs line by line; each step waits for the previous one. Asynchronous operations (timers, network, files) start now and finish later, so the program continues in the meantime.",
          "steps": [
            "The result arrives through callbacks, promises or `async/await`. Understanding that async results are not available on the next line is the key to avoiding a very common bug."
          ],
          "examples": [
            {
              "title": "Synchronous vs asynchronous in Action",
              "lang": "JavaScript",
              "code": "console.log('A');\nsetTimeout(() => console.log('C (later)'), 0);\nconsole.log('B');",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Reading a result on the next line after starting an async call."
          ],
          "practice": "Predict the order of three logs mixed with a `setTimeout`, then verify.",
          "recap": "You learned the core behavior and best practices for Synchronous vs asynchronous."
        },
        {
          "title": "setTimeout and setInterval",
          "overview": "`setTimeout(fn, ms)` schedules `fn` to run once after at least `ms` milliseconds. `setInterval(fn, ms)` repeats until you stop it. Both return an ID for `clearTimeout` and `clearInterval`.",
          "steps": [
            "The delay is a minimum, not a promise: the callback waits until the current code and microtasks finish. Timers also never block the code that follows them.",
            "Always clear intervals when you no longer need them, such as when a component is removed, or you create memory leaks and surprise behaviour."
          ],
          "examples": [
            {
              "title": "setTimeout and setInterval in Action",
              "lang": "JavaScript",
              "code": "console.log('start');\nsetTimeout(() => console.log('after 500ms'), 500);\nconsole.log('end');",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Expecting code after `setTimeout` to wait for it."
          ],
          "practice": "Build a countdown that prints 3, 2, 1, 'Go!' using `setInterval` and stops itself.",
          "recap": "You learned the core behavior and best practices for setTimeout and setInterval."
        },
        {
          "title": "Callback patterns",
          "overview": "Callbacks are used for events, timers and Node APIs. Node's convention is error-first: `(err, data)`. Check `err` first and return early.",
          "steps": [
            "Nesting callbacks produces 'callback hell'; avoid it by naming functions, or switching to promises (`util.promisify` converts Node callbacks)."
          ],
          "examples": [
            {
              "title": "Callback patterns in Action",
              "lang": "JavaScript",
              "code": "function getUser(id, cb) {\n  setTimeout(() => id > 0 ? cb(null, { id }) : cb(new Error('bad id')), 100);\n}\ngetUser(1, (err, u) => console.log(err ?? u));\ngetUser(-1, (err, u) => console.log(err.message));",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Ignoring the error argument."
          ],
          "practice": "Convert a nested three-step callback chain into three named functions.",
          "solution": "const getUser = (id, cb) => setTimeout(() => cb({ id }), 0);\nconst step2 = user => console.log('got', user.id);\nconst step1 = id => getUser(id, step2);\nstep1(7);",
          "recap": "You learned the core behavior and best practices for Callback patterns."
        },
        {
          "title": "Promises",
          "overview": "A promise is an object for a value that isn't ready yet. It's `pending` at first and then becomes `fulfilled` (with a value) or `rejected` (with an error). Once settled, it never changes.",
          "steps": [
            "Use `.then`, `.catch` and `.finally` to react, or `await` inside async functions. `new Promise((resolve, reject) => ...)` wraps older callback APIs."
          ],
          "examples": [
            {
              "title": "Promises in Action",
              "lang": "JavaScript",
              "code": "const task = Promise.resolve(\"Finished\");\ntask.then(result => console.log(result));",
              "output": "Finished (asynchronously)"
            }
          ],
          "commonErrors": [
            "Creating promises that never call `resolve` or `reject`, leaving them pending forever."
          ],
          "practice": "Write `delay(ms)` returning a promise and use it to print three messages one second apart.",
          "recap": "You learned the core behavior and best practices for Promises."
        },
        {
          "title": "then, catch, finally",
          "overview": "A promise represents a future result. `.then(onSuccess)` runs when it resolves, `.catch(onError)` when it rejects and `.finally(fn)` either way. Each of them returns a new promise, so you can chain steps.",
          "steps": [
            "A value returned from `.then` is passed to the next step. A thrown error skips ahead to the nearest `.catch`. Put one `.catch` at the end of a chain to handle any failure.",
            "`async/await` is the same machinery with friendlier syntax. `finally` is ideal for cleanup such as hiding a loading spinner."
          ],
          "examples": [
            {
              "title": "then, catch, finally in Action",
              "lang": "JavaScript",
              "code": "Promise.reject(new Error('Oops'))\n  .then(v => console.log('ok', v))\n  .catch(e => console.log('caught:', e.message))\n  .finally(() => console.log('done'));",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Forgetting to `return` a promise inside `.then`, so the chain doesn't wait for it."
          ],
          "practice": "Chain three `.then` steps that double a number, then make one throw and handle it in `.catch`.",
          "recap": "You learned the core behavior and best practices for then, catch, finally."
        },
        {
          "title": "async and await",
          "overview": "An `async` function always returns a promise. Inside it, `await` pauses that function until a promise settles and gives you its value, so async code reads like synchronous code. Rejections become exceptions you can catch with `try/catch`.",
          "steps": [
            "`await` only pauses the async function, not the entire program. Use `Promise.all` to run independent tasks in parallel."
          ],
          "examples": [
            {
              "title": "async and await in Action",
              "lang": "JavaScript",
              "code": "async function main() {\n  const result = await Promise.resolve(\"Done\");\n  console.log(result);\n}\nmain();",
              "output": "Done"
            }
          ],
          "commonErrors": [
            "Awaiting in sequence when requests are independent, making the page slow."
          ],
          "practice": "Convert a `.then` chain to `async/await` with `try/catch`.",
          "recap": "You learned the core behavior and best practices for async and await."
        },
        {
          "title": "Fetch API",
          "overview": "`fetch(url, options)` makes HTTP requests and returns a promise for a `Response`. Call `.json()` or `.text()` to read the body (also a promise). Options set the `method`, `headers` and `body`.",
          "steps": [
            "Sending JSON needs `JSON.stringify` and a `Content-Type: application/json` header. Check `response.ok` yourself and handle network errors with `try/catch`."
          ],
          "examples": [
            {
              "title": "Fetch API in Action",
              "lang": "JavaScript",
              "code": "fetch(\"https://jsonplaceholder.typicode.com/todos/1\")\n  .then(response => {\n    if (!response.ok) throw new Error(\"Request failed\");\n    return response.json();\n  })\n  .then(data => console.log(data))\n  .catch(error => console.error(error));",
              "output": "Logs the returned JSON object if the request succeeds."
            }
          ],
          "commonErrors": [
            "Forgetting to `await res.json()`, getting a promise instead of data."
          ],
          "practice": "Fetch a public JSON API, display three fields and handle an error state.",
          "solution": "fetch('https://jsonplaceholder.typicode.com/todos/1')\n  .then(r => r.json())\n  .then(d => console.log(d.id, d.title, d.completed))\n  .catch(() => console.log('Something went wrong'));",
          "recap": "You learned the core behavior and best practices for Fetch API."
        },
        {
          "title": "Handling HTTP errors",
          "overview": "`fetch` only rejects its promise when the network itself fails. A server response such as 404 or 500 is still a successful fetch, so you must check `response.ok` (true for status 200-299).",
          "steps": [
            "A robust pattern: check `ok`, throw an `Error` with the status, and catch it in one place. Show users a friendly message, and log the technical detail for yourself.",
            "Also handle bad JSON, since `res.json()` can fail. Consider timeouts with `AbortController` for slow servers."
          ],
          "examples": [
            {
              "title": "Handling HTTP errors in Action",
              "lang": "JavaScript",
              "code": "async function load(url) {\n  const res = await fetch(url);\n  if (!res.ok) throw new Error('HTTP ' + res.status);\n  return res.json();\n}\nload('/missing').catch(e => console.log(e.message));",
              "output": "HTTP 404"
            }
          ],
          "commonErrors": [
            "Assuming a failed request throws automatically, then trying to use an error page as data."
          ],
          "practice": "Write `getJSON(url)` that throws on non-OK status and handles network failure with a clear message.",
          "solution": "async function getJSON(url) {\n  try {\n    const res = await fetch(url);\n    if (!res.ok) throw new Error('HTTP ' + res.status);\n    return await res.json();\n  } catch (e) {\n    throw new Error('Request failed: ' + e.message);\n  }\n}",
          "recap": "You learned the core behavior and best practices for Handling HTTP errors."
        },
        {
          "title": "JSON data",
          "overview": "JSON is the standard format for APIs. `JSON.parse` converts text to data and throws on invalid input; `JSON.stringify` does the reverse (the third argument adds indentation). Dates become strings; functions and `undefined` are removed.",
          "steps": [
            "When reading API data, handle missing fields with `?.` and `??`."
          ],
          "examples": [
            {
              "title": "JSON data in Action",
              "lang": "JavaScript",
              "code": "const text = '[{\"n\":\"Asha\",\"age\":25},{\"n\":\"Ravi\"}]';\nconst users = JSON.parse(text);\nconsole.log(users.map(u => `${u.n} (${u.age ?? 'n/a'})`));",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Assuming every field in a response exists."
          ],
          "practice": "Parse a JSON string of products and compute the total price.",
          "solution": "const products = JSON.parse('[{\"name\":\"Pen\",\"price\":10},{\"name\":\"Book\",\"price\":90}]');\nconsole.log(products.reduce((sum, p) => sum + p.price, 0)); // 100",
          "recap": "You learned the core behavior and best practices for JSON data."
        },
        {
          "title": "Promise.all",
          "overview": "`Promise.all([p1, p2, ...])` starts nothing itself; it waits for promises you've already started. It resolves with an array of results in the same order, even if they finish in a different order.",
          "steps": [
            "It is much faster than awaiting requests one by one, since they run in parallel. But if any promise rejects, `Promise.all` rejects immediately.",
            "Use `Promise.allSettled` when you want every result, successful or not, and `Promise.race` for the first one to finish."
          ],
          "examples": [
            {
              "title": "Promise.all in Action",
              "lang": "JavaScript",
              "code": "const wait = (ms, v) => new Promise(r => setTimeout(() => r(v), ms));\nPromise.all([wait(300, 'a'), wait(100, 'b')])\n  .then(r => console.log(r));",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Using `await` in a loop for independent requests, which runs them one at a time."
          ],
          "practice": "Fetch three simulated delays in parallel, and measure the total time vs sequential.",
          "recap": "You learned the core behavior and best practices for Promise.all."
        }
      ],
      "practicalTask": {
        "title": "Asynchronous JavaScript Mini-Challenge",
        "goal": "Apply Asynchronous JavaScript concepts inside the Techspace JavaScript Playground.",
        "steps": [
          "Open the Coding Playground in Web/JS mode.",
          "Pick two concepts from 11. Asynchronous JavaScript and combine them in a small working snippet.",
          "Test edge cases and verify console output."
        ]
      },
      "quiz": []
    },
    {
      "title": "12. Error Handling and Debugging",
      "summary": "6 interactive lessons covering Error Handling and Debugging",
      "lessons": [
        {
          "title": "Syntax and runtime errors",
          "overview": "A syntax error means the code isn't valid JavaScript, so nothing runs: missing brackets, bad commas. A runtime error happens while the code runs: `ReferenceError` (unknown name), `TypeError` (wrong type, e.g. calling `undefined`), `RangeError`.",
          "steps": [
            "Read error messages carefully: they give the type, a description and a file:line location. Fix the first error first, since later ones are often side effects."
          ],
          "examples": [
            {
              "title": "Syntax and runtime errors in Action",
              "lang": "JavaScript",
              "code": "try { new Function('let = ;'); } catch (e) { console.log(e.name); }\ntry { missingVar; } catch (e) { console.log(e.name); }\ntry { const n = 1; n(); } catch (e) { console.log(e.name); }",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Ignoring the line number in the message."
          ],
          "practice": "Deliberately cause a ReferenceError, a TypeError and a RangeError, and read each message.",
          "solution": "try { undefinedVar; } catch (e) { console.log(e.name + ': ' + e.message); }\ntry { null.x; } catch (e) { console.log(e.name + ': ' + e.message); }\ntry { new Array(-1); } catch (e) { console.log(e.name + ': ' + e.message); }",
          "recap": "You learned the core behavior and best practices for Syntax and runtime errors."
        },
        {
          "title": "try and catch",
          "overview": "Errors happen: bad JSON, missing data, failed requests. Without handling, one error stops the whole script. A `try` block runs risky code; if it throws, JavaScript jumps to `catch` and gives you the error object.",
          "steps": [
            "Handle only errors you can do something about: show a message, use a default, or retry. Don't swallow errors with an empty `catch`, because that hides bugs. Re-throw what you can't handle.",
            "With `async/await`, wrap `await` calls in `try/catch` to handle rejected promises the same way. Note that `try/catch` can't catch errors inside a callback that runs later, such as a `setTimeout` function."
          ],
          "examples": [
            {
              "title": "try and catch in Action",
              "lang": "JavaScript",
              "code": "try {\n  JSON.parse('{bad json}');\n} catch (err) {\n  console.log('Failed:', err.name);\n}\nconsole.log('still running');",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Writing an empty `catch {}`. At minimum log the error."
          ],
          "practice": "Write `safeParse(text, fallback)` that returns the parsed JSON or the fallback if parsing fails.",
          "recap": "You learned the core behavior and best practices for try and catch."
        },
        {
          "title": "throw",
          "overview": "`throw` stops the current function and sends an error up to the nearest `catch`. Throw `Error` objects (not strings), because they carry a message and a stack trace.",
          "steps": [
            "Validate inputs early and throw clear messages, such as 'Age must be positive'. Create custom error classes by extending `Error` so callers can tell error types apart with `instanceof`."
          ],
          "examples": [
            {
              "title": "throw in Action",
              "lang": "JavaScript",
              "code": "function div(a, b) {\n  if (b === 0) throw new Error('Cannot divide by zero');\n  return a / b;\n}\ntry { div(1, 0); } catch (e) { console.log(e.message); }",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Throwing plain strings, which have no stack trace."
          ],
          "practice": "Write `setAge(n)` that throws for negative or non-numeric input, and catch it.",
          "recap": "You learned the core behavior and best practices for throw."
        },
        {
          "title": "finally",
          "overview": "`finally` runs after `try` and `catch` no matter what, even when you `return` or throw inside them. That makes it right for cleanup: closing files, hiding spinners, releasing locks.",
          "steps": [
            "A `return` inside `finally` overrides earlier returns, which is confusing, so avoid it."
          ],
          "examples": [
            {
              "title": "finally in Action",
              "lang": "JavaScript",
              "code": "try {\n  console.log('working');\n  throw new Error('x');\n} catch {\n  console.log('failed');\n} finally {\n  console.log('cleanup');\n}",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Putting cleanup only in `try`, so it's skipped when an error occurs."
          ],
          "practice": "Simulate loading: show 'Loading…', fetch something that fails, show the error, and always print 'Done'.",
          "recap": "You learned the core behavior and best practices for finally."
        },
        {
          "title": "Debugging with DevTools",
          "overview": "Use a method: reproduce the bug, find where reality differs from your expectation, form a hypothesis and test it. Tools: `console.log`, the Sources tab with breakpoints, the Network tab for requests and the Elements tab for the DOM.",
          "steps": [
            "Breakpoints pause execution so you can inspect variables and the call stack. Watch expressions and 'Pause on exceptions' find hidden problems faster than adding logs everywhere."
          ],
          "examples": [
            {
              "title": "Debugging with DevTools in Action",
              "lang": "JavaScript",
              "code": "function total(items) {\n  let sum = 0;\n  for (const i of items) {\n    // debugger;  // uncomment to pause here\n    sum += i.price;\n  }\n  return sum;\n}\nconsole.log(total([{ price: 5 }, { price: 7 }]));",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Changing code randomly instead of understanding the cause."
          ],
          "practice": "Set a breakpoint inside a loop and step through it, watching the running total.",
          "solution": "function total(items) {\n  let sum = 0;\n  for (const n of items) {\n    debugger; // pauses here; watch `sum` and `n`, press F10 to step\n    sum += n;\n  }\n  return sum;\n}\nconsole.log(total([1, 2, 3]));",
          "recap": "You learned the core behavior and best practices for Debugging with DevTools."
        },
        {
          "title": "Breakpoints and console methods",
          "overview": "Set a breakpoint by clicking a line number in Sources. Step over (F10), step into (F11), step out (Shift+F11) and resume (F8). Conditional breakpoints pause only when an expression is true; the `debugger` statement pauses in code.",
          "steps": [
            "Beyond `log`: `console.table` for arrays of objects, `console.group` to organise output, `console.time` to measure speed, `console.assert` for checks and `console.error` for failures."
          ],
          "examples": [
            {
              "title": "Breakpoints and console methods in Action",
              "lang": "JavaScript",
              "code": "console.group('Order');\nconsole.table([{ item: 'pen', qty: 2 }]);\nconsole.assert(1 === 2, 'math is broken');\nconsole.groupEnd();",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Leaving `debugger` and noisy logs in production code."
          ],
          "practice": "Use `console.time` to compare a `for` loop with `reduce` on a large array.",
          "solution": "const big = Array.from({ length: 100000 }, (_, i) => i);\nconsole.time('for');\nlet a = 0; for (let i = 0; i < big.length; i++) a += big[i];\nconsole.timeEnd('for');\nconsole.time('reduce');\nconsole.log(big.reduce((x, y) => x + y, 0));\nconsole.timeEnd('reduce');",
          "recap": "You learned the core behavior and best practices for Breakpoints and console methods."
        }
      ],
      "practicalTask": {
        "title": "Error Handling and Debugging Mini-Challenge",
        "goal": "Apply Error Handling and Debugging concepts inside the Techspace JavaScript Playground.",
        "steps": [
          "Open the Coding Playground in Web/JS mode.",
          "Pick two concepts from 12. Error Handling and Debugging and combine them in a small working snippet.",
          "Test edge cases and verify console output."
        ]
      },
      "quiz": []
    },
    {
      "title": "13. JavaScript in Practice",
      "summary": "8 interactive lessons covering JavaScript in Practice",
      "lessons": [
        {
          "title": "JSON",
          "overview": "JSON is a text format for sending data. It looks like a JavaScript object but is stricter: keys need double quotes, no trailing commas, no comments, and only strings, numbers, booleans, `null`, arrays and objects are allowed.",
          "steps": [
            "`JSON.stringify(value)` converts data to text; `JSON.parse(text)` converts text back, throwing on invalid input. Functions and `undefined` are dropped, and dates become strings.",
            "Use `JSON.stringify(obj, null, 2)` for readable output, and always wrap `JSON.parse` in `try/catch` for untrusted text."
          ],
          "examples": [
            {
              "title": "JSON in Action",
              "lang": "JavaScript",
              "code": "const text = JSON.stringify({ id: 1, tags: ['js'] });\nconsole.log(text);\nconsole.log(JSON.parse(text).tags[0]);",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Parsing a JSON string that uses single quotes, which isn't valid JSON."
          ],
          "practice": "Convert an object with a date and a function to JSON and see what is lost. Then parse it back.",
          "recap": "You learned the core behavior and best practices for JSON."
        },
        {
          "title": "Date and Math",
          "overview": "`new Date()` creates the current moment, and `new Date(y, monthIndex, d)` a specific one. Months start at 0! Use `getFullYear`, `getDay`, `toISOString` and `Intl.DateTimeFormat` for display.",
          "steps": [
            "`Math` has `round`, `floor`, `ceil`, `abs`, `min`, `max`, `pow` and `random`. Date maths works with milliseconds: subtract two dates to get a difference."
          ],
          "examples": [
            {
              "title": "Date and Math in Action",
              "lang": "JavaScript",
              "code": "const d = new Date(2026, 0, 15);\nconsole.log(d.getFullYear(), d.getMonth() + 1);\nconsole.log(Math.round(2.5), Math.floor(-2.5), Math.max(3, 9));\nconsole.log(Math.floor(Math.random() * 6) + 1);",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Forgetting that January is month 0."
          ],
          "practice": "Calculate the number of days until the next New Year.",
          "recap": "You learned the core behavior and best practices for Date and Math."
        },
        {
          "title": "Regular expressions",
          "overview": "A regular expression (regex) describes a pattern of text. Common pieces: `\\d` digits, `\\w` word characters, `.` any character, `+` one or more, `*` zero or more, `?` optional, `^`/`$` start/end, `[]` sets and `()` groups.",
          "steps": [
            "Flags change behaviour: `g` finds all matches, `i` ignores case. Methods: `test` (yes/no), `match`/`matchAll` (extract) and `replace` (change).",
            "Start simple and test patterns in a regex tool. Don't use regex for everything: for complex formats such as HTML, use a real parser."
          ],
          "examples": [
            {
              "title": "Regular expressions in Action",
              "lang": "JavaScript",
              "code": "const re = /\\d{3}/g;\nconsole.log(re.test('abc123'));\nconsole.log('a1b22c333'.match(/\\d+/g));\nconsole.log(/^\\S+@\\S+\\.\\S+$/.test('me@mail.com'));",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Forgetting `^` and `$`, so a pattern matches part of the text and passes bad input."
          ],
          "practice": "Write a regex to validate a 10-digit phone number, then extract all hashtags from a sentence.",
          "recap": "You learned the core behavior and best practices for Regular expressions."
        },
        {
          "title": "Map and Set",
          "overview": "A `Map` stores key-value pairs like an object, but keys can be any type and the insertion order is guaranteed. It has `get`, `set`, `has`, `delete` and `size`.",
          "steps": [
            "A `Set` stores unique values only, so adding a duplicate does nothing. It is the quickest way to remove duplicates and to check whether a value is present.",
            "Both are iterable with `for...of` and convert easily with spread: `[...set]`. Choose `Map` for dynamic keys and `Set` for membership checks."
          ],
          "examples": [
            {
              "title": "Map and Set in Action",
              "lang": "JavaScript",
              "code": "const m = new Map([['a', 1]]);\nm.set('b', 2);\nconsole.log(m.get('b'), m.size);\nconsole.log([...new Set([1, 2, 2, 3, 3])]);",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Using `map[key]` syntax on a Map. Use `map.get(key)`."
          ],
          "practice": "Count how often each word appears in a sentence using a Map, then list the unique words with a Set.",
          "recap": "You learned the core behavior and best practices for Map and Set."
        },
        {
          "title": "Error objects",
          "overview": "`new Error('message')` creates an error with `name`, `message` and `stack`. Built-ins include `TypeError`, `RangeError` and `SyntaxError`. Extend `Error` for custom types and check with `instanceof`.",
          "steps": [
            "The optional `cause` option chains errors: `new Error('Save failed', { cause: err })`."
          ],
          "examples": [
            {
              "title": "Error objects in Action",
              "lang": "JavaScript",
              "code": "class AppError extends Error {}\ntry { null.x; } catch (e) { console.log(e.name); }\ntry { throw new AppError('custom'); }\ncatch (e) { console.log(e instanceof Error, e.message); }",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Throwing strings instead of Error objects."
          ],
          "practice": "Create `ValidationError` extending `Error` and catch it separately.",
          "recap": "You learned the core behavior and best practices for Error objects."
        },
        {
          "title": "ES modules",
          "overview": "ES modules are the standard module system. In Node, use `.mjs` or set `\"type\": \"module\"`. They support top-level `await`, strict mode and static `import` analysis, which lets tools remove unused code.",
          "steps": [
            "Local imports need explicit extensions: `./utils.js`. Use dynamic `import()` for lazy loading."
          ],
          "examples": [
            {
              "title": "ES modules in Action",
              "lang": "JavaScript",
              "code": "// index.html: <script type=\"module\" src=\"app.js\"></script>\nimport { greet } from './utils.js';\nconsole.log(greet('Asha'));",
              "output": "Hello, Asha"
            }
          ],
          "commonErrors": [
            "Forgetting the `.js` extension in Node."
          ],
          "practice": "Convert a CommonJS project to ES modules.",
          "solution": "// package.json: { \"type\": \"module\" }\n// before: const fs = require('fs');\nimport fs from 'node:fs';\n// before: module.exports = fn;\nexport default function fn() {}",
          "recap": "You learned the core behavior and best practices for ES modules."
        },
        {
          "title": "npm and package.json",
          "overview": "`package.json` describes your project: name, version, scripts and dependencies. `npm install` reads it and downloads packages into `node_modules`; `package-lock.json` records exact versions so everyone gets the same tree.",
          "steps": [
            "`scripts` let you define commands such as `npm start` and `npm test`. Use `dependencies` for runtime packages and `devDependencies` for tools like linters."
          ],
          "examples": [
            {
              "title": "npm and package.json in Action",
              "lang": "JavaScript",
              "code": "// npm init -y && npm install express\n{\n  \"name\": \"demo\",\n  \"type\": \"module\",\n  \"scripts\": { \"start\": \"node index.js\" },\n  \"dependencies\": { \"express\": \"^4.19.0\" }\n}",
              "output": "npm start runs node index.js"
            }
          ],
          "commonErrors": [
            "Committing `node_modules` to git. Add it to `.gitignore`."
          ],
          "practice": "Run `npm init -y`, add a `start` script and run it.",
          "solution": "// npm init -y\n// package.json -> \"scripts\": { \"start\": \"node index.js\" }\n// npm start",
          "recap": "You learned the core behavior and best practices for npm and package.json."
        },
        {
          "title": "Environment variables in Node.js",
          "overview": "`process.env` holds environment variables as strings. Convert numbers explicitly: `Number(process.env.PORT)`. Provide defaults with `??` and fail early if required values are missing.",
          "steps": [
            "Use `node --env-file=.env` during development and a secrets manager in production."
          ],
          "examples": [
            {
              "title": "Environment variables in Node.js in Action",
              "lang": "JavaScript",
              "code": "const port = Number(process.env.PORT) || 3000;\nconsole.log('Listening on', port);\n// PORT=8080 node app.js",
              "output": "Listening on 8080"
            }
          ],
          "commonErrors": [
            "Committing `.env` to git."
          ],
          "practice": "Read `PORT` and `NODE_ENV` and print different messages in each mode.",
          "solution": "const port = Number(process.env.PORT) || 3000;\nif (process.env.NODE_ENV === 'production') console.log('Prod on', port);\nelse console.log('Dev on', port);",
          "recap": "You learned the core behavior and best practices for Environment variables in Node.js."
        }
      ],
      "practicalTask": {
        "title": "JavaScript in Practice Mini-Challenge",
        "goal": "Apply JavaScript in Practice concepts inside the Techspace JavaScript Playground.",
        "steps": [
          "Open the Coding Playground in Web/JS mode.",
          "Pick two concepts from 13. JavaScript in Practice and combine them in a small working snippet.",
          "Test edge cases and verify console output."
        ]
      },
      "quiz": []
    },
    {
      "title": "14. Node.js and Backend Basics",
      "summary": "11 interactive lessons covering Node.js and Backend Basics",
      "lessons": [
        {
          "title": "What is Node.js?",
          "overview": "Node.js is a runtime that lets you run JavaScript outside a browser. It is built on Chrome's V8 engine and adds APIs for files, networking and processes instead of the DOM.",
          "steps": [
            "Its event-driven, non-blocking design means one process can handle thousands of connections while waiting on I/O. It's popular for APIs, tooling, scripts and real-time apps.",
            "Node is single-threaded for your JavaScript, so heavy CPU work blocks everything. Use worker threads or other services for that."
          ],
          "examples": [
            {
              "title": "What is Node.js? in Action",
              "lang": "JavaScript",
              "code": "// save as hello.js, run: node hello.js\nconsole.log('Node version:', process.version);",
              "output": "Node version: v22.x"
            }
          ],
          "commonErrors": [
            "Writing code that blocks the event loop, which delays every request."
          ],
          "practice": "Run `node -v`, then write a script that prints `process.platform`.",
          "solution": "// node -v\nconsole.log(process.platform);",
          "recap": "You learned the core behavior and best practices for What is Node.js?."
        },
        {
          "title": "Running scripts with Node",
          "overview": "Run a file with `node file.js`. Command-line arguments are in `process.argv` (the first two entries are Node and the script path). Use `process.exit(code)` to stop with an exit code.",
          "steps": [
            "Use `node --watch file.js` to rerun when files change. Typing `node` alone opens a REPL for quick experiments."
          ],
          "examples": [
            {
              "title": "Running scripts with Node in Action",
              "lang": "JavaScript",
              "code": "// node greet.js Asha\nconst name = process.argv[2] ?? 'world';\nconsole.log(`Hello, ${name}`);",
              "output": "Hello, Asha"
            }
          ],
          "commonErrors": [
            "Forgetting that `process.argv[0]` and `[1]` aren't your arguments."
          ],
          "practice": "Write a script that takes two numbers as arguments and prints their sum.",
          "solution": "// sum.js  ->  node sum.js 4 6\nconst [a, b] = process.argv.slice(2).map(Number);\nconsole.log(a + b);",
          "recap": "You learned the core behavior and best practices for Running scripts with Node."
        },
        {
          "title": "CommonJS and ES modules",
          "overview": "CommonJS (`require`, `module.exports`) is Node's original, synchronous module system. ES modules (`import`, `export`) are the official standard, support top-level `await` and work in browsers too.",
          "steps": [
            "Node uses ES modules when the file ends in `.mjs` or `package.json` has `\"type\": \"module\"`. In ES modules, local imports need the file extension, e.g. `./utils.js`."
          ],
          "examples": [
            {
              "title": "CommonJS and ES modules in Action",
              "lang": "JavaScript",
              "code": "// CommonJS\nconst fs = require('fs');\nmodule.exports = { read: fs.readFileSync };\n// ES module\nimport { readFileSync } from 'node:fs';\nexport { readFileSync as read };",
              "output": "Both load the fs module"
            }
          ],
          "commonErrors": [
            "Mixing `require` and `import` in the same file."
          ],
          "practice": "Convert a small CommonJS file to ES modules and run it.",
          "solution": "// CommonJS: const add = (a, b) => a + b; module.exports = { add };\n// ESM:\nexport const add = (a, b) => a + b;\nimport { add } from './math.js';",
          "recap": "You learned the core behavior and best practices for CommonJS and ES modules."
        },
        {
          "title": "npm packages",
          "overview": "`npm install pkg` adds a runtime dependency, `-D` a development one. Packages live in `node_modules`; versions are recorded in `package.json` and `package-lock.json`. Use `npx` to run package tools without installing.",
          "steps": [
            "Check popularity, maintenance and size before adding a dependency, and run `npm audit` regularly."
          ],
          "examples": [
            {
              "title": "npm packages in Action",
              "lang": "JavaScript",
              "code": "// npm install lodash\n// npm install -D nodemon\nimport _ from 'lodash';\nconsole.log(_.chunk([1, 2, 3, 4], 2));",
              "output": "[[1,2],[3,4]]"
            }
          ],
          "commonErrors": [
            "Installing packages for tiny tasks that a few lines can do."
          ],
          "practice": "Install `lodash`, use `_.chunk`, then remove it with `npm uninstall`.",
          "solution": "// npm install lodash\nimport _ from 'lodash';\nconsole.log(_.chunk([1, 2, 3, 4, 5], 2)); // [[1,2],[3,4],[5]]\n// npm uninstall lodash",
          "recap": "You learned the core behavior and best practices for npm packages."
        },
        {
          "title": "File system basics",
          "overview": "The `fs` module reads and writes files. The promise version (`node:fs/promises`) works with `async/await` and doesn't block the event loop. The synchronous versions (`readFileSync`) are fine at startup but bad in servers.",
          "steps": [
            "Always handle errors: files may not exist or may lack permission. Use the `path` module to build paths so they work on every operating system."
          ],
          "examples": [
            {
              "title": "File system basics in Action",
              "lang": "JavaScript",
              "code": "import { readFile, writeFile } from 'node:fs/promises';\nawait writeFile('note.txt', 'Hi');\nconsole.log(await readFile('note.txt', 'utf8'));",
              "output": "Hi"
            }
          ],
          "commonErrors": [
            "Using `readFileSync` inside request handlers."
          ],
          "practice": "Write a script that reads a JSON file, adds a field and saves it back.",
          "solution": "import { readFile, writeFile } from 'node:fs/promises';\nconst data = JSON.parse(await readFile('data.json', 'utf8'));\ndata.updated = true;\nawait writeFile('data.json', JSON.stringify(data, null, 2));",
          "recap": "You learned the core behavior and best practices for File system basics."
        },
        {
          "title": "HTTP server basics",
          "overview": "`http.createServer(handler)` calls your handler for every request with `req` (method, URL, headers) and `res`. You set a status code and headers with `res.writeHead`, then finish with `res.end(body)`.",
          "steps": [
            "This is what frameworks like Express build on. Doing routing by hand with `req.url` and `req.method` shows what's happening underneath."
          ],
          "examples": [
            {
              "title": "HTTP server basics in Action",
              "lang": "JavaScript",
              "code": "import http from 'node:http';\nhttp.createServer((req, res) => {\n  res.writeHead(200, { 'Content-Type': 'text/plain' });\n  res.end('Hello from Node');\n}).listen(3000);",
              "output": "Visit http://localhost:3000 → Hello from Node"
            }
          ],
          "commonErrors": [
            "Forgetting `res.end()`, so the browser waits forever."
          ],
          "practice": "Create a server returning 'Home' on `/` and a JSON object on `/api`, and 404 for everything else.",
          "solution": "import http from 'node:http';\nhttp.createServer((req, res) => {\n  if (req.url === '/') { res.end('Home'); }\n  else if (req.url === '/api') {\n    res.setHeader('Content-Type', 'application/json');\n    res.end(JSON.stringify({ ok: true }));\n  } else { res.statusCode = 404; res.end('Not found'); }\n}).listen(3000);",
          "recap": "You learned the core behavior and best practices for HTTP server basics."
        },
        {
          "title": "Express.js introduction",
          "overview": "Express is a minimal web framework for Node. It adds routing (`app.get`, `app.post`), middleware (functions that run for each request, such as `express.json()`) and convenient helpers like `res.json` and `res.status`.",
          "steps": [
            "Install with `npm install express`, create an app, define routes and call `app.listen(port)`. Middleware order matters: they run in the order they're registered."
          ],
          "examples": [
            {
              "title": "Express.js introduction in Action",
              "lang": "JavaScript",
              "code": "import express from 'express';\nconst app = express();\napp.get('/', (req, res) => res.send('Hello Express'));\napp.listen(3000);",
              "output": "Visit http://localhost:3000 → Hello Express"
            }
          ],
          "commonErrors": [
            "Registering routes before `express.json()` and getting an empty `req.body`."
          ],
          "practice": "Create an Express app with `/` and `/about` routes and a 404 handler.",
          "solution": "import express from 'express';\nconst app = express();\napp.get('/', (req, res) => res.send('Home'));\napp.get('/about', (req, res) => res.send('About'));\napp.use((req, res) => res.status(404).send('Not found'));\napp.listen(3000);",
          "recap": "You learned the core behavior and best practices for Express.js introduction."
        },
        {
          "title": "Routes and request/response",
          "overview": "A route pairs an HTTP method with a path. Dynamic parts like `/users/:id` appear in `req.params`; query strings (`?q=js`) in `req.query`; JSON bodies in `req.body`.",
          "steps": [
            "Respond with `res.json(data)`, `res.status(404).json({ error })` or `res.sendStatus(204)`. Always send exactly one response per request."
          ],
          "examples": [
            {
              "title": "Routes and request/response in Action",
              "lang": "JavaScript",
              "code": "app.get('/users/:id', (req, res) => {\n  res.json({ id: req.params.id, q: req.query.q });\n});\n// GET /users/5?q=js",
              "output": "{\"id\":\"5\",\"q\":\"js\"}"
            }
          ],
          "commonErrors": [
            "Sending two responses, which throws 'Cannot set headers after they are sent'."
          ],
          "practice": "Add `GET /users/:id` that returns a user or a 404 JSON error.",
          "solution": "app.get('/users/:id', (req, res) => {\n  const user = users.find(u => u.id === Number(req.params.id));\n  if (!user) return res.status(404).json({ error: 'User not found' });\n  res.json(user);\n});",
          "recap": "You learned the core behavior and best practices for Routes and request/response."
        },
        {
          "title": "REST API basics",
          "overview": "REST organises an API around resources with consistent URLs and HTTP methods: `GET /todos` lists, `GET /todos/1` reads one, `POST /todos` creates, `PUT`/`PATCH` updates and `DELETE` removes.",
          "steps": [
            "Use proper status codes (200 OK, 201 Created, 400 Bad Request, 404 Not Found, 500 Server Error) and return JSON. Validate input and keep URLs as nouns, not verbs."
          ],
          "examples": [
            {
              "title": "REST API basics in Action",
              "lang": "JavaScript",
              "code": "app.get('/todos', (req, res) => res.json(todos));\napp.post('/todos', (req, res) => {\n  todos.push(req.body);\n  res.status(201).json(req.body);\n});\napp.delete('/todos/:id', (req, res) => res.sendStatus(204));",
              "output": "201 Created with the new todo"
            }
          ],
          "commonErrors": [
            "Using verbs in URLs like `/getUsers` instead of `GET /users`."
          ],
          "practice": "Design the routes and status codes for a simple 'notes' API on paper, then implement them.",
          "solution": "// GET /notes -> 200 | GET /notes/:id -> 200 or 404\n// POST /notes -> 201 | PUT /notes/:id -> 200 or 404 | DELETE /notes/:id -> 204\napp.post('/notes', (req, res) => {\n  const note = { id: Date.now(), ...req.body };\n  notes.push(note);\n  res.status(201).json(note);\n});",
          "recap": "You learned the core behavior and best practices for REST API basics."
        },
        {
          "title": "Environment variables",
          "overview": "Environment variables keep configuration and secrets out of source code: ports, database URLs, API keys. Read them with `process.env.NAME`; values are always strings.",
          "steps": [
            "In development use a `.env` file with `node --env-file=.env app.js`. Add `.env` to `.gitignore`, and commit a `.env.example` listing the names without values."
          ],
          "examples": [
            {
              "title": "Environment variables in Action",
              "lang": "JavaScript",
              "code": "// .env: API_KEY=abc123\nconst key = process.env.API_KEY;\nif (!key) throw new Error('API_KEY missing');\nconsole.log('Key loaded:', key.length, 'chars');",
              "output": "Key loaded: 6 chars"
            }
          ],
          "commonErrors": [
            "Committing real secrets to a public repository."
          ],
          "practice": "Make a server that reads `PORT` and fails with a clear message if `API_KEY` is missing.",
          "solution": "if (!process.env.API_KEY) {\n  console.error('Missing API_KEY');\n  process.exit(1);\n}\nconst port = process.env.PORT || 3000;",
          "recap": "You learned the core behavior and best practices for Environment variables."
        },
        {
          "title": "Backend project structure",
          "overview": "Separate responsibilities: `routes` map URLs to handlers, `controllers` handle requests, `services` contain business logic, `models` talk to data, `middleware` holds shared checks. Configuration comes from environment variables.",
          "steps": [
            "Small projects can start flat; split when files grow. Consistent structure helps teams navigate."
          ],
          "examples": [
            {
              "title": "Backend project structure in Action",
              "lang": "JavaScript",
              "code": "// npm init -y\nproject/\n  src/\n    routes/todos.js\n    controllers/todoController.js\n    services/todoService.js\n    app.js\n  .env\n  package.json",
              "output": "Each layer has one responsibility"
            }
          ],
          "commonErrors": [
            "Putting all logic inside route handlers."
          ],
          "practice": "Sketch a folder layout for a 'notes' API and say where validation belongs.",
          "solution": "// notes-api/\n//   src/routes/notes.js         (URL -> handler)\n//   src/controllers/notes.js    (logic)\n//   src/middleware/validate.js  <- validation goes here, before controllers\n//   server.js, .env, package.json",
          "recap": "You learned the core behavior and best practices for Backend project structure."
        }
      ],
      "practicalTask": {
        "title": "Node.js and Backend Basics Mini-Challenge",
        "goal": "Apply Node.js and Backend Basics concepts inside the Techspace JavaScript Playground.",
        "steps": [
          "Open the Coding Playground in Web/JS mode.",
          "Pick two concepts from 14. Node.js and Backend Basics and combine them in a small working snippet.",
          "Test edge cases and verify console output."
        ]
      },
      "quiz": []
    },
    {
      "title": "15. Advanced Concepts",
      "summary": "11 interactive lessons covering Advanced Concepts",
      "lessons": [
        {
          "title": "Execution context",
          "overview": "When code runs, JavaScript creates an execution context holding the variables, `this` and a link to the outer scope. There's a global context and one for each function call. They're managed on the call stack.",
          "steps": [
            "Contexts work in two phases: creation (hoisting, setting up scope) and execution (running line by line)."
          ],
          "examples": [
            {
              "title": "Execution context in Action",
              "lang": "JavaScript",
              "code": "var a = 1;\nfunction outer() {\n  var a = 2;\n  function inner() { return a; }\n  return inner();\n}\nconsole.log(outer(), a);",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Believing variables can't be used before their line; `var` and functions can (hoisting)."
          ],
          "practice": "Draw the call stack for three nested function calls.",
          "solution": "function c() { console.log('c'); }\nfunction b() { c(); }\nfunction a() { b(); }\na();\n// stack: global -> a -> b -> c, then c, b, a pop off",
          "recap": "You learned the core behavior and best practices for Execution context."
        },
        {
          "title": "Call stack",
          "overview": "The call stack records which function is currently running and where to return. Calling a function pushes a frame on top; returning pops it off. JavaScript can only run the top frame.",
          "steps": [
            "The stack has a limited size. Infinite or very deep recursion fills it, causing a 'Maximum call stack size exceeded' error. Error messages also show a stack trace, listing the calls that led to the problem, which is your best debugging clue.",
            "While the stack is busy, nothing else runs, including clicks and rendering. That's why long synchronous loops freeze pages."
          ],
          "examples": [
            {
              "title": "Call stack in Action",
              "lang": "JavaScript",
              "code": "function a() { return b(); }\nfunction b() { return c(); }\nfunction c() { return new Error().stack.split('\\n').length > 1; }\nconsole.log(a());\ntry { (function f() { f(); })(); } catch (e) { console.log(e.name); }",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Reading only the top line of a stack trace. The calling functions often show the real cause."
          ],
          "practice": "Write three functions calling each other and throw an error at the end. Read the stack trace from top to bottom.",
          "recap": "You learned the core behavior and best practices for Call stack."
        },
        {
          "title": "Hoisting",
          "overview": "Before running a scope, JavaScript scans it and registers declarations. This is called hoisting. It looks as if declarations move to the top, though nothing physically moves.",
          "steps": [
            "Function declarations are hoisted completely, so you can call them before they appear. `var` variables are hoisted but start as `undefined`. `let` and `const` are hoisted too but stay in the temporal dead zone until their line runs, and reading them early throws a `ReferenceError`.",
            "The practical rule: declare variables at the top of their scope with `const` (or `let`) and define functions before using them. Then hoisting rarely surprises you."
          ],
          "examples": [
            {
              "title": "Hoisting in Action",
              "lang": "JavaScript",
              "code": "console.log(typeof hello);\nfunction hello() {}\nconsole.log(v);\nvar v = 5;",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Assuming `var x = 5` is hoisted with its value. Only the declaration is hoisted; the assignment stays in place."
          ],
          "practice": "Predict what each `console.log` prints, then add a `let` version and see the ReferenceError.",
          "recap": "You learned the core behavior and best practices for Hoisting."
        },
        {
          "title": "Lexical environment",
          "overview": "A lexical environment stores a scope's variables and a reference to its parent. 'Lexical' means scope is decided by where code is written. Name lookup walks up the chain until found, or throws a `ReferenceError`.",
          "steps": [
            "Closures are simply functions that keep their lexical environment alive."
          ],
          "examples": [
            {
              "title": "Lexical environment in Action",
              "lang": "JavaScript",
              "code": "const x = 'global';\nfunction outer() {\n  const x = 'outer';\n  return () => x;\n}\nfunction test() {\n  const x = 'test';\n  return outer()();\n}\nconsole.log(test());",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Expecting a function to see variables of whoever called it."
          ],
          "practice": "Predict which `x` is used in a function defined in one scope and called from another.",
          "solution": "const x = 'global';\nfunction show() { console.log(x); }\nfunction run() { const x = 'local'; show(); }\nrun(); // 'global' (scope is where the function was defined)",
          "recap": "You learned the core behavior and best practices for Lexical environment."
        },
        {
          "title": "Prototype chain",
          "overview": "Every object has a hidden link to another object, its prototype. When you read a property that isn't on the object itself, JavaScript follows the link and looks there, then at that object's prototype, and so on until `null`. This is the prototype chain.",
          "steps": [
            "That is how arrays get `map` and `filter` (from `Array.prototype`) and how every object gets `toString` (from `Object.prototype`). Methods are shared, so they aren't copied for every instance.",
            "`class` syntax is a cleaner way to set up prototypes. `extends` simply links one prototype to another."
          ],
          "examples": [
            {
              "title": "Prototype chain in Action",
              "lang": "JavaScript",
              "code": "const animal = { eats: true };\nconst dog = Object.create(animal);\ndog.barks = true;\nconsole.log(dog.eats, Object.getPrototypeOf(dog) === animal);",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Putting a method inside the constructor, creating a new copy for every object. Define it in the class body instead."
          ],
          "practice": "Create `animal`, then `dog = Object.create(animal)`. Add `speak` to `animal` and call it on `dog`. Then override it on `dog`.",
          "recap": "You learned the core behavior and best practices for Prototype chain."
        },
        {
          "title": "this binding",
          "overview": "The value of `this` depends on how a function is called: as a method (`obj.f()`), plainly (`f()`), with `new`, or with `call`, `apply` and `bind`. In strict mode a plain call gives `undefined`.",
          "steps": [
            "Arrow functions are different: they don't have their own `this`, they use the one from where they were written. That is why they are great inside methods and callbacks.",
            "Rule of thumb: use regular functions for object methods, and arrow functions for callbacks that need the surrounding `this`."
          ],
          "examples": [
            {
              "title": "this binding in Action",
              "lang": "JavaScript",
              "code": "const u = { n: 'Asha' };\nfunction hi() { return 'Hi ' + this.n; }\nconsole.log(hi.call(u));\nconst bound = hi.bind({ n: 'Ravi' });\nconsole.log(bound());",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Using an arrow function as an object method and expecting `this` to be the object."
          ],
          "practice": "Write an object with a method that uses `setTimeout`. Make it print `this.name` correctly using an arrow function.",
          "recap": "You learned the core behavior and best practices for this binding."
        },
        {
          "title": "Event loop",
          "overview": "JavaScript runs your code on a single thread, one task at a time. So how does a timer or a network request not freeze the page? The browser (or Node) handles that waiting outside the engine and queues a callback when the work is done.",
          "steps": [
            "The event loop repeatedly checks: is the call stack empty? If so, run every queued microtask (promise callbacks), then take one macrotask (a timer or event callback) and run it. That is why `Promise.then` output appears before `setTimeout(..., 0)` output.",
            "This explains why a long loop freezes the page: nothing else can run until the stack is empty. Break big work into chunks, or move it to a Web Worker."
          ],
          "examples": [
            {
              "title": "Event loop in Action",
              "lang": "JavaScript",
              "code": "console.log('1 sync');\nsetTimeout(() => console.log('4 timeout'), 0);\nPromise.resolve().then(() => console.log('3 promise'));\nconsole.log('2 sync');",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Believing `setTimeout(fn, 0)` runs immediately. It runs after the current code and all pending microtasks."
          ],
          "practice": "Predict the printed order of: sync log, `setTimeout`, `Promise.then`, `queueMicrotask`, sync log. Then run it and check.",
          "recap": "You learned the core behavior and best practices for Event loop."
        },
        {
          "title": "Microtasks and macrotasks",
          "overview": "After running a task, JavaScript runs every microtask (promise callbacks, `queueMicrotask`) before the next macrotask (`setTimeout`, I/O, events, rendering). So promises beat timers even with 0 ms delay.",
          "steps": [
            "A never-ending microtask loop can starve the page, as rendering waits."
          ],
          "examples": [
            {
              "title": "Microtasks and macrotasks in Action",
              "lang": "JavaScript",
              "code": "setTimeout(() => console.log('macro'), 0);\nqueueMicrotask(() => console.log('micro 1'));\nPromise.resolve().then(() => console.log('micro 2'));\nconsole.log('sync');",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Expecting `setTimeout(fn, 0)` to run before a resolved promise."
          ],
          "practice": "Predict and verify the order of sync code, a timer, a promise and `queueMicrotask`.",
          "recap": "You learned the core behavior and best practices for Microtasks and macrotasks."
        },
        {
          "title": "Iterators and generators",
          "overview": "An iterable has `[Symbol.iterator]()` returning an iterator with `next()`. `for...of`, spread and destructuring use it. A generator function (`function*`) produces one with `yield`, pausing between values and producing them lazily.",
          "steps": [
            "They're good for infinite sequences and custom iteration."
          ],
          "examples": [
            {
              "title": "Iterators and generators in Action",
              "lang": "JavaScript",
              "code": "function* count(n) {\n  for (let i = 1; i <= n; i++) yield i;\n}\nfor (const v of count(3)) console.log(v);",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Spreading an infinite generator, hanging the program."
          ],
          "practice": "Write a generator for the Fibonacci sequence and take the first 10 values.",
          "recap": "You learned the core behavior and best practices for Iterators and generators."
        },
        {
          "title": "WeakMap and WeakSet",
          "overview": "`WeakMap` and `WeakSet` hold object keys weakly: if nothing else references a key, it can be garbage-collected along with its value. Keys must be objects; they're not iterable and have no `size`.",
          "steps": [
            "Good for attaching private metadata or caches to objects without causing leaks."
          ],
          "examples": [
            {
              "title": "WeakMap and WeakSet in Action",
              "lang": "JavaScript",
              "code": "const meta = new WeakMap();\nlet el = { id: 1 };\nmeta.set(el, { clicks: 3 });\nconsole.log(meta.get(el), meta.has({}));\nel = null; // entry can now be collected",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Using them when you need to iterate or count entries (use Map/Set)."
          ],
          "practice": "Store private data for DOM-like objects in a WeakMap.",
          "solution": "const meta = new WeakMap();\nconst obj = {};\nmeta.set(obj, { secret: 42 });\nconsole.log(meta.get(obj).secret);",
          "recap": "You learned the core behavior and best practices for WeakMap and WeakSet."
        },
        {
          "title": "Memory and garbage collection",
          "overview": "JavaScript frees memory automatically for values that are no longer reachable from roots (globals, the call stack). The collector uses mark-and-sweep.",
          "steps": [
            "Leaks occur when something still references unused data: forgotten timers and listeners, unbounded caches, accidental globals and detached DOM nodes. Remove listeners, clear intervals and cap caches."
          ],
          "examples": [
            {
              "title": "Memory and garbage collection in Action",
              "lang": "JavaScript",
              "code": "let big = new Array(1000).fill('x');\nbig = null; // unreachable, collectable\nconst timer = setInterval(() => {}, 1000);\nclearInterval(timer); // always clean up\nconsole.log('cleaned up');",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Adding listeners repeatedly without removing them."
          ],
          "practice": "Use DevTools Memory tab to take a heap snapshot before and after creating many objects.",
          "solution": "// DevTools > Memory > Heap snapshot (before)\nlet big = Array.from({ length: 1e5 }, () => ({ v: 'x' }));\n// take a snapshot (after), then:\nbig = null; // let GC collect it and snapshot again\nconsole.log('done');",
          "recap": "You learned the core behavior and best practices for Memory and garbage collection."
        }
      ],
      "practicalTask": {
        "title": "Advanced Concepts Mini-Challenge",
        "goal": "Apply Advanced Concepts concepts inside the Techspace JavaScript Playground.",
        "steps": [
          "Open the Coding Playground in Web/JS mode.",
          "Pick two concepts from 15. Advanced Concepts and combine them in a small working snippet.",
          "Test edge cases and verify console output."
        ]
      },
      "quiz": []
    },
    {
      "title": "16. Projects and Interview Practice",
      "summary": "8 interactive lessons covering Projects and Interview Practice",
      "lessons": [
        {
          "title": "Interactive counter",
          "overview": "A counter stores a number and changes it when a user clicks controls. This small browser example uses a button and updates the displayed count.",
          "examples": [
            {
              "title": "Interactive counter in Action",
              "lang": "JavaScript",
              "code": "// HTML: <button id=\"count\">Count: 0</button>\nlet count = 0;\ndocument.querySelector(\"#count\").addEventListener(\"click\", event => {\n  count++;\n  event.currentTarget.textContent = `Count: ${count}`;\n});",
              "output": "Each click increases the displayed count by one."
            }
          ],
          "commonErrors": [
            "Updating a variable but forgetting to refresh the display."
          ],
          "practice": "Add a step size input and prevent the counter from going below zero.",
          "solution": "let count = 0;\nconst step = () => Number(stepInput.value) || 1;\nplus.onclick = () => { count += step(); show.textContent = count; };\nminus.onclick = () => { count = Math.max(0, count - step()); show.textContent = count; };",
          "recap": "You learned the core behavior and best practices for Interactive counter."
        },
        {
          "title": "To-do list",
          "overview": "A to-do list teaches state and rendering: keep tasks in an array, write one `render()` function that rebuilds the list from the array, and call it after every change. This pattern is the idea behind frameworks like React.",
          "steps": [
            "Try the demo, then extend it: mark tasks done, filter, save to localStorage."
          ],
          "examples": [
            {
              "title": "To-do list in Action",
              "lang": "JavaScript",
              "code": "const todos = [];\nconst render = () => {\n  list.innerHTML = '';\n  todos.forEach((t, i) => {\n    const li = document.createElement('li');\n    li.textContent = t;\n    li.onclick = () => { todos.splice(i, 1); render(); };\n    list.append(li);\n  });\n};\nadd.onclick = () => { if (t.value.trim()) { todos.push(t.value.trim()); t.value = ''; render(); } };",
              "output": "Add items; click one to remove it"
            }
          ],
          "commonErrors": [
            "Changing the DOM directly without updating the array, so the two disagree."
          ],
          "practice": "Add a 'done' toggle and a counter showing remaining tasks.",
          "solution": "const todos = [{ text: 'Learn JS', done: false }, { text: 'Practice', done: false }];\ntodos[0].done = !todos[0].done;\nconsole.log(todos.filter(t => !t.done).length + ' left');",
          "recap": "You learned the core behavior and best practices for To-do list."
        },
        {
          "title": "Quiz application",
          "overview": "A quiz is data plus a loop of state changes: questions in an array, an index for the current question and a score. Each answer updates the score and advances the index; when the index runs out, show the result.",
          "steps": [
            "Separating data (questions) from logic (rendering) lets you add questions without touching the code."
          ],
          "examples": [
            {
              "title": "Quiz application in Action",
              "lang": "JavaScript",
              "code": "const qs = [{ q: '2 + 2?', o: ['3', '4'], a: 1 }];\nlet i = 0, score = 0;\nfunction show() {\n  q.textContent = qs[i].q;\n  opts.innerHTML = '';\n  qs[i].o.forEach((txt, n) => {\n    const b = document.createElement('button');\n    b.textContent = txt;\n    b.onclick = () => { if (n === qs[i].a) score++; score_el.textContent = score; };\n    opts.append(b);\n  });\n}\nshow();",
              "output": "Shows the question and counts correct answers"
            }
          ],
          "commonErrors": [
            "Hard-coding each question into HTML."
          ],
          "practice": "Add a timer and show the correct answer after each response.",
          "solution": "const qs = [{ q: '2 + 2?', o: ['3', '4'], a: 1 }];\nlet score = 0;\nfunction answer(i) {\n  if (i === qs[0].a) score++;\n  else console.log('Correct answer: ' + qs[0].o[qs[0].a]);\n  console.log('Score', score);\n}\nanswer(0);",
          "recap": "You learned the core behavior and best practices for Quiz application."
        },
        {
          "title": "Weather app with Fetch",
          "overview": "This project uses `fetch` on a real public API. Steps: call the URL, check `ok`, parse JSON, display values and handle errors with `try/catch`. Show a loading message so users know something is happening.",
          "steps": [
            "The demo uses Open-Meteo, which needs no API key."
          ],
          "examples": [
            {
              "title": "Weather app with Fetch in Action",
              "lang": "JavaScript",
              "code": "async function weather(lat, lon) {\n  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;\n  const res = await fetch(url);\n  if (!res.ok) throw new Error('HTTP ' + res.status);\n  const { current_weather: w } = await res.json();\n  out.textContent = `${w.temperature}°C, wind ${w.windspeed} km/h`;\n}\nweather(13.2, 79.1).catch(e => out.textContent = e.message);",
              "output": "e.g. 29°C, wind 12 km/h"
            }
          ],
          "commonErrors": [
            "Not handling a failed request, leaving the UI stuck on 'Loading'."
          ],
          "practice": "Add a city input using Open-Meteo's geocoding API.",
          "solution": "async function city(name) {\n  const g = await fetch('https://geocoding-api.open-meteo.com/v1/search?name=' + encodeURIComponent(name));\n  const { results } = await g.json();\n  return weather(results[0].latitude, results[0].longitude);\n}",
          "recap": "You learned the core behavior and best practices for Weather app with Fetch."
        },
        {
          "title": "Notes app with LocalStorage",
          "overview": "Persisting data is the next step after state: save the array as JSON on every change and load it at startup inside `try/catch`. Remember storage holds only strings and is per-browser.",
          "steps": [
            "The preview below may block storage, so it falls back to memory. In your own HTML file it will persist across refreshes."
          ],
          "examples": [
            {
              "title": "Notes app with LocalStorage in Action",
              "lang": "JavaScript",
              "code": "let notes = JSON.parse(localStorage.getItem('notes') || '[]');\nfunction draw() { list.innerHTML = notes.map(n => `<li>${n.replace(/</g, '&lt;')}</li>`).join(''); }\nsave.onclick = () => {\n  notes.push(n.value); n.value = '';\n  localStorage.setItem('notes', JSON.stringify(notes));\n  draw();\n};\ndraw();",
              "output": "Notes stay after you refresh the page"
            }
          ],
          "commonErrors": [
            "Saving objects without `JSON.stringify`."
          ],
          "practice": "Add delete buttons and save after each deletion.",
          "solution": "let notes = JSON.parse(localStorage.getItem('notes') || '[]');\nfunction remove(id) {\n  notes = notes.filter(n => n.id !== id);\n  localStorage.setItem('notes', JSON.stringify(notes));\n  render();\n}",
          "recap": "You learned the core behavior and best practices for Notes app with LocalStorage."
        },
        {
          "title": "Form validation project",
          "overview": "Good validation is checked on submit, specific and friendly. Collect all problems in an array, display them together and only proceed when it's empty. Always validate again on the server.",
          "steps": [
            "Regex checks like the email one are only a basic sanity check; the real test is sending a confirmation email."
          ],
          "examples": [
            {
              "title": "Form validation project in Action",
              "lang": "JavaScript",
              "code": "form.addEventListener('submit', e => {\n  e.preventDefault();\n  const err = {};\n  if (form.name.value.trim().length < 2) err.name = 'Name too short';\n  if (!/^\\S+@\\S+\\.\\S+$/.test(form.email.value)) err.email = 'Invalid email';\n  if (form.pw.value.length < 8) err.pw = 'Min 8 characters';\n  document.querySelector('#errors').textContent = Object.values(err).join(' · ') || 'All good!';\n});",
              "output": "Shows errors, or 'All good!'"
            }
          ],
          "commonErrors": [
            "Showing only the first error, forcing users to fix problems one by one."
          ],
          "practice": "Show each message next to its own field and highlight it in red.",
          "solution": "form.addEventListener('submit', e => {\n  e.preventDefault();\n  for (const f of form.querySelectorAll('input')) {\n    const bad = !f.value.trim();\n    f.style.borderColor = bad ? 'red' : '';\n    f.nextElementSibling.textContent = bad ? f.name + ' is required' : '';\n  }\n});",
          "recap": "You learned the core behavior and best practices for Form validation project."
        },
        {
          "title": "Mini REST API",
          "overview": "A REST API is the backend side of the earlier projects. With Express you define routes for each action: list, create, update and delete. Keep data in memory first, then swap in a database later without changing the routes.",
          "steps": [
            "Return proper status codes (201 for create, 204 for delete, 404 for missing) and validate the request body. Test with `curl`, Postman or the browser."
          ],
          "examples": [
            {
              "title": "Mini REST API in Action",
              "lang": "JavaScript",
              "code": "import express from 'express';\nconst app = express(); app.use(express.json());\nlet notes = [], id = 1;\napp.get('/notes', (req, res) => res.json(notes));\napp.post('/notes', (req, res) => {\n  const n = { id: id++, text: req.body.text }; notes.push(n); res.status(201).json(n);\n});\napp.delete('/notes/:id', (req, res) => {\n  notes = notes.filter(n => n.id != req.params.id); res.sendStatus(204);\n});\napp.listen(3000);",
              "output": "POST /notes {\"text\":\"hi\"} → 201 {\"id\":1,\"text\":\"hi\"}"
            }
          ],
          "commonErrors": [
            "Not calling `express.json()`, so `req.body` is undefined."
          ],
          "practice": "Add `PUT /notes/:id` and return 404 if the note does not exist.",
          "solution": "import express from 'express';\nconst app = express(); app.use(express.json());\nconst notes = [];\napp.put('/notes/:id', (req, res) => {\n  const n = notes.find(n => n.id === Number(req.params.id));\n  if (!n) return res.status(404).json({ error: 'Not found' });\n  Object.assign(n, req.body);\n  res.json(n);\n});",
          "recap": "You learned the core behavior and best practices for Mini REST API."
        },
        {
          "title": "JavaScript coding challenges",
          "overview": "Challenges build problem-solving speed. Use a routine: restate the problem, pick examples (including edge cases), write the simplest solution, test, then improve. Common themes: strings, arrays, counting and recursion.",
          "steps": [
            "The demo computes three classic checks live as you type."
          ],
          "examples": [
            {
              "title": "JavaScript coding challenges in Action",
              "lang": "JavaScript",
              "code": "const fizz = n => n % 15 === 0 ? 'FizzBuzz' : n % 3 === 0 ? 'Fizz' : n % 5 === 0 ? 'Buzz' : n;\nconsole.log([1, 3, 5, 15].map(fizz));\nconst isPal = s => { const t = s.toLowerCase().replace(/[^a-z0-9]/g, ''); return t === [...t].reverse().join(''); };\nconsole.log(isPal('A man, a plan, a canal: Panama'));\nconst vowels = s => (s.match(/[aeiou]/gi) || []).length;\nconsole.log(vowels('JavaScript'));\nconsole.log([...new Set([1, 2, 2, 3, 3])].length !== 5);",
              "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
            }
          ],
          "commonErrors": [
            "Jumping into code before understanding edge cases such as empty input."
          ],
          "practice": "Solve: two-sum, anagram check and first non-repeating character.",
          "solution": "const twoSum = (a, t) => { const m = new Map(); for (let i = 0; i < a.length; i++) { if (m.has(t - a[i])) return [m.get(t - a[i]), i]; m.set(a[i], i); } };\nconst isAnagram = (a, b) => [...a].sort().join('') === [...b].sort().join('');\nconst firstUnique = s => [...s].find(c => s.indexOf(c) === s.lastIndexOf(c));\nconsole.log(twoSum([2, 7, 11], 9), isAnagram('listen', 'silent'), firstUnique('aabbc'));",
          "recap": "You learned the core behavior and best practices for JavaScript coding challenges."
        }
      ],
      "practicalTask": {
        "title": "Projects and Interview Practice Mini-Challenge",
        "goal": "Apply Projects and Interview Practice concepts inside the Techspace JavaScript Playground.",
        "steps": [
          "Open the Coding Playground in Web/JS mode.",
          "Pick two concepts from 16. Projects and Interview Practice and combine them in a small working snippet.",
          "Test edge cases and verify console output."
        ]
      },
      "quiz": []
    }
  ],
  "projects": [
    {
      "title": "Interactive Quiz & Score Tracker App",
      "difficulty": "Beginner",
      "description": "Build a multi-question quiz web app with live score tracking, instant answer feedback, and high-score saving in LocalStorage.",
      "skills": [
        "Arrays & Objects",
        "DOM Manipulation",
        "Events",
        "LocalStorage"
      ],
      "requirements": [
        "Render one question at a time from a structured array.",
        "Highlight correct vs incorrect options immediately.",
        "Show final score and persist best score in LocalStorage."
      ],
      "setup": "Works directly in any browser or inside the Techspace Playground.",
      "plan": [
        "Store questions as an array of { q, options, answer } objects.",
        "Track currentIndex and score variables cleanly.",
        "Bind click handlers via event delegation on the options container.",
        "Save bestScore to localStorage.getItem/setItem."
      ],
      "starterCode": "const questions = [\n  { q: 'Which keyword declares a block-scoped constant?', options: ['var', 'const', 'let'], answer: 1 }\n];\nlet idx = 0, score = 0;\nconsole.log('Loaded questions:', questions.length);",
      "explanation": "Keeping state in plain JS variables and re-rendering the DOM from state avoids fragile DOM scraping.",
      "expectedResult": "A responsive, zero-dependency quiz app with replay button and persistent high score.",
      "extensions": [
        "Add a countdown timer per question.",
        "Load questions asynchronously with fetch()."
      ]
    },
    {
      "title": "Weather & City Explorer with Fetch API",
      "difficulty": "Intermediate",
      "description": "Fetch real-time weather forecasts from the public Open-Meteo API using async/await, handle network errors, and cache recent cities.",
      "skills": [
        "async/await",
        "Fetch API",
        "JSON",
        "Error Handling",
        "DOM"
      ],
      "requirements": [
        "Search any city and display temperature and wind speed.",
        "Show loading spinner and clear error message on failed requests.",
        "Remember the last 5 searched cities in LocalStorage."
      ],
      "setup": "Uses the free Open-Meteo API (no API key required!).",
      "plan": [
        "Geocode city name using geocoding-api.open-meteo.com.",
        "Fetch forecast coordinates with try/catch and response.ok check.",
        "Render results dynamically and update recent search chips."
      ],
      "starterCode": "async function getWeather(lat, lon) {\n  const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);\n  if (!res.ok) throw new Error('HTTP ' + res.status);\n  return res.json();\n}",
      "explanation": "Checking res.ok is essential because fetch() only rejects on network failures, not HTTP 404/500 responses.",
      "expectedResult": "Instant weather cards for any city worldwide with resilient error handling.",
      "extensions": [
        "Add 7-day forecast charts.",
        "Support geolocation auto-detect."
      ]
    },
    {
      "title": "RESTful Notes API with Node.js & Express",
      "difficulty": "Advanced",
      "description": "Create a backend REST API in Node.js + Express supporting JSON CRUD routes, input validation, and structured error middleware.",
      "skills": [
        "Node.js",
        "Express.js",
        "REST APIs",
        "Middleware",
        "Async Error Handling"
      ],
      "requirements": [
        "Implement GET, POST, PATCH, and DELETE /api/notes endpoints.",
        "Validate request bodies and return proper 400/404/201 HTTP status codes.",
        "Separate routes and error-handling middleware cleanly."
      ],
      "setup": "Run npm init -y && npm install express in a Node 18+ folder.",
      "plan": [
        "Initialize Express with express.json() middleware.",
        "Create an in-memory or JSON-file store for notes.",
        "Add centralized error middleware (err, req, res, next)."
      ],
      "starterCode": "import express from 'express';\nconst app = express();\napp.use(express.json());\nconst notes = [];\napp.get('/api/notes', (req, res) => res.json(notes));\napp.post('/api/notes', (req, res) => {\n  const note = { id: Date.now(), text: String(req.body.text || '') };\n  notes.push(note);\n  res.status(201).json(note);\n});\napp.listen(3000);",
      "explanation": "express.json() parses incoming JSON payloads into req.body, while returning HTTP 201 signals resource creation.",
      "expectedResult": "A working local REST API testable with curl, Postman, or fetch() from your frontend.",
      "extensions": [
        "Persist notes in SQLite or MongoDB.",
        "Add search query filtering (?q=...)."
      ]
    }
  ]
};
