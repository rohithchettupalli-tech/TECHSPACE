window.TECHSPACE_COURSES = window.TECHSPACE_COURSES || {};

Object.assign(window.TECHSPACE_COURSES, {
    flutter: {
        id: "flutter",
        title: "Flutter",
        category: "App Development",
        difficulty: "Beginner",
        intro: "Flutter is Google's cross-platform UI toolkit using Dart to compile smooth 60/120fps Android, iOS, web, and desktop apps from a single codebase.",
        prerequisites: ["Dart basics (classes, named parameters)"],
        outcomes: ["Compose StatelessWidget and StatefulWidget trees", "Lay out UIs cleanly with Row, Column, Expanded, and ListView.builder", "Manage state updates with setState()"],
        modules: [{
            title: "1. Widgets, Layouts & State",
            summary: "Everything in Flutter is a widget—build responsive mobile screens cleanly.",
            lessons: [{
                title: "StatelessWidget vs StatefulWidget & Layouts",
                overview: "StatelessWidget renders immutable UI from constructor parameters; StatefulWidget pairs with a State object whose setState() triggers efficient rebuilds.",
                why: "Hot Reload lets you tweak padding, colors, and widget trees in under a second without losing app state.",
                steps: ["Use Scaffold, AppBar, Column, Row, and Padding.", "Use ListView.builder for long scrollable lists (lazy rendering).", "Update UI state strictly inside setState(() { ... })."],
                syntax: "class CounterPage extends StatefulWidget { ... }\nsetState(() { _count++; });",
                examples: [{
                    title: "Interactive Study Counter Widget",
                    lang: "Dart (Flutter)",
                    code: "import 'package:flutter/material.dart';\n\nclass StudyCounter extends StatefulWidget {\n  const StudyCounter({super.key});\n  @override\n  State<StudyCounter> createState() => _StudyCounterState();\n}\n\nclass _StudyCounterState extends State<StudyCounter> {\n  int lessonsDone = 0;\n  @override\n  Widget build(BuildContext context) {\n    return Column(\n      mainAxisSize: MainAxisSize.min,\n      children: [\n        Text('Completed: $lessonsDone', style: const TextStyle(fontSize: 20)),\n        ElevatedButton(\n          onPressed: () => setState(() => lessonsDone++),\n          child: const Text('Complete Lesson'),\n        ),\n      ],\n    );\n  }\n}",
                    output: "Tapping 'Complete Lesson' increments the displayed counter smoothly.",
                    lineByLine: ["const Text(...) avoids unnecessary widget allocations during rebuilds."]
                }],
                useCases: ["Cross-platform Android + iOS apps", "Startup MVPs & enterprise apps"],
                commonErrors: ["Placing an unbounded ListView inside a Column without wrapping it in Expanded (RenderFlex overflow/unbounded height error)."],
                bestPractices: ["Use const constructors wherever possible and ListView.builder for dynamic lists."],
                recap: "Flutter builds fast native UIs by composing immutable widgets and updating state with setState().",
                practice: "Which widget wraps a ListView inside a Column so it fills remaining vertical space without overflowing?",
                solution: "Wrap the ListView in Expanded(child: ListView.builder(...))."
            }],
            practicalTask: { title: "Course Card Widget", goal: "Build a reusable StatelessWidget CourseTile accepting title and difficulty.", steps: ["Wrap in Card + ListTile.", "Display trailing Chip badge."], expected: "Clean Material 3 card." },
            quiz: [{ q: "Which method notifies Flutter to re-run build() after changing a State variable?", options: ["rebuild()", "setState()", "refresh()"], answer: 1, explanation: "setState(() { ... }) marks the widget dirty for the next frame." }]
        }],
        projects: [{
            title: "Flutter Flashcard & Quiz App",
            difficulty: "Beginner",
            description: "Build a 2-screen Flutter app listing topics and flipping interactive flashcards.",
            skills: ["Flutter", "StatefulWidget", "Navigator.push", "ListView.builder"],
            requirements: ["Navigate between topic list and flashcard screen.", "Track known cards count."],
            setup: "flutter create flashcards && flutter run",
            plan: ["Create Topic model.", "Build ListView.builder home screen.", "Add AnimatedSwitcher card flip."],
            starterCode: "Navigator.push(context, MaterialPageRoute(builder: (_) => CardScreen(topic: t)));",
            explanation: "MaterialPageRoute gives platform-native back transitions on iOS and Android.",
            expectedResult: "Smooth 60fps cross-platform mobile app.",
            extensions: ["Persist mastered cards with shared_preferences."]
        }]
    },

    "react-native": {
        id: "react-native",
        title: "React Native",
        category: "App Development",
        difficulty: "Intermediate",
        intro: "React Native lets you build real native iOS and Android apps using React hooks, JSX, and native primitives (<View>, <Text>, <FlatList>).",
        prerequisites: ["React.js & JavaScript/TypeScript"],
        outcomes: ["Map web React habits to native View/Text/Pressable components", "Render performant lists with FlatList", "Style layouts with StyleSheet and Flexbox (column by default)"],
        modules: [{
            title: "1. Native Primitives, Flexbox & FlatList",
            summary: "Build mobile apps with React components rendering native UI.",
            lessons: [{
                title: "View, Text, Pressable & FlatList",
                overview: "React Native replaces <div>/<p>/<button> with <View>/<Text>/<Pressable> and renders native platform views rather than a WebView.",
                why: "Web React teams reuse hooks, TypeScript types, and business logic while shipping true native mobile performance.",
                steps: ["Always wrap strings inside <Text> (raw text inside <View> crashes!).", "Remember flexDirection defaults to 'column' in React Native.", "Use FlatList instead of .map() for long scrolling lists."],
                syntax: "import { View, Text, Pressable, StyleSheet } from 'react-native';",
                examples: [{
                    title: "Course List Screen in React Native",
                    lang: "JSX (React Native)",
                    code: "import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';\n\nexport default function CourseList({ items, onOpen }) {\n  return (\n    <FlatList\n      data={items}\n      keyExtractor={item => item.id}\n      renderItem={({ item }) => (\n        <Pressable style={styles.card} onPress={() => onOpen(item)}>\n          <Text style={styles.title}>{item.title}</Text>\n        </Pressable>\n      )}\n    />\n  );\n}\n\nconst styles = StyleSheet.create({\n  card: { padding: 16, marginBottom: 12, borderRadius: 12, backgroundColor: '#1e293b' },\n  title: { color: '#f8fafc', fontSize: 16, fontWeight: '700' }\n});",
                    output: "Renders a smooth recycled mobile list with touch feedback on each card.",
                    lineByLine: ["FlatList virtualizes off-screen items to keep memory low."]
                }],
                useCases: ["Cross-platform mobile startups", "Expo mobile apps"],
                commonErrors: ["Placing plain text directly inside <View> without a <Text> wrapper."],
                bestPractices: ["Start projects with Expo for painless device previewing and OTA/EAS builds."],
                recap: "React Native applies React state & hooks to native mobile views and virtualized FlatLists.",
                practice: "What is the default flexDirection in React Native compared to web CSS?",
                solution: "'column' in React Native (whereas web CSS defaults to 'row')."
            }],
            practicalTask: { title: "Expo Note Pad", goal: "Build a TextInput + FlatList note screen using useState.", steps: ["Add SafeAreaView.", "Render notes via FlatList."], expected: "Smooth mobile note screen." },
            quiz: [{ q: "Which React Native component efficiently renders long scrollable lists by recycling offscreen rows?", options: ["ScrollView.map", "FlatList", "ViewGroup"], answer: 1, explanation: "FlatList lazily renders only visible rows plus a small buffer." }]
        }],
        projects: [{
            title: "Expo Habit Tracker App",
            difficulty: "Intermediate",
            description: "Build a mobile habit tracker with Expo, FlatList, Pressable toggles, and AsyncStorage persistence.",
            skills: ["React Native", "Expo", "FlatList", "AsyncStorage"],
            requirements: ["Save habit completions locally.", "Use SafeAreaView for notches."],
            setup: "npx create-expo-app habit-app",
            plan: ["Create HabitRow component.", "Persist array via AsyncStorage.", "Test in Expo Go."],
            starterCode: "await AsyncStorage.setItem('habits', JSON.stringify(habits));",
            explanation: "AsyncStorage provides persistent key-value storage across app restarts.",
            expectedResult: "Working iOS/Android Expo app.",
            extensions: ["Add React Navigation bottom tabs."]
        }]
    },

    "objective-c": {
        id: "objective-c",
        title: "Objective-C",
        category: "App Development",
        difficulty: "Advanced",
        intro: "Objective-C is the C-superset message-passing language behind classic Apple macOS/iOS Cocoa frameworks—still vital when maintaining legacy iOS SDKs.",
        prerequisites: ["C Programming basics"],
        outcomes: ["Read square-bracket message syntax [obj method:arg]", "Separate @interface (.h) and @implementation (.m)", "Understand ARC (Automatic Reference Counting) & nil safety"],
        modules: [{
            title: "1. Message Passing, Classes & ARC",
            summary: "Read and maintain Objective-C iOS/macOS codebases confidently.",
            lessons: [{
                title: "Square-Bracket Messages & @property",
                overview: "Objective-C sends messages using [receiver selector:arg]; uniquely, sending any message to nil is a safe no-op instead of crashing.",
                why: "Many core Apple frameworks and long-lived iOS apps mix Objective-C modules with Swift via bridging headers.",
                steps: ["Prefix string literals with @: @\"Hello\".", "Declare properties with @property (nonatomic, copy) NSString *name;.", "Send messages cleanly with [arr addObject:@\"Techspace\"]."],
                syntax: "NSString *greeting = [NSString stringWithFormat:@\"Hi %@\", name];",
                examples: [{
                    title: "NSArray & NSLog Example",
                    lang: "Objective-C",
                    code: "#import <Foundation/Foundation.h>\n\nint main(int argc, const char * argv[]) {\n    @autoreleasepool {\n        NSArray *langs = @[@\"ObjC\", @\"Swift\"];\n        for (NSString *lang in langs) {\n            NSLog(@\"Language: %@\", lang);\n        }\n    }\n    return 0;\n}",
                    output: "Language: ObjC\nLanguage: Swift",
                    lineByLine: ["@[@\"ObjC\", @\"Swift\"] is literal NSArray syntax.", "%@ formats Objective-C objects via -description."]
                }],
                useCases: ["Maintaining legacy iOS/macOS apps", "Wrapping C/C++ libraries for Swift"],
                commonErrors: ["Using strong instead of weak on delegate properties, creating retain cycles under ARC."],
                bestPractices: ["Mark NSString properties as 'copy' to avoid unintended NSMutableString mutation."],
                recap: "Objective-C adds Smalltalk-style messaging and Foundation classes on top of C.",
                practice: "What happens in Objective-C if you send [nilObject length]?",
                solution: "It safely evaluates to 0 / nil without throwing a null pointer exception."
            }],
            practicalTask: { title: "Swift-ObjC Bridging", goal: "Expose an Objective-C @interface header to Swift.", steps: ["Import header in *-Bridging-Header.h.", "Call ObjC method from Swift."], expected: "Seamless interoperability." },
            quiz: [{ q: "Why should NSString @property declarations usually specify (copy) instead of (strong)?", options: ["Faster math", "Protects against caller mutating a passed NSMutableString later", "Required by C"], answer: 1, explanation: "copy ensures the object holds an immutable snapshot." }]
        }],
        projects: [{
            title: "Foundation CLI Note Formatter in Objective-C",
            difficulty: "Advanced",
            description: "Write a Foundation tool reading NSArray items, filtering with NSPredicate, and formatting JSON via NSJSONSerialization.",
            skills: ["Objective-C", "Foundation", "NSPredicate", "NSJSONSerialization"],
            requirements: ["Use ARC cleanly.", "Serialize NSDictionary to JSON."],
            setup: "clang -framework Foundation -fobjc-arc main.m -o app",
            plan: ["Create NSMutableArray.", "Filter with NSPredicate.", "Print NSJSONSerialization data."],
            starterCode: "NSPredicate *p = [NSPredicate predicateWithFormat:@\"SELF contains[c] 'swift'\"];",
            explanation: "Foundation's KVC/NSPredicate APIs remain powerful across Apple platforms.",
            expectedResult: "Clean Foundation CLI binary.",
            extensions: ["Call from a Swift target via bridging header."]
        }]
    },

    lua: {
        id: "lua",
        title: "Lua",
        category: "Game Development",
        difficulty: "Beginner",
        intro: "Lua is an ultra-lightweight, fast embeddable scripting language widely used in Roblox, Love2D games, Neovim plugins, Redis scripts, and Nginx.",
        prerequisites: ["None"],
        outcomes: ["Use Lua tables as arrays, dictionaries, and objects", "Write clean local functions and metatables", "Script 2D game loops in Love2D or Roblox"],
        modules: [{
            title: "1. Lua Tables, Functions & Game Loops",
            summary: "Master Lua's single unified data structure—the table.",
            lessons: [{
                title: "local Scope, 1-Based Tables & Loops",
                overview: "Lua variables are global unless prefixed with local; tables serve as both 1-indexed lists and key-value dictionaries.",
                why: "Lua's tiny C footprint (<300KB) makes it the #1 embedded scripting language for games and editors.",
                steps: ["Always declare variables with local.", "Remember arrays start at index 1 and ~= means not-equal.", "Use #list for table length and ipairs/pairs for iteration."],
                syntax: "local player = { name = 'Asha', hp = 100 }\nplayer.hp = player.hp - 10",
                examples: [{
                    title: "2D Entity Update Loop in Lua",
                    lang: "Lua",
                    code: "local enemies = {\n  { name = 'Slime', x = 10, speed = 2 },\n  { name = 'Bat', x = 25, speed = 5 }\n}\n\nlocal dt = 0.5\nfor i, e in ipairs(enemies) do\n  e.x = e.x + e.speed * dt\n  print(string.format('%s moved to x=%.1f', e.name, e.x))\nend",
                    output: "Slime moved to x=11.0\nBat moved to x=27.5",
                    lineByLine: ["Multiplying speed by dt (delta time) makes movement frame-rate independent."]
                }],
                useCases: ["Roblox Studio & Love2D games", "Neovim config & plugins", "Redis atomic Lua scripts"],
                commonErrors: ["Forgetting 'local', polluting global state, or indexing an array at [0]."],
                bestPractices: ["Use 'local' for every variable and helper function."],
                recap: "Lua powers fast game and embedded scripting using local scope and versatile tables.",
                practice: "Write a Lua function clamp(x, lo, hi) returning x bounded between lo and hi.",
                solution: "local function clamp(x, lo, hi) return math.max(lo, math.min(x, hi)) end"
            }],
            practicalTask: { title: "Simple State Machine Table", goal: "Model 'idle' -> 'run' -> 'jump' transitions in a Lua table.", steps: ["Store allowed transitions.", "Write transition(nextState) helper."], expected: "Rejects invalid state jumps cleanly." },
            quiz: [{ q: "Which operator checks 'not equal' in Lua?", options: ["!=", "~=", "<>"], answer: 1, explanation: "Lua uses ~= for inequality." }]
        }],
        projects: [{
            title: "Love2D Dodge & Collect Mini-Game",
            difficulty: "Beginner",
            description: "Build a playable 2D game loop in Love2D using love.load, love.update(dt), and love.draw.",
            skills: ["Lua Tables", "Delta Time (dt)", "AABB Collision"],
            requirements: ["Move player with arrow keys.", "Detect coin collision and update score."],
            setup: "Download Love2D and create main.lua.",
            plan: ["Initialize player & coin tables in love.load().", "Update coordinates * dt.", "Draw rectangles and score text."],
            starterCode: "function love.update(dt)\n  if love.keyboard.isDown('right') then player.x = player.x + 200 * dt end\nend",
            explanation: "Separating update(dt) from draw() is the universal architecture of 2D/3D game engines.",
            expectedResult: "Playable smooth 2D arcade game.",
            extensions: ["Add sound effects and high-score file saving."]
        }]
    },

    "unity-csharp": {
        id: "unity-csharp",
        title: "Unity & C# Game Dev",
        category: "Game Development",
        difficulty: "Intermediate",
        intro: "Unity combines a visual 2D/3D Scene Editor, physics engine, and C# MonoBehaviour scripting to ship games across PC, mobile, WebGL, and consoles.",
        prerequisites: ["C# basics"],
        outcomes: ["Understand GameObjects, Components, Prefabs, and Transform", "Use Update() vs FixedUpdate() with Time.deltaTime", "Handle Rigidbody physics collisions cleanly"],
        modules: [{
            title: "1. MonoBehaviour Lifecycle & Physics",
            summary: "Script responsive player controllers and collisions in Unity C#.",
            lessons: [{
                title: "Awake/Start, Update vs FixedUpdate & Physics",
                overview: "Every script attached to a GameObject subclasses MonoBehaviour; Update() runs every visual frame while FixedUpdate() runs at fixed physics intervals.",
                why: "Applying forces in Update() causes jittery physics on high-refresh monitors; physics belongs in FixedUpdate().",
                steps: ["Cache GetComponent<Rigidbody>() in Awake() rather than calling it every frame.", "Move non-physics transforms in Update() multiplied by Time.deltaTime.", "Move Rigidbodies in FixedUpdate()."],
                syntax: "void Update() { transform.Translate(Vector3.forward * speed * Time.deltaTime); }",
                examples: [{
                    title: "2D/3D Player Movement & Coin Trigger",
                    lang: "C# (Unity)",
                    code: "using UnityEngine;\n\npublic class PlayerMover : MonoBehaviour {\n    [SerializeField] private float speed = 6f;\n    private int coins = 0;\n\n    void Update() {\n        float h = Input.GetAxisRaw(\"Horizontal\");\n        transform.Translate(Vector3.right * h * speed * Time.deltaTime);\n    }\n\n    void OnTriggerEnter(Collider other) {\n        if (other.CompareTag(\"Coin\")) {\n            coins++;\n            Destroy(other.gameObject);\n        }\n    }\n}",
                    output: "Smoothly moves the player left/right and collects tagged Coin triggers.",
                    lineByLine: ["[SerializeField] exposes private tuning fields in the Unity Inspector without making them public."]
                }],
                useCases: ["Indie & studio 2D/3D games", "AR/VR simulations", "WebGL interactive demos"],
                commonErrors: ["Calling GameObject.Find() or GetComponent() inside Update(), hurting frame rate."],
                bestPractices: ["Use [SerializeField] private fields and CompareTag() instead of == on strings."],
                recap: "Update handles input/visuals with Time.deltaTime; FixedUpdate handles physics; Awake caches components.",
                practice: "Why should [SerializeField] private be preferred over public fields in Unity scripts?",
                solution: "It keeps fields editable in the Inspector while preserving C# encapsulation from other scripts."
            }],
            practicalTask: { title: "Prefab Spawner", goal: "Instantiate a coin or obstacle Prefab every 2 seconds using a Coroutine.", steps: ["Use StartCoroutine(SpawnLoop()).", "Yield return new WaitForSeconds(2f)."], expected: "Steady timed spawning." },
            quiz: [{ q: "Which Unity lifecycle callback should apply Rigidbody physics forces?", options: ["Update()", "FixedUpdate()", "OnGUI()"], answer: 1, explanation: "FixedUpdate runs on a fixed physics timestep independent of visual frame rate." }]
        }],
        projects: [{
            title: "3D Endless Runner Prototype in Unity",
            difficulty: "Intermediate",
            description: "Build a lane-switching runner with Prefab obstacles, score UI, and restart state.",
            skills: ["Unity C#", "Prefabs", "Triggers", "UI Canvas"],
            requirements: ["Smooth movement.", "Game Over panel on obstacle hit."],
            setup: "Unity Hub (Unity 2022 LTS / Unity 6).",
            plan: ["Create Player + Ground.", "Spawn Prefab obstacles.", "Update TextMeshPro score."],
            starterCode: "Time.timeScale = 0f; // pause on Game Over",
            explanation: "Remember to reset Time.timeScale = 1f when reloading the scene!",
            expectedResult: "Playable WebGL-exportable runner.",
            extensions: ["Add Object Pooling instead of Instantiate/Destroy."]
        }]
    },

    godot: {
        id: "godot",
        title: "Godot Engine",
        category: "Game Development",
        difficulty: "Beginner",
        intro: "Godot is a lightweight, 100% free open-source 2D/3D game engine powered by reusable Node/Scene trees, Signals, and Python-like GDScript.",
        prerequisites: ["Basic programming logic"],
        outcomes: ["Design modular Scene trees with Nodes", "Write typed GDScript with _ready() and _physics_process(delta)", "Connect decoupled Signals between player, UI, and collectibles"],
        modules: [{
            title: "1. Nodes, Scenes, Signals & GDScript",
            summary: "Build clean, modular 2D/3D games using Godot's scene tree.",
            lessons: [{
                title: "CharacterBody2D, GDScript & Signals",
                overview: "In Godot, every entity (Player, Coin, HUD) is a self-contained Scene of Nodes communicating upward via Signals.",
                why: "Signals keep your Player script cleanly decoupled from your Score UI—no spaghetti global references.",
                steps: ["Attach a script extending CharacterBody2D.", "Read Input.get_axis() in _physics_process(delta) and call move_and_slide().", "Emit custom signals: signal coin_collected."],
                syntax: "signal collected\nfunc _on_body_entered(body): collected.emit(); queue_free()",
                examples: [{
                    title: "2D Platformer Movement in GDScript",
                    lang: "GDScript (Godot 4)",
                    code: "extends CharacterBody2D\n\n@export var speed: float = 240.0\n@export var jump_velocity: float = -420.0\n\nfunc _physics_process(delta: float) -> void:\n\tif not is_on_floor():\n\t\tvelocity += get_gravity() * delta\n\tif Input.is_action_just_pressed(\"ui_accept\") and is_on_floor():\n\t\tvelocity.y = jump_velocity\n\tvar dir := Input.get_axis(\"ui_left\", \"ui_right\")\n\tvelocity.x = dir * speed\n\tmove_and_slide()",
                    output: "Crisp 2D platformer movement with gravity, floor detection, and smooth wall sliding.",
                    lineByLine: ["Godot 4 move_and_slide() automatically multiplies velocity by delta internally!"]
                }],
                useCases: ["2D pixel/vector games", "Cross-platform indie 3D & Web games"],
                commonErrors: ["Multiplying velocity by delta manually before move_and_slide() in Godot 4 (causes tiny movement)."],
                bestPractices: ["Use @export variables and type hints (-> void, : float) for faster GDScript and Inspector tuning."],
                recap: "Godot's Scene tree + Signals + GDScript make 2D/3D game architecture clean and joyful.",
                practice: "How do you safely remove a collected Coin node at the end of the current frame in Godot?",
                solution: "Call queue_free()."
            }],
            practicalTask: { title: "Coin Signal to HUD", goal: "Emit coin_collected from Coin.gd and increment a Label in HUD.gd.", steps: ["Define signal coin_collected.", "Connect via signal.connect()."], expected: "Score label updates cleanly." },
            quiz: [{ q: "In Godot 4, how do child nodes notify parent scenes without hardcoding parent paths?", options: ["Globals", "Signals", "Polling every frame"], answer: 1, explanation: "Signals implement the observer pattern cleanly ('call down, signal up')." }]
        }],
        projects: [{
            title: "2D Coin Collector Platformer in Godot 4",
            difficulty: "Beginner",
            description: "Create a multi-level 2D platformer with TileMap, CharacterBody2D, Area2D coins, and HUD score counter.",
            skills: ["Godot 4", "GDScript", "Signals", "TileMapLayer"],
            requirements: ["Player jump & move.", "Score increments on coin pickup."],
            setup: "Download Godot 4 (single ~60MB executable).",
            plan: ["Build Player.tscn and Coin.tscn.", "Instance coins in Level.tscn.", "Wire signal to HUD."],
            starterCode: "@onready var score_label: Label = $ScoreLabel",
            explanation: "@onready binds child node references right after _ready() enters the tree.",
            expectedResult: "Playable 2D platformer exportable to HTML5/Windows/Linux.",
            extensions: ["Add patrolling enemy and respawn checkpoint."]
        }]
    },

    "embedded-c": {
        id: "embedded-c",
        title: "Embedded C",
        category: "Embedded Systems",
        difficulty: "Intermediate",
        intro: "Embedded C programs microcontrollers (ARM Cortex-M, AVR, ESP32, STM32) directly on bare metal—manipulating hardware registers, GPIO, timers, and interrupts.",
        prerequisites: ["C Programming basics & binary/hex"],
        outcomes: ["Use fixed-width types (uint8_t, uint32_t) from <stdint.h>", "Set, clear, and toggle hardware register bits cleanly", "Use volatile for memory-mapped registers and ISR shared flags"],
        modules: [{
            title: "1. Bitwise Register Control & volatile",
            summary: "Control hardware pins and interrupts reliably without compiler bugs.",
            lessons: [{
                title: "Bitwise Ops, <stdint.h> & volatile",
                overview: "Microcontroller pins are controlled by reading/writing memory-mapped registers using bitwise masks (1U << bit).",
                why: "Without volatile, an optimizing C compiler may cache a hardware flag in a CPU register and spin forever ignoring an interrupt update.",
                steps: ["Include <stdint.h> and <stdbool.h>.", "Set bit: REG |= (1U << n); Clear bit: REG &= ~(1U << n); Toggle: REG ^= (1U << n).", "Mark ISR-modified globals and hardware pointers volatile."],
                syntax: "volatile uint8_t irq_flag = 0;\nPORTB |= (1U << 5);  // set pin 5 HIGH",
                examples: [{
                    title: "Safe Bitmask Helper Demo",
                    lang: "Embedded C",
                    code: "#include <stdio.h>\n#include <stdint.h>\n\n#define LED_PIN 3U\n\nint main(void) {\n    uint8_t gpio_port = 0x00;\n    gpio_port |= (1U << LED_PIN);   // Turn LED ON\n    printf(\"ON:  0x%02X\\n\", gpio_port);\n    gpio_port &= ~(1U << LED_PIN);  // Turn LED OFF\n    printf(\"OFF: 0x%02X\\n\", gpio_port);\n    return 0;\n}",
                    output: "ON:  0x08\nOFF: 0x00",
                    lineByLine: ["1U << 3U shifts unsigned 1 left by 3 bits (0b00001000 = 0x08).", "&= ~(...) clears only bit 3 without disturbing other pins."]
                }],
                useCases: ["STM32/Arduino/ESP32 firmware", "Automotive ECUs & medical devices", "Sensor drivers (I2C/SPI/UART)"],
                commonErrors: ["Using plain int instead of uint32_t or omitting volatile on interrupt flags."],
                bestPractices: ["Keep Interrupt Service Routines (ISRs) tiny—just set a volatile flag and handle heavy work in main()."],
                recap: "Fixed-width types, unsigned bitmasks, and volatile prevent subtle hardware firmware bugs.",
                practice: "Write the C expression to toggle bit 2 of uint8_t reg.",
                solution: "reg ^= (1U << 2);"
            }],
            practicalTask: { title: "Non-Blocking Millis Blink", goal: "Blink an LED state variable without blocking delay() using a tick counter.", steps: ["Check (now - last_tick >= 500).", "Toggle bit and update last_tick."], expected: "CPU stays free to poll buttons." },
            quiz: [{ q: "Why must variables modified inside an Interrupt Service Routine (ISR) be declared volatile?", options: ["Saves RAM", "Prevents compiler optimizations from caching stale values in a register", "Makes math faster"], answer: 1, explanation: "volatile forces every read/write to hit memory directly." }]
        }],
        projects: [{
            title: "State-Machine Button & LED Controller",
            difficulty: "Intermediate",
            description: "Write a clean C state machine handling debounced button presses and cycling LED blink modes.",
            skills: ["Embedded C", "Bitmasks", "State Machines", "Debouncing"],
            requirements: ["No blocking delay loops.", "Enum-driven state transitions."],
            setup: "Test logic with gcc or flash on Arduino/STM32.",
            plan: ["Define enum Mode { OFF, SLOW, FAST }.", "Debounce button edge.", "Update port bitmask."],
            starterCode: "typedef enum { MODE_OFF, MODE_SLOW, MODE_FAST } LedMode;",
            explanation: "Finite state machines make firmware predictable and easy to debug.",
            expectedResult: "Responsive embedded firmware controller.",
            extensions: ["Add UART status telemetry."]
        }]
    },

    micropython: {
        id: "micropython",
        title: "MicroPython",
        category: "Embedded Systems",
        difficulty: "Beginner",
        intro: "MicroPython brings a lean Python 3 interpreter directly to microcontrollers like Raspberry Pi Pico and ESP32—making GPIO, PWM, sensors, and Wi-Fi fast to prototype.",
        prerequisites: ["Basic Python"],
        outcomes: ["Control digital GPIO pins using machine.Pin", "Dim LEDs or drive servos with machine.PWM", "Read I2C sensors and connect Wi-Fi cleanly"],
        modules: [{
            title: "1. machine.Pin, PWM & Sensors",
            summary: "Blink LEDs, read buttons, and sample sensors on ESP32 / Pi Pico.",
            lessons: [{
                title: "GPIO Pins, PWM & Timer Callbacks",
                overview: "The built-in machine module maps Python objects directly to microcontroller pins, PWM channels, ADC inputs, and I2C buses.",
                why: "Rapidly test sensors and IoT ideas interactively over the USB REPL without waiting for C compile/flash cycles.",
                steps: ["Import from machine import Pin, PWM.", "Configure led = Pin(25, Pin.OUT).", "Avoid float-heavy memory churn inside tight loops."],
                syntax: "from machine import Pin\nled = Pin('LED', Pin.OUT)\nled.toggle()",
                examples: [{
                    title: "PWM Breathing LED on Raspberry Pi Pico / ESP32",
                    lang: "MicroPython",
                    code: "from machine import Pin, PWM\nimport time\n\npwm = PWM(Pin(15))\npwm.freq(1000)\n\nfor duty in range(0, 65536, 4096):\n    pwm.duty_u16(duty)\n    time.sleep_ms(30)\npwm.deinit()",
                    output: "Smoothly ramps LED brightness from off to full across 16 steps.",
                    lineByLine: ["duty_u16 accepts 0..65535 (16-bit duty cycle resolution).", "pwm.deinit() releases the hardware timer cleanly."]
                }],
                useCases: ["ESP32 IoT sensors", "Raspberry Pi Pico robotics", "Classroom electronics"],
                commonErrors: ["Allocating large lists/strings inside hard IRQ callbacks (raises MemoryError)."],
                bestPractices: ["Use micropython.schedule() or simple flags inside Pin.irq() handlers."],
                recap: "MicroPython makes microcontroller GPIO, PWM, and I2C scripting fast and interactive.",
                practice: "Configure GPIO 14 as an input with internal pull-up resistor in MicroPython.",
                solution: "btn = Pin(14, Pin.IN, Pin.PULL_UP)"
            }],
            practicalTask: { title: "Analog Sensor Logger", goal: "Read ADC(26).read_u16() every second and convert to voltage (0–3.3V).", steps: ["Compute volts = raw * 3.3 / 65535.", "Print formatted reading."], expected: "Live voltage telemetry." },
            quiz: [{ q: "Which MicroPython module provides Pin, PWM, ADC, and I2C classes?", options: ["gpio", "machine", "hardware"], answer: 1, explanation: "The built-in machine module exposes microcontroller hardware peripherals." }]
        }],
        projects: [{
            title: "Smart Temp Alert Node on ESP32/Pico",
            difficulty: "Beginner",
            description: "Read DHT22/ADC sensor values in MicroPython, trigger an LED alert over threshold, and handle sensor errors.",
            skills: ["MicroPython", "machine.Pin", "time.ticks_ms"],
            requirements: ["Use try/except OSError around sensor reads.", "Blink alert LED above threshold."],
            setup: "Raspberry Pi Pico / ESP32 + Thonny IDE (or Wokwi online simulator).",
            plan: ["Read sensor safely.", "Compare against threshold.", "Output status cleanly."],
            starterCode: "try:\n    sensor.measure()\nexcept OSError:\n    print('Retry sensor')",
            explanation: "Physical wires can glitch occasionally; catching OSError prevents device freezes.",
            expectedResult: "Resilient microcontroller monitor.",
            extensions: ["Publish readings over MQTT."]
        }]
    },

    matlab: {
        id: "matlab",
        title: "MATLAB",
        category: "Embedded Systems",
        difficulty: "Intermediate",
        intro: "MATLAB is an industry-standard matrix-first environment for signal processing, control systems, image analysis, and engineering simulation.",
        prerequisites: ["Basic linear algebra & signals"],
        outcomes: ["Perform 1-based matrix slicing and element-wise ops (.*, .^)", "Plot waveforms and frequency spectra (fft)", "Write vectorized functions instead of slow loops"],
        modules: [{
            title: "1. Matrices, Vectorization & Signal Plots",
            summary: "Analyze waveforms and matrices with MATLAB's concise array syntax.",
            lessons: [{
                title: "Element-Wise Operators (.*) & Sine Signal Plot",
                overview: "In MATLAB every variable is a matrix by default; * is matrix multiplication while .* performs element-by-element multiplication.",
                why: "Control engineers and DSP teams use MATLAB/Simulink to design filters and controllers before generating embedded C.",
                steps: ["End statements with ';' to suppress noisy console printing.", "Use linspace(0, 1, 1000) for time vectors.", "Use .*, ./, .^ for element-wise vector math."],
                syntax: "t = 0:0.01:1;\ny = sin(2*pi*5*t) .* exp(-2*t);\nplot(t, y); grid on;",
                examples: [{
                    title: "Damped Oscillation Signal Analysis",
                    lang: "MATLAB",
                    code: "t = linspace(0, 2, 400);\ny = exp(-1.5 * t) .* sin(2 * pi * 3 * t);\nfprintf('Peak amplitude: %.3f\\n', max(y));\nplot(t, y, 'LineWidth', 1.5);\nxlabel('Time (s)'); ylabel('Amplitude'); title('Damped Sine'); grid on;",
                    output: "Peak amplitude: ~0.880 + displays clean damped sinusoidal plot.",
                    lineByLine: [".* multiplies exponential envelope by sine wave point-by-point."]
                }],
                useCases: ["DSP filtering & FFT spectrum analysis", "PID control tuning", "Robotics kinematics"],
                commonErrors: ["Using * instead of .* on two equal-length row vectors, throwing matrix dimension mismatch."],
                bestPractices: ["Preallocate arrays with zeros(1, N) before any unavoidable loop."],
                recap: "MATLAB excels at matrix algebra, .* element-wise math, and signal plotting.",
                practice: "Write a MATLAB vector of squares [1, 4, 9, 16] from v = 1:4.",
                solution: "v = 1:4; sq = v .^ 2;"
            }],
            practicalTask: { title: "FFT Frequency Peak", goal: "Add a 50Hz and 120Hz sine wave and verify peaks using abs(fft(y)).", steps: ["Sample at Fs = 1000.", "Plot single-sided spectrum."], expected: "Clear spikes at 50 Hz and 120 Hz." },
            quiz: [{ q: "What is the difference between A * B and A .* B in MATLAB?", options: ["Same thing", "* is matrix multiply; .* is element-wise multiply", ".* is transpose"], answer: 1, explanation: "Dot operators perform element-wise arithmetic." }]
        }],
        projects: [{
            title: "Noisy Sensor Low-Pass Filter in MATLAB",
            difficulty: "Intermediate",
            description: "Synthesize a noisy ECG/sensor wave, apply a moving-average / Butterworth filter, and plot raw vs filtered signals.",
            skills: ["MATLAB Vectors", "movmean / filter", "Subplots"],
            requirements: ["Compare SNR before and after filtering."],
            setup: "MATLAB or free GNU Octave.",
            plan: ["Generate clean + randn noise.", "Apply movmean(noisy, 15).", "Overlay plots with legend."],
            starterCode: "clean_est = movmean(noisy, 15);",
            explanation: "GNU Octave runs standard MATLAB .m scripts free and open-source.",
            expectedResult: "Clear noise-reduction plot.",
            extensions: ["Design an IIR filter and inspect frequency response."]
        }]
    },

    verilog: {
        id: "verilog",
        title: "Verilog",
        category: "Embedded Systems",
        difficulty: "Advanced",
        intro: "Verilog is a Hardware Description Language (HDL) used to model, simulate, and synthesize digital logic circuits for FPGAs and ASICs.",
        prerequisites: ["Digital logic gates (AND, OR, Flip-Flops)"],
        outcomes: ["Distinguish combinational (assign / always @(*)) vs sequential (always @(posedge clk)) logic", "Use blocking (=) vs non-blocking (<=) assignments properly", "Write self-checking testbenches"],
        modules: [{
            title: "1. Combinational vs Sequential RTL & Testbenches",
            summary: "Describe synthesizable digital hardware without race conditions.",
            lessons: [{
                title: "Blocking (=) vs Non-Blocking (<=) Assignments",
                overview: "Verilog describes concurrent hardware blocks rather than sequential CPU instructions.",
                why: "Using blocking '=' inside clocked always @(posedge clk) blocks causes simulation race conditions across flip-flops.",
                steps: ["Use assign or always @(*) with blocking '=' for combinational logic.", "Use always @(posedge clk) with non-blocking '<=' for flip-flops/registers.", "Assign default values in combinational always blocks to avoid unwanted latches."],
                syntax: "always @(posedge clk) begin\n  if (rst) count <= 4'd0;\n  else count <= count + 1'b1;\nend",
                examples: [{
                    title: "4-Bit Synchronous Up-Counter",
                    lang: "Verilog",
                    code: "module counter4 (\n    input  wire clk,\n    input  wire rst,\n    output reg [3:0] count\n);\n    always @(posedge clk) begin\n        if (rst) count <= 4'd0;\n        else     count <= count + 4'd1;\n    end\nendmodule",
                    output: "Synthesizes a 4-bit synchronous reset register incrementing 0 -> 15 -> 0 on each rising clock edge.",
                    lineByLine: ["<= schedules all flip-flop updates simultaneously at the clock edge."]
                }],
                useCases: ["FPGA prototyping (Xilinx/Intel)", "ASIC RTL design", "SPI/UART hardware controllers"],
                commonErrors: ["Missing an else branch inside always @(*), inferring unintended level-sensitive latches."],
                bestPractices: ["Rule of thumb: '=' in combinational blocks, '<=' in sequential clocked blocks."],
                recap: "Separating combinational (=) and sequential (<=) hardware blocks keeps Verilog clean and synthesizable.",
                practice: "Write a continuous assign statement for a 2-to-1 mux selecting b when sel==1 else a.",
                solution: "assign y = sel ? b : a;"
            }],
            practicalTask: { title: "Counter Testbench", goal: "Simulate counter4 in Icarus Verilog (iverilog) for 20 clock cycles.", steps: ["Generate clk toggle every #5.", "Assert rst for 2 cycles and $display count."], expected: "Counts 0, 1, 2... cleanly." },
            quiz: [{ q: "Which assignment operator should be used inside always @(posedge clk) flip-flop logic?", options: ["=", "<=", "=="], answer: 1, explanation: "Non-blocking <= models simultaneous flip-flop updates without race conditions." }]
        }],
        projects: [{
            title: "Traffic Light FSM in Verilog",
            difficulty: "Advanced",
            description: "Design and simulate a 3-state (GREEN, YELLOW, RED) Moore finite state machine with timer counter and testbench.",
            skills: ["Verilog FSM", "localparam", "Testbench Simulation"],
            requirements: ["Separate next-state combinational logic from state register.", "Simulate with iverilog."],
            setup: "Free Icarus Verilog (iverilog + vvp).",
            plan: ["Define state localparams.", "Write state register & next_state case.", "Verify transitions in testbench."],
            starterCode: "localparam GREEN=2'd0, YELLOW=2'd1, RED=2'd2;",
            explanation: "2-process FSM style prevents glitches and unintended latches.",
            expectedResult: "Verified waveform & passing simulation.",
            extensions: ["Add pedestrian crosswalk button input."]
        }]
    },

    vhdl: {
        id: "vhdl",
        title: "VHDL",
        category: "Embedded Systems",
        difficulty: "Advanced",
        intro: "VHDL is a strongly typed Hardware Description Language favored in aerospace, defense, and European FPGA/ASIC engineering for strict compile-time safety.",
        prerequisites: ["Digital logic & binary fundamentals"],
        outcomes: ["Separate entity (ports) and architecture (implementation)", "Use std_logic, std_logic_vector, and unsigned arithmetic cleanly", "Build clocked processes with rising_edge(clk)"],
        modules: [{
            title: "1. Entities, Architectures & Clocked Processes",
            summary: "Model strongly typed digital hardware with IEEE std_logic.",
            lessons: [{
                title: "Entity/Architecture & rising_edge(clk)",
                overview: "Every VHDL design splits its external pin interface (entity) from its internal circuit behavior (architecture).",
                why: "VHDL's strict type system catches bit-width mismatches at compile time before FPGA synthesis.",
                steps: ["Include library ieee; use ieee.std_logic_1164.all; use ieee.numeric_std.all;.", "Use <= for signal assignments inside process(clk).", "Use rising_edge(clk) for flip-flops."],
                syntax: "if rising_edge(clk) then\n  q <= d;\nend if;",
                examples: [{
                    title: "D Flip-Flop with Synchronous Reset",
                    lang: "VHDL",
                    code: "library ieee;\nuse ieee.std_logic_1164.all;\n\nentity dff_sync is\n  port (\n    clk : in  std_logic;\n    rst : in  std_logic;\n    d   : in  std_logic;\n    q   : out std_logic\n  );\nend entity;\n\narchitecture rtl of dff_sync is\nbegin\n  process(clk)\n  begin\n    if rising_edge(clk) then\n      if rst = '1' then q <= '0'; else q <= d; end if;\n    end if;\n  end process;\nend architecture;",
                    output: "Synthesizes a clean synchronous-reset D flip-flop.",
                    lineByLine: ["numeric_std is the standard library for unsigned/signed math (avoid obsolete std_logic_arith)."]
                }],
                useCases: ["FPGA avionics & satellite systems", "Safety-critical industrial ASICs"],
                commonErrors: ["Mixing variable ':=' vs signal '<=' semantics without realizing signals update after process suspension."],
                bestPractices: ["Use ieee.numeric_std exclusively for arithmetic."],
                recap: "VHDL enforces strict port/signal typing across entity and architecture blocks.",
                practice: "Which library replaces legacy std_logic_arith for unsigned counters in VHDL?",
                solution: "use ieee.numeric_std.all;"
            }],
            practicalTask: { title: "4-Bit Counter in GHDL", goal: "Build an unsigned(3 downto 0) counter and simulate with GHDL.", steps: ["Declare signal cnt : unsigned(3 downto 0) := (others => '0');.", "Increment with cnt <= cnt + 1;."], expected: "Simulates cleanly in GHDL." },
            quiz: [{ q: "Which VHDL construct declares the external input/output ports of a hardware block?", options: ["architecture", "entity", "package"], answer: 1, explanation: "entity defines ports/generics; architecture defines internal behavior." }]
        }],
        projects: [{
            title: "UART Baud Generator in VHDL",
            difficulty: "Advanced",
            description: "Design a parameterized clock divider entity producing a 1-cycle tick pulse at a target baud rate.",
            skills: ["VHDL Generics", "numeric_std", "GHDL Simulation"],
            requirements: ["Generic CLK_HZ and BAUD_RATE.", "Self-checking testbench."],
            setup: "Free GHDL simulator.",
            plan: ["Compute divider constant.", "Generate single-cycle tick pulse.", "Verify period in testbench."],
            starterCode: "constant MAX_CNT : integer := CLK_HZ / BAUD_RATE - 1;",
            explanation: "Enabling logic with a 1-cycle tick avoids creating messy derived gated clocks on FPGAs.",
            expectedResult: "Clean FPGA-safe clock enable block.",
            extensions: ["Add UART TX shift register."]
        }]
    },

    systemverilog: {
        id: "systemverilog",
        title: "SystemVerilog",
        category: "Embedded Systems",
        difficulty: "Advanced",
        intro: "SystemVerilog extends Verilog for both cleaner RTL design (logic, always_comb, always_ff, enum) and constrained-random verification (assertions, classes, UVM).",
        prerequisites: ["Verilog basics"],
        outcomes: ["Replace wire/reg confusion with unified 'logic' type", "Prevent latches and race conditions using always_comb and always_ff", "Write SystemVerilog Assertions (SVA) for hardware verification"],
        modules: [{
            title: "1. Modern RTL (logic, always_ff, always_comb) & Assertions",
            summary: "Write safer RTL and catch protocol bugs automatically with SVA.",
            lessons: [{
                title: "logic, always_comb, always_ff & enum FSMs",
                overview: "SystemVerilog introduces intent-checking keywords: always_comb enforces combinational-only logic while always_ff enforces flip-flop behavior.",
                why: "Simulators and linters immediately flag accidental latches inside always_comb.",
                steps: ["Replace reg/wire with logic.", "Use always_ff @(posedge clk) for registers and always_comb for combinational logic.", "Name FSM states cleanly with typedef enum logic."],
                syntax: "typedef enum logic [1:0] { IDLE, BUSY, DONE } state_t;",
                examples: [{
                    title: "Intent-Safe FSM & Assertion",
                    lang: "SystemVerilog",
                    code: "module pulse_sync (\n    input  logic clk, rst_n, req,\n    output logic ack\n);\n    always_ff @(posedge clk or negedge rst_n) begin\n        if (!rst_n) ack <= 1'b0;\n        else        ack <= req;\n    end\n    // Assertion: ack must be 0 right after reset\n    assert property (@(posedge clk) !rst_n |-> ##1 !ack);\nendmodule",
                    output: "Registers req -> ack and automatically checks reset behavior during simulation.",
                    lineByLine: ["always_ff forbids blocking '=' or missing clock edges in tools.", "|-> ##1 asserts 'implies next cycle'."]
                }],
                useCases: ["Modern ASIC/SoC RTL design", "UVM verification testbenches", "Formal property checking"],
                commonErrors: ["Driving the same 'logic' signal from two different always blocks (SystemVerilog detects multi-driver errors)."],
                bestPractices: ["Always use always_ff, always_comb, and typedef enum in new RTL."],
                recap: "SystemVerilog's logic, always_ff/always_comb, and assertions prevent bugs that plain Verilog misses.",
                practice: "Which SystemVerilog block automatically builds sensitivity lists and warns if a latch is inferred?",
                solution: "always_comb"
            }],
            practicalTask: { title: "FIFO Full/Empty Assertion", goal: "Write an SVA property asserting a FIFO never overflows when full && wr_en.", steps: ["Use disable iff (!rst_n).", "Assert !(full && wr_en)."], expected: "Immediate error on protocol violation." },
            quiz: [{ q: "Which SystemVerilog data type replaces most uses of both wire and reg?", options: ["bit", "logic", "integer"], answer: 1, explanation: "logic is a 4-state type valid for both continuous assigns and procedural blocks (single driver)." }]
        }],
        projects: [{
            title: "Verified Synchronous FIFO in SystemVerilog",
            difficulty: "Advanced",
            description: "Design a parameterized depth FIFO using logic/always_ff and verify with SVA assertions.",
            skills: ["SystemVerilog RTL", "always_ff", "SVA Assertions"],
            requirements: ["Track full/empty flags accurately.", "Pass assertion suite."],
            setup: "Verilator (free) or EDA Playground.",
            plan: ["Implement circular read/write pointers.", "Add SVA overflow/underflow checks.", "Simulate randomized bursts."],
            starterCode: "parameter int DEPTH = 8;",
            explanation: "Verilator compiles SystemVerilog to fast C++ simulation cleanly.",
            expectedResult: "Assertion-verified hardware FIFO.",
            extensions: ["Add covergroups for corner-case coverage."]
        }]
    },

    "ladder-logic": {
        id: "ladder-logic",
        title: "Ladder Logic",
        category: "Embedded Systems",
        difficulty: "Intermediate",
        intro: "Ladder Logic (IEC 61131-3 LD) is the graphical relay-style PLC language powering factory conveyors, motors, pumps, and safety interlocks.",
        prerequisites: ["Basic switch/relay concepts (NO/NC contacts)"],
        outcomes: ["Read XIC (Examine If Closed), XIO (Examine If Open), and OTE (Output Energize) rungs", "Build Seal-In (latching) Start/Stop motor circuits", "Use TON On-Delay Timers and Counters"],
        modules: [{
            title: "1. Contacts, Coils, Latching & Timers",
            summary: "Understand PLC scan cycles and fail-safe motor control rungs.",
            lessons: [{
                title: "Start/Stop Seal-In Circuit & Fail-Safe Stop",
                overview: "A PLC scans rungs left-to-right, top-to-bottom continuously every few milliseconds.",
                why: "Hardware Emergency Stop buttons are wired Normally Closed (NC) so a cut wire stops the machine safely instead of failing to stop!",
                steps: ["Place Start NO contact in parallel with Motor Aux seal-in contact.", "Wire Stop in series so breaking it de-energizes Motor_Run.", "Avoid energizing the same coil (OTE) on two different rungs (double-coil bug)."],
                syntax: "|--[ Start_PB ]--+--[ Stop_NC ]--( Motor_Run )--|\n|--[ Motor_Run ]--+",
                examples: [{
                    title: "Seal-In Motor Starter with TON Delay",
                    lang: "Ladder Logic (ASCII Diagram)",
                    code: "Rung 1: Latching Motor Run\n|---[ Start_PB ]---+---[ Stop_NC ]---[ Overload_OK ]---( Motor_Run )---|\n|---[ Motor_Run ]--+                                                   |\n\nRung 2: Fan Run 5s After Motor Starts\n|---[ Motor_Run ]-------------------[ TON T1 PT=5s ]---( Cooling_Fan )-|",
                    output: "Pressing Start latches Motor_Run ON until Stop_NC opens; Cooling_Fan turns on 5 seconds later.",
                    lineByLine: ["Parallel branch [Motor_Run] keeps power flowing after momentary Start_PB is released."]
                }],
                useCases: ["Conveyor belts & bottling lines", "Elevator & HVAC interlocks", "Water pump stations"],
                commonErrors: ["Energizing the same output coil twice (last rung wins during PLC scan!)."],
                bestPractices: ["Use Set/Reset or one OTE per output and wire E-Stops fail-safe NC."],
                recap: "Ladder Logic mirrors electrical relay schematics executing in deterministic PLC scan cycles.",
                practice: "Why are physical Stop buttons wired Normally Closed (NC) in industrial panels?",
                solution: "If a wire breaks or loses power, an NC input opens and stops the machine safely (fail-safe)."
            }],
            practicalTask: { title: "3-Tank Sequential Pump", goal: "Design rungs turning on Pump_B 3 seconds after Pump_A starts.", steps: ["Use TON timer.", "Add emergency stop interlock."], expected: "Staggered startup reduces electrical inrush." },
            quiz: [{ q: "What happens if the same output coil (OTE) is used on two separate rungs in a PLC program?", options: ["Both OR together", "The last rung scanned overwrites the output", "Compile error"], answer: 1, explanation: "Double-coil syndrome causes the earlier rung's state to be overwritten before outputs update." }]
        }],
        projects: [{
            title: "Automated Conveyor Bottle Counter",
            difficulty: "Intermediate",
            description: "Design Ladder Logic rungs with Start/Stop latch, photo-eye CTU counter (preset 12), and diverter timer.",
            skills: ["Ladder Logic", "Seal-In Latch", "CTU Counter", "TON Timer"],
            requirements: ["Reset counter automatically after box-full diverter runs 2s."],
            setup: "Free OpenPLC Editor (IEC 61131-3).",
            plan: ["Build Rung 1 Start/Stop.", "Count sensor rising edge (R_TRIG) into CTU.", "Trigger TON reset."],
            starterCode: "CTU(CU := Sensor_Edge, R := Reset_Done, PV := 12)",
            explanation: "Rising-edge detection ensures one bottle isn't counted multiple times across fast scans.",
            expectedResult: "Deterministic industrial packaging logic.",
            extensions: ["Add jam detection timer if sensor stays blocked > 5s."]
        }]
    },

    "structured-text": {
        id: "structured-text",
        title: "Structured Text",
        category: "Embedded Systems",
        difficulty: "Intermediate",
        intro: "Structured Text (IEC 61131-3 ST) is the Pascal-like text language for PLCs—ideal for PID math, recipe arrays, string parsing, and complex state machines.",
        prerequisites: ["Basic programming logic or Ladder Logic"],
        outcomes: ["Write clean ST assignments (:=), IF/ELSIF, CASE, and FOR loops", "Implement industrial state machines cleanly with CASE", "Avoid infinite loops inside deterministic PLC scan cycles"],
        modules: [{
            title: "1. ST Syntax, CASE State Machines & Timers",
            summary: "Express complex math and state logic cleanly inside PLCs.",
            lessons: [{
                title: ":= Assignment, CASE & Scan-Safe Loops",
                overview: "ST uses := for assignment, = for equality, and CASE ... OF for readable multi-step machine sequences.",
                why: "Writing 20 math formulas or array searches in Ladder rungs is painful; Structured Text expresses them cleanly in 10 lines.",
                steps: ["Use := for assignment and ; at statement ends.", "Drive machine sequences with CASE Step OF.", "Never write unbounded WHILE loops—PLCs trigger Watchdog faults if scan time exceeds ~100ms."],
                syntax: "IF Temp > 80.0 THEN\n    Fan := TRUE;\nELSE\n    Fan := FALSE;\nEND_IF;",
                examples: [{
                    title: "Batch Mixer State Machine in ST",
                    lang: "Structured Text (IEC 61131-3)",
                    code: "CASE State OF\n    0: (* IDLE *)\n        Valve := FALSE; Mixer := FALSE;\n        IF StartBtn THEN State := 10; END_IF;\n    10: (* FILLING *)\n        Valve := TRUE;\n        IF Level >= 100.0 THEN Valve := FALSE; State := 20; END_IF;\n    20: (* MIXING *)\n        Mixer := TRUE;\n        MixTimer(IN := TRUE, PT := T#10S);\n        IF MixTimer.Q THEN Mixer := FALSE; MixTimer(IN := FALSE); State := 0; END_IF;\nEND_CASE;",
                    output: "Transitions deterministically IDLE -> FILLING -> MIXING (10s) -> IDLE.",
                    lineByLine: ["Calling MixTimer(IN := FALSE) resets the TON timer cleanly before returning to IDLE."]
                }],
                useCases: ["Packaging & CNC machines", "Process PID & scaling math", "Factory SCADA recipes"],
                commonErrors: ["Confusing = (comparison) with := (assignment), or using WHILE loops that trip the PLC watchdog."],
                bestPractices: ["Clamp analog inputs and use explicit CASE numbers (0, 10, 20) leaving room for future steps."],
                recap: "Structured Text brings readable IF/CASE/math programming to industrial PLCs safely.",
                practice: "Write an ST snippet scaling raw 0..32767 ADC counts to 0.0..100.0%.",
                solution: "Pct := (INT_TO_REAL(Raw) / 32767.0) * 100.0;"
            }],
            practicalTask: { title: "Temperature Hysteresis Controller", goal: "Turn Heater ON below 48C and OFF above 52C in ST to prevent relay chatter.", steps: ["Use separate IF Temp < 48.0 and ELSIF Temp > 52.0."], expected: "Prevents rapid on/off cycling near 50C." },
            quiz: [{ q: "Why can an unbounded WHILE loop crash an industrial PLC?", options: ["Runs out of disk", "Exceeds the scan-cycle Watchdog timer and faults the CPU", "Overheats Ethernet"], answer: 1, explanation: "PLCs require every scan to finish within a strict deterministic watchdog window." }]
        }],
        projects: [{
            title: "Analog Scaling & Alarm Function Block",
            difficulty: "Intermediate",
            description: "Author an IEC 61131-3 FUNCTION_BLOCK in ST converting 4-20mA raw counts to engineering units with Hi/Lo alarms and wire-break fault.",
            skills: ["Structured Text", "FUNCTION_BLOCK", "Hysteresis"],
            requirements: ["Detect raw < 3000 as wire-break fault.", "Output clamped value."],
            setup: "OpenPLC Editor or CODESYS.",
            plan: ["Declare VAR_INPUT and VAR_OUTPUT.", "Scale linearly.", "Add fault flags."],
            starterCode: "FUNCTION_BLOCK Scale4_20mA\nVAR_INPUT Raw : INT; END_VAR",
            explanation: "4mA live zero lets industrial sensors distinguish 0% signal from a snapped 0mA wire.",
            expectedResult: "Reusable industrial PLC function block.",
            extensions: ["Add moving-average smoothing."]
        }]
    },

    labview: {
        id: "labview",
        title: "LabVIEW G",
        category: "Embedded Systems",
        difficulty: "Intermediate",
        intro: "LabVIEW uses the graphical dataflow language G—wiring Virtual Instruments (VIs) on Block Diagrams for automated test benches, DAQ hardware, and R&D.",
        prerequisites: ["Basic electronics/measurement concepts"],
        outcomes: ["Design Front Panels (controls/indicators) and Block Diagrams", "Understand Dataflow execution order", "Structure reliable acquisition loops using Queued State Machines"],
        modules: [{
            title: "1. Dataflow Paradigm, Loops & Error Clusters",
            summary: "Build clean, readable graphical VIs without spaghetti wiring.",
            lessons: [{
                title: "Dataflow Execution, Shift Registers & Error Wires",
                overview: "In G, a node executes ONLY when ALL of its input wires receive data—making parallel branches naturally concurrent.",
                why: "Automated hardware test rigs use LabVIEW to talk simultaneously to oscilloscopes, power supplies, and DAQ cards.",
                steps: ["Wire Error In -> Error Out chains sequentially to enforce order and propagate hardware faults.", "Use Shift Registers on While Loops to pass state between iterations.", "Bundle sub-tasks into clean SubVIs."],
                syntax: "Dataflow Rule: Node runs <-> All input terminals have valid data tokens.",
                examples: [{
                    title: "Data Acquisition Loop Architecture",
                    lang: "LabVIEW G (Architecture Spec)",
                    code: "[DAQ Init VI] --(task & error)--> [While Loop (100ms Wait)]\n   |-- Shift Register: Sample Array\n   |-- DAQmx Read -> Case Structure (No Error? -> Append & Update Waveform Chart)\n   |-- Stop Button OR Error? -> Exit Loop\n--> [DAQ Clear Task VI] --> [Simple Error Handler]",
                    output: "Streams hardware samples cleanly to a live waveform chart and safely releases DAQ hardware on stop or error.",
                    lineByLine: ["Always run DAQmx Clear Task outside the loop even if an error occurred inside."]
                }],
                useCases: ["Automated PCB & battery test benches", "DAQ sensor logging", "NI CompactRIO hardware control"],
                commonErrors: ["Overusing Local Variables to pass data between loops (causes race conditions) instead of Queues or Shift Registers."],
                bestPractices: ["Keep Block Diagrams fitting on one screen by modularizing SubVIs and wiring left-to-right."],
                recap: "Dataflow + Shift Registers + Error Clusters keep LabVIEW VIs deterministic and maintainable.",
                practice: "How do you pass a running average from iteration N to iteration N+1 of a LabVIEW While Loop?",
                solution: "Right-click the loop border and add a Shift Register."
            }],
            practicalTask: { title: "Producer-Consumer Design", goal: "Diagram a fast DAQ Producer loop feeding a File-Logging Consumer loop via a Queue.", steps: ["Prevent slow disk writes from dropping fast DAQ samples."], expected: "Lossless buffered acquisition architecture." },
            quiz: [{ q: "In LabVIEW G dataflow, when does a function node execute?", options: ["Top-to-bottom by line", "As soon as all of its input wires have received data", "Randomly"], answer: 1, explanation: "Data availability—not vertical position—determines execution order in G." }]
        }],
        projects: [{
            title: "Simulated Signal Analyzer VI",
            difficulty: "Intermediate",
            description: "Build a Front Panel with frequency/amplitude sliders, sine+noise generator, RMS indicator, and CSV export.",
            skills: ["LabVIEW G", "Shift Registers", "Waveform Chart", "Error Cluster"],
            requirements: ["Clean left-to-right wiring.", "Proper Error In/Out handling."],
            setup: "LabVIEW Community Edition (free for non-commercial learning).",
            plan: ["Build Front Panel controls.", "Wire While Loop with 50ms Wait.", "Add Export button case."],
            starterCode: "While Loop + Wait (ms) = 50 + Shift Register for history buffer",
            explanation: "A Wait (ms) inside UI loops prevents burning 100% of a CPU core polling buttons.",
            expectedResult: "Interactive desktop instrument VI.",
            extensions: ["Add FFT Power Spectrum SubVI."]
        }]
    },

    mqtt: {
        id: "mqtt",
        title: "MQTT",
        category: "Embedded Systems",
        difficulty: "Beginner",
        intro: "MQTT is the lightweight publish/subscribe messaging protocol connecting millions of IoT sensors, smart-home devices, and cloud telemetry pipelines.",
        prerequisites: ["Basic JSON & networking"],
        outcomes: ["Understand Broker, Publisher, Subscriber, and hierarchical Topics", "Choose QoS 0, 1, or 2 and Retained messages appropriately", "Connect Python/JS/ESP32 clients safely over TLS"],
        modules: [{
            title: "1. Pub/Sub Topics, QoS & Python Paho Client",
            summary: "Stream lightweight IoT telemetry reliably across intermittent networks.",
            lessons: [{
                title: "Topics, Wildcards (+, #) & QoS Levels",
                overview: "Clients never talk peer-to-peer directly—publishers send messages to a Topic (sensors/room1/temp) on a Broker, which routes them to matching subscribers.",
                why: "A tiny 2-byte header and keepalive pings make MQTT ideal for battery-powered ESP32s over cellular/Wi-Fi.",
                steps: ["Use hierarchical slash topics: building/floor1/temp.", "Use '+' for single-level wildcard and '#' for multi-level tail wildcard.", "Pick QoS 0 (fire-and-forget) for frequent readings, QoS 1 (at least once) for alerts."],
                syntax: "sensors/+/temp   # matches sensors/lab/temp, sensors/roof/temp\nsensors/#        # matches all subtopics under sensors/",
                examples: [{
                    title: "Publishing & Subscribing with paho-mqtt",
                    lang: "Python (paho-mqtt)",
                    code: "import json\nimport paho.mqtt.client as mqtt\n\nclient = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2)\nclient.connect(\"broker.hivemq.com\", 1883, 60)\npayload = json.dumps({\"device\": \"esp32-01\", \"temp_c\": 26.4})\nclient.publish(\"techspace/demo/temp\", payload, qos=1)\nclient.disconnect()",
                    output: "Publishes JSON telemetry to topic techspace/demo/temp with QoS 1 acknowledgment.",
                    lineByLine: ["qos=1 guarantees PUBACK delivery confirmation from the broker."]
                }],
                useCases: ["Smart-home automation (Home Assistant)", "Industrial IIoT telemetry", "Fleet GPS tracking"],
                commonErrors: ["Subscribing to '#' on a public broker, flooding your client with millions of unrelated messages."],
                bestPractices: ["Use TLS (port 8883) + username/password and Last Will & Testament (LWT) for offline alerts."],
                recap: "MQTT decouples IoT senders and receivers via hierarchical topics, wildcards, and QoS.",
                practice: "Which wildcard matches both sensors/a/temp and sensors/a/b/temp?",
                solution: "sensors/# (multi-level wildcard '#' must be the last character)."
            }],
            practicalTask: { title: "Subscriber Logger", goal: "Write an on_message callback parsing JSON payloads and printing temperature alerts > 30C.", steps: ["Subscribe to techspace/demo/#.", "Decode msg.payload.decode() with json.loads."], expected: "Live filtered console alerts." },
            quiz: [{ q: "Which MQTT QoS level guarantees delivery 'at least once' via PUBACK?", options: ["QoS 0", "QoS 1", "QoS 2"], answer: 1, explanation: "QoS 0 is at-most-once; QoS 1 is at-least-once; QoS 2 is exactly-once." }]
        }],
        projects: [{
            title: "IoT Telemetry Logger & Dashboard Bridge",
            difficulty: "Beginner",
            description: "Build a Python MQTT publisher simulator + subscriber storing JSON readings in SQLite.",
            skills: ["MQTT", "paho-mqtt", "JSON", "sqlite3"],
            requirements: ["Unique topic namespace.", "Persist timestamped readings."],
            setup: "pip install paho-mqtt",
            plan: ["Publish simulated readings every 2s.", "Subscribe and insert into SQLite.", "Configure LWT offline status."],
            starterCode: "client.will_set('techspace/dev1/status', 'offline', retain=True)",
            explanation: "Last Will & Testament lets dashboards detect sudden power loss automatically.",
            expectedResult: "End-to-end IoT data pipeline.",
            extensions: ["Require TLS port 8883 on HiveMQ Cloud."]
        }]
    },

    tcl: {
        id: "tcl",
        title: "Tcl",
        category: "Embedded Systems",
        difficulty: "Intermediate",
        intro: "Tcl (Tool Command Language) is the standard automation scripting language embedded inside EDA/chip-design tools (Vivado, Synopsys, Cadence), Expect, and Redis tests.",
        prerequisites: ["Basic command-line familiarity"],
        outcomes: ["Understand Tcl's 'everything is a command/string' substitution model", "Use braces {} vs quotes \"\" safely", "Write proc procedures, lists, and file automation for EDA workflows"],
        modules: [{
            title: "1. Tcl Substitution, Lists & Procedures",
            summary: "Automate FPGA builds, timing reports, and CLI interactions cleanly.",
            lessons: [{
                title: "Commands, $Substitution, {} Braces & proc",
                overview: "Every line in Tcl is a command followed by space-separated arguments; \"\" allows $var and [cmd] substitution while {} defers evaluation literally.",
                why: "FPGA synthesis, place-and-route, and ASIC timing closure scripts rely heavily on Tcl.",
                steps: ["Assign variables with set name value.", "Use [expr {$a + $b}] with braces around expr for safety and speed.", "Define functions with proc name {args} { body }."],
                syntax: "set ports {clk rst data}\nforeach p $ports { puts \"Port: $p\" }",
                examples: [{
                    title: "EDA Port Report Helper in Tcl",
                    lang: "Tcl",
                    code: "proc summarize_pins {pins} {\n    set count [llength $pins]\n    puts \"Total pins: $count\"\n    foreach p $pins {\n        puts \"  -> configure_pin $p\"\n    }\n}\n\nsummarize_pins {clk rst_n tx_out rx_in}",
                    output: "Total pins: 4\n  -> configure_pin clk\n  -> configure_pin rst_n\n  -> configure_pin tx_out\n  -> configure_pin rx_in",
                    lineByLine: ["[llength $pins] executes llength and substitutes its return value.", "Braces {clk rst_n ...} pass a clean 4-element list."]
                }],
                useCases: ["Xilinx Vivado & Intel Quartus FPGA build scripts", "ASIC synthesis & STA (Static Timing Analysis)", "Expect SSH/CLI automation"],
                commonErrors: ["Writing expr $a + $b without outer braces (causes double substitution bugs and slows down bytecode compilation)."],
                bestPractices: ["Always brace expressions: expr {$x * 2} and conditions: if {$x > 0} { ... }."],
                recap: "Tcl's simple command + brace/quote rules power hardware EDA automation cleanly.",
                practice: "Write a Tcl proc add_two {a b} returning their sum.",
                solution: "proc add_two {a b} { return [expr {$a + $b}] }"
            }],
            practicalTask: { title: "Timing Log Filter", goal: "Read a text report line-by-line in Tcl and print lines matching 'VIOLATED'.", steps: ["Open with set f [open report.txt r].", "Check regexp {VIOLATED} $line and close $f."], expected: "Lists all timing violations cleanly." },
            quiz: [{ q: "Why should expressions in Tcl's expr and if commands always be wrapped in curly braces {}?", options: ["Pretty formatting", "Prevents double substitution vulnerabilities and enables bytecode compilation", "Required for strings"], answer: 1, explanation: "Bracing prevents Tcl from substituting $vars twice before expr parses them." }]
        }],
        projects: [{
            title: "FPGA Constraint & Build Automation Script",
            difficulty: "Intermediate",
            description: "Write a reusable Tcl script reading pin mappings from a list and generating sorted XDC/SDC constraint statements.",
            skills: ["Tcl Lists", "proc", "File I/O", "foreach"],
            requirements: ["Brace all expr/if blocks.", "Write formatted output file cleanly."],
            setup: "tclsh (standard Tcl shell).",
            plan: ["Define pin-to-package dictionary via dict create.", "Iterate with dict for.", "Write set_property lines."],
            starterCode: "set pins [dict create clk W5 rst V17]",
            explanation: "Tcl 8.5+ dicts make hardware pin mapping scripts crisp and fast.",
            expectedResult: "Clean automated EDA constraint generator.",
            extensions: ["Add CLI argument parsing via $argv."]
        }]
    }
});
