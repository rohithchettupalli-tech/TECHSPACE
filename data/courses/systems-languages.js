window.TECHSPACE_COURSES = window.TECHSPACE_COURSES || {};

Object.assign(window.TECHSPACE_COURSES, {
    java: {
        id: "java",
        title: "Java",
        category: "Programming Languages",
        difficulty: "Intermediate",
        intro: "Java is a strongly typed, object-oriented language running on the JVM—powering enterprise backends (Spring Boot), Android apps, and distributed systems.",
        prerequisites: ["Basic computer literacy; helpful to know variables & loops"],
        outcomes: [
            "Write classes, interfaces, inheritance, and collections in Java 17+",
            "Handle checked/unchecked exceptions cleanly",
            "Process lists with Java Streams and Lambdas"
        ],
        modules: [
            {
                title: "1. Java Syntax, Classes & OOP",
                summary: "Compile and run JVM programs with strict types, classes, and constructors.",
                lessons: [
                    {
                        title: "Classes, main() & Types",
                        overview: "Every Java program lives inside a class; execution starts at public static void main(String[] args).",
                        why: "Static typing and the JVM give Java cross-platform portability, high JIT performance, and strong enterprise tooling.",
                        steps: ["Match filename to public class name (Main.java).", "Compile with javac Main.java and run with java Main.", "Declare variable types explicitly (int, double, String, boolean)."],
                        syntax: "public class Main {\n  public static void main(String[] args) {\n    System.out.println(\"Hello Java\");\n  }\n}",
                        examples: [{
                            title: "Student Record Class",
                            lang: "Java 17",
                            code: "public class Student {\n    private String name;\n    private int marks;\n\n    public Student(String name, int marks) {\n        this.name = name;\n        this.marks = marks;\n    }\n    public String grade() {\n        return marks >= 80 ? \"A\" : \"B\";\n    }\n    public static void main(String[] args) {\n        Student s = new Student(\"Asha\", 91);\n        System.out.println(s.name + \": \" + s.grade());\n    }\n}",
                            output: "Asha: A",
                            lineByLine: ["private encapsulates fields.", "new Student(...) invokes the constructor."]
                        }],
                        useCases: ["Spring Boot microservices", "Android apps", "Banking & e-commerce backends"],
                        commonErrors: ["Comparing Strings with == instead of .equals(), which compares object references instead of text."],
                        bestPractices: ["Use String.equals() for text comparison and List<T> via ArrayList<> for dynamic arrays."],
                        recap: "Java compiles strongly typed OOP code to JVM bytecode.",
                        practice: "Write a Java method maxOfTwo(int a, int b) returning the larger integer.",
                        solution: "static int maxOfTwo(int a, int b) { return a > b ? a : b; }"
                    },
                    {
                        title: "Collections (ArrayList, HashMap) & Streams",
                        overview: "Java Collections store dynamic groups of objects; Streams filter and transform them declaratively.",
                        why: "Fixed arrays cannot grow dynamically, whereas ArrayList and HashMap power almost every Java service.",
                        steps: ["Import java.util.*;", "Use List<String> and Map<String, Integer>.", "Chain .stream().filter(...).toList()."],
                        syntax: "List<Integer> evens = nums.stream().filter(n -> n % 2 == 0).toList();",
                        examples: [{
                            title: "Filtering Scores with Java Streams",
                            lang: "Java 17",
                            code: "import java.util.*;\n\npublic class StreamDemo {\n    public static void main(String[] args) {\n        List<Integer> scores = List.of(55, 82, 91, 68);\n        List<Integer> high = scores.stream().filter(s -> s >= 80).toList();\n        System.out.println(high);\n    }\n}",
                            output: "[82, 91]",
                            lineByLine: ["List.of creates an immutable list.", ".toList() (Java 16+) collects filtered elements concisely."]
                        }],
                        useCases: ["Data transformation in REST APIs", "Frequency maps with HashMap"],
                        commonErrors: ["Modifying a List while iterating over it with a for-each loop (ConcurrentModificationException)."],
                        bestPractices: ["Program to interfaces (List, Map) rather than concrete implementations on variable types."],
                        recap: "Collections + Streams make Java data handling clean and expressive.",
                        practice: "Store 2 course scores in a HashMap<String, Integer> and print one with getOrDefault.",
                        solution: "Map<String,Integer> m=new HashMap<>(); m.put(\"Java\",95); System.out.println(m.getOrDefault(\"Go\",0));"
                    }
                ],
                practicalTask: { title: "BankAccount Class", goal: "Build a BankAccount class preventing negative withdrawals via IllegalArgumentException.", steps: ["Add deposit(double) and withdraw(double).", "Validate amt > 0 and amt <= balance."], expected: "Throws clear exception on overdraft." },
                quiz: [{ q: "How should you compare two String values for identical text in Java?", options: ["str1 == str2", "str1.equals(str2)", "str1 === str2"], answer: 1, explanation: ".equals() compares character contents; == checks reference equality." }]
            }
        ],
        projects: [{
            title: "CLI Library Manager in Java",
            difficulty: "Intermediate",
            description: "Build an OOP Java console application tracking books, borrowers, and search with ArrayList and HashMap.",
            skills: ["OOP", "ArrayList", "HashMap", "Streams", "Exceptions"],
            requirements: ["Borrow and return books safely.", "Search titles case-insensitively with Streams."],
            setup: "JDK 17+ (javac & java).",
            plan: ["Create Book record/class.", "Implement Library service class.", "Drive via Scanner menu."],
            starterCode: "public record Book(String isbn, String title, boolean available) {}",
            explanation: "Java 16+ records eliminate getter/toString boilerplate for immutable data carriers.",
            expectedResult: "Clean modular Java OOP application.",
            extensions: ["Persist library state to CSV using java.nio.file.Files."]
        }]
    },

    c: {
        id: "c",
        title: "C Programming",
        category: "Programming Languages",
        difficulty: "Beginner",
        intro: "C is the foundational systems programming language behind Linux, Python (CPython), databases, and embedded firmware—teaching pointers, memory, and performance.",
        prerequisites: ["None"],
        outcomes: ["Write C programs with functions, arrays, structs, and header files", "Understand memory addresses, pointers, and dynamic allocation (malloc/free)", "Avoid buffer overflows and dangling pointers"],
        modules: [{
            title: "1. C Basics, Pointers & Memory Management",
            summary: "Understand variables, printf/scanf, memory addresses (&), and pointers (*).",
            lessons: [{
                title: "Pointers, Arrays & Dynamic Memory",
                overview: "A pointer stores the memory address of another variable; & gets an address and * dereferences it.",
                why: "Pointers let C pass large structs efficiently, build linked data structures, and talk directly to hardware registers.",
                steps: ["Declare a pointer matching the target type: int *p = &x;", "Always initialize pointers (or set to NULL).", "Pair every malloc() with exactly one free()."],
                syntax: "int x = 10;\nint *p = &x;\n*p = 20; // updates x to 20",
                examples: [{
                    title: "Swapping Values with Pointers",
                    lang: "C",
                    code: "#include <stdio.h>\n\nvoid swap(int *a, int *b) {\n    int temp = *a;\n    *a = *b;\n    *b = temp;\n}\n\nint main(void) {\n    int x = 5, y = 9;\n    swap(&x, &y);\n    printf(\"x=%d, y=%d\\n\", x, y);\n    return 0;\n}",
                    output: "x=9, y=5",
                    lineByLine: ["&x passes the memory address of x so swap modifies the caller's variable."]
                }],
                useCases: ["Operating system kernels", "Compilers and interpreters", "Embedded microcontrollers"],
                commonErrors: ["Writing past array bounds (off-by-one) or forgetting free() (memory leak)."],
                bestPractices: ["Compile with warnings enabled: gcc -Wall -Wextra -Werror main.c."],
                recap: "C gives direct control over memory addresses and CPU execution.",
                practice: "Write a C loop summing an array of 4 integers.",
                solution: "int a[4]={2,4,6,8}, sum=0; for(int i=0;i<4;i++) sum+=a[i]; printf(\"%d\", sum);"
            }],
            practicalTask: { title: "Dynamic Array Allocator", goal: "Allocate an int array with malloc, fill squares, print, and free it.", steps: ["Check ptr != NULL.", "Set ptr = NULL after free(ptr)."], expected: "Zero memory leaks under Valgrind/ASan." },
            quiz: [{ q: "Which operator retrieves the memory address of a variable in C?", options: ["*", "&", "->"], answer: 1, explanation: "& is the address-of operator." }]
        }],
        projects: [{
            title: "Student Marks Record Manager in C",
            difficulty: "Intermediate",
            description: "Build a C program using struct arrays and file I/O (fopen/fprintf) to store and average student grades.",
            skills: ["Structs", "Pointers", "File I/O", "Strings"],
            requirements: ["Read/write records safely using fgets and snprintf.", "Calculate class average and topper."],
            setup: "gcc -Wall -Wextra main.c -o records",
            plan: ["Define struct Student.", "Write add/list functions.", "Persist to students.txt."],
            starterCode: "typedef struct { char name[50]; int marks; } Student;",
            explanation: "Using fgets instead of unsafe gets() prevents stack buffer overflows.",
            expectedResult: "Fast native binary managing student scores.",
            extensions: ["Sort records using qsort()."]
        }]
    },

    cpp: {
        id: "cpp",
        title: "C++",
        category: "Programming Languages",
        difficulty: "Intermediate",
        intro: "C++ powers game engines (Unreal), browsers, high-frequency trading, and competitive programming—combining zero-overhead abstraction with the STL.",
        prerequisites: ["Basic programming logic (helpful: C fundamentals)"],
        outcomes: ["Use STL containers (std::vector, std::unordered_map) and algorithms", "Write clean OOP & RAII resource management with smart pointers", "Solve algorithmic problems efficiently"],
        modules: [{
            title: "1. Modern C++ STL, References & RAII",
            summary: "Write fast, safe C++17/20 using std::vector, references, and std::unique_ptr.",
            lessons: [{
                title: "std::vector, References & Range-Based Loops",
                overview: "std::vector is a dynamic contiguous array; passing by const reference (const auto&) avoids expensive copies.",
                why: "Modern C++ achieves C-level speed while preventing manual malloc/free mistakes via RAII.",
                steps: ["Include <vector>, <iostream>, <algorithm>.", "Prefer std::vector over raw C arrays.", "Pass large objects as const T&."],
                syntax: "std::vector<int> v = {3, 1, 4};\nstd::sort(v.begin(), v.end());",
                examples: [{
                    title: "Sorting & Filtering with STL",
                    lang: "C++20",
                    code: "#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> nums = {42, 7, 19, 3};\n    std::sort(nums.begin(), nums.end());\n    for (int n : nums) {\n        std::cout << n << \" \";\n    }\n    return 0;\n}",
                    output: "3 7 19 42",
                    lineByLine: ["std::sort runs in O(n log n).", "Range-based for loop iterates safely over every element."]
                }],
                useCases: ["Unreal Engine games", "Competitive programming", "High-performance ML runtimes"],
                commonErrors: ["Returning a reference to a local stack variable that dies when the function exits."],
                bestPractices: ["Use std::unique_ptr instead of raw new/delete."],
                recap: "STL containers and RAII keep modern C++ both fast and memory-safe.",
                practice: "Write a C++ function returning the sum of a const std::vector<int>&.",
                solution: "int sumVec(const std::vector<int>& v){ int s=0; for(int x:v) s+=x; return s; }"
            }],
            practicalTask: { title: "Frequency Counter with unordered_map", goal: "Count occurrences of strings in O(n) average time.", steps: ["Loop over vector<string>.", "Increment counts[word]++."], expected: "Prints word frequencies accurately." },
            quiz: [{ q: "Why pass a large std::vector as const std::vector<int>&?", options: ["Allows mutation", "Avoids copying the vector while preventing accidental edits", "Required by C++ syntax"], answer: 1, explanation: "const reference passes by reference without copying or allowing modification." }]
        }],
        projects: [{
            title: "In-Memory Leaderboard Engine in C++",
            difficulty: "Intermediate",
            description: "Implement a player score leaderboard using std::vector, structs, and custom std::sort comparators.",
            skills: ["C++ STL", "Comparators", "Const References"],
            requirements: ["Top-K query sorted descending by score.", "Tie-break alphabetically by name."],
            setup: "g++ -std=c++20 -O2 main.cpp -o board",
            plan: ["Define Player struct.", "Sort with lambda comparator.", "Print top K ranks."],
            starterCode: "std::sort(p.begin(), p.end(), [](const auto& a, const auto& b){ return a.score > b.score; });",
            explanation: "Custom lambdas let std::sort rank structs cleanly with zero runtime overhead.",
            expectedResult: "Sub-millisecond ranking engine.",
            extensions: ["Add O(log n) lookup with std::set."]
        }]
    },

    csharp: {
        id: "csharp",
        title: "C#",
        category: "Programming Languages",
        difficulty: "Intermediate",
        intro: "C# is Microsoft's modern, strongly typed language powering .NET web APIs (ASP.NET Core), desktop apps, cloud services, and Unity 2D/3D games.",
        prerequisites: ["Basic programming logic"],
        outcomes: ["Write clean C# classes, properties, and async/await methods", "Query collections declaratively with LINQ", "Understand .NET project tooling"],
        modules: [{
            title: "1. C# Types, Properties & LINQ",
            summary: "Combine clean OOP properties with expressive LINQ queries.",
            lessons: [{
                title: "Records, Properties & LINQ Queries",
                overview: "C# properties expose controlled get/set accessors, while LINQ (.Where, .Select, .OrderBy) queries any collection uniformly.",
                why: "LINQ makes filtering and projecting data readable across in-memory lists and Entity Framework SQL databases alike.",
                steps: ["Use var when type is obvious or explicit types.", "Chain LINQ methods on IEnumerable<T>.", "Prefer record types for immutable data models."],
                syntax: "var top = scores.Where(s => s >= 80).OrderByDescending(s => s).ToList();",
                examples: [{
                    title: "C# Record & LINQ Filter",
                    lang: "C# 12",
                    code: "using System;\nusing System.Linq;\n\nrecord Course(string Name, int Hours);\n\nvar catalog = new[] {\n    new Course(\"C# Basics\", 6),\n    new Course(\"ASP.NET API\", 12),\n    new Course(\"Unity Physics\", 10)\n};\n\nvar longCourses = catalog.Where(c => c.Hours >= 10).Select(c => c.Name);\nConsole.WriteLine(string.Join(\", \", longCourses));",
                    output: "ASP.NET API, Unity Physics",
                    lineByLine: ["Top-level statements let small C# scripts skip Program class boilerplate.", "Where filters and Select maps cleanly."]
                }],
                useCases: ["ASP.NET Core enterprise APIs", "Unity game scripting", ".NET MAUI cross-platform apps"],
                commonErrors: ["Forgetting LINQ queries are deferred—iterating twice re-executes unless .ToList() is called."],
                bestPractices: ["Use async Task<T> for all I/O and database calls."],
                recap: "C# pairs strong type safety with LINQ and async/await ergonomics.",
                practice: "Write a LINQ expression returning the sum of even numbers in int[] nums.",
                solution: "int sum = nums.Where(n => n % 2 == 0).Sum();"
            }],
            practicalTask: { title: "Inventory Filter", goal: "Filter an array of Product records under a budget price and sort alphabetically.", steps: ["Define record Product(string Name, decimal Price).", "Use .Where and .OrderBy."], expected: "Sorted list of affordable items." },
            quiz: [{ q: "Which C# feature lets you filter and project collections with .Where() and .Select()?", options: ["LINQ", "JNI", "Macros"], answer: 0, explanation: "LINQ (Language Integrated Query) provides uniform collection querying." }]
        }],
        projects: [{
            title: "CLI Expense Analyzer in C#",
            difficulty: "Intermediate",
            description: "Group expenses by category using LINQ GroupBy and serialize summaries with System.Text.Json.",
            skills: ["C# Records", "LINQ GroupBy", "System.Text.Json"],
            requirements: ["Aggregate totals per category.", "Export JSON report."],
            setup: "dotnet new console -n ExpenseCli",
            plan: ["Create Expense record.", "Group with .GroupBy(e => e.Category).", "Write JsonSerializer.Serialize output."],
            starterCode: "var totals = items.GroupBy(x => x.Cat).Select(g => new { Cat = g.Key, Sum = g.Sum(x => x.Amt) });",
            explanation: "System.Text.Json is built into .NET with high performance.",
            expectedResult: "Clean console analytics tool.",
            extensions: ["Expose as an ASP.NET Minimal API endpoint."]
        }]
    },

    go: {
        id: "go",
        title: "Go",
        category: "Programming Languages",
        difficulty: "Intermediate",
        intro: "Go (Golang) is Google's compiled, garbage-collected language designed for simple, reliable backend services, cloud tooling (Docker, Kubernetes), and concurrency.",
        prerequisites: ["Basic programming experience"],
        outcomes: ["Write idiomatic Go functions with explicit error returns", "Use slices, maps, structs, and interfaces", "Launch concurrent goroutines communicating over channels"],
        modules: [{
            title: "1. Go Syntax, Error Handling & Goroutines",
            summary: "Build fast single-binary services with Go's clean syntax and lightweight concurrency.",
            lessons: [{
                title: "Structs, Multiple Returns & Goroutines",
                overview: "Go functions return values and errors explicitly (val, err), and the go keyword launches lightweight concurrent goroutines.",
                why: "Explicit error handling prevents hidden exceptions, and goroutines scale cleanly across thousands of network requests.",
                steps: ["Check errors immediately: if err != nil { return err }.", "Use := for short variable declarations inside functions.", "Coordinate goroutines with channels or sync.WaitGroup."],
                syntax: "res, err := doWork()\nif err != nil {\n    log.Fatal(err)\n}",
                examples: [{
                    title: "Concurrent Worker with Goroutine & Channel",
                    lang: "Go",
                    code: "package main\n\nimport \"fmt\"\n\nfunc double(n int, ch chan<- int) {\n    ch <- n * 2\n}\n\nfunc main() {\n    ch := make(chan int, 2)\n    go double(5, ch)\n    go double(8, ch)\n    fmt.Println(<-ch, <-ch)\n}",
                    output: "16 10 (order may vary concurrently)",
                    lineByLine: ["go double(...) starts a goroutine concurrently.", "<-ch receives values safely from the buffered channel."]
                }],
                useCases: ["Cloud-native microservices", "CLI tools (Docker, Terraform, Hugo)", "High-throughput APIs"],
                commonErrors: ["Ignoring returned err with _ in production code, hiding failures."],
                bestPractices: ["Format all code automatically with gofmt."],
                recap: "Go favors simplicity, explicit errors, interfaces, and channel-based concurrency.",
                practice: "Write a Go function divide(a, b float64) (float64, error) returning an error if b == 0.",
                solution: "func divide(a, b float64) (float64, error) { if b == 0 { return 0, fmt.Errorf(\"divide by zero\") }; return a / b, nil }"
            }],
            practicalTask: { title: "Go HTTP Health Endpoint", goal: "Use net/http to serve JSON on localhost:8080/health.", steps: ["Use http.HandleFunc.", "Call http.ListenAndServe(\":8080\", nil)."], expected: "Fast single-binary HTTP server." },
            quiz: [{ q: "How does Go idiomatic code signal a runtime failure in a function?", options: ["throw Exception", "Return an error value as the last return value", "Global errno"], answer: 1, explanation: "Go functions return (result, error) explicitly." }]
        }],
        projects: [{
            title: "Concurrent URL Status Checker in Go",
            difficulty: "Intermediate",
            description: "Check multiple URLs concurrently using goroutines, net/http with timeouts, and channels.",
            skills: ["Goroutines", "Channels", "net/http", "Error Handling"],
            requirements: ["Set 5-second http.Client timeout.", "Collect status codes via channel."],
            setup: "go mod init urlcheck && go run .",
            plan: ["Create http.Client{Timeout: 5*time.Second}.", "Fan out 1 goroutine per URL.", "Collect and print summary."],
            starterCode: "client := &http.Client{Timeout: 5 * time.Second}",
            explanation: "Never use default http.Get in production because it has no timeout.",
            expectedResult: "Blazing-fast parallel CLI checker.",
            extensions: ["Limit concurrency with a worker pool."]
        }]
    },

    rust: {
        id: "rust",
        title: "Rust",
        category: "Programming Languages",
        difficulty: "Advanced",
        intro: "Rust delivers C/C++-level speed with compile-time memory safety and thread safety—without needing a garbage collector—via ownership and borrowing.",
        prerequisites: ["Comfort with another compiled or systems language"],
        outcomes: ["Understand Ownership, Borrowing (&T, &mut T), and Lifetimes", "Handle errors safely with Result<T, E> and Option<T>", "Build packages and run tests with Cargo"],
        modules: [{
            title: "1. Ownership, Borrowing & Result/Option",
            summary: "Eliminate null pointer crashes and data races at compile time.",
            lessons: [{
                title: "Ownership, References & Pattern Matching",
                overview: "Every value in Rust has one owner; borrowing (&) lets functions read data without taking ownership, while &mut enforces exclusive mutation.",
                why: "The borrow checker catches use-after-free and data races before your program ever compiles.",
                steps: ["Pass &String (or &str) when a function only needs to read text.", "Use Option<T> instead of null.", "Match Result<T, E> or propagate with ?."],
                syntax: "fn greet(name: &str) {\n    println!(\"Hello, {}\", name);\n}",
                examples: [{
                    title: "Safe Division with Option & Borrowing",
                    lang: "Rust",
                    code: "fn safe_div(a: f64, b: f64) -> Option<f64> {\n    if b == 0.0 { None } else { Some(a / b) }\n}\n\nfn main() {\n    let msg = String::from(\"Techspace\");\n    println!(\"Len of {} is {}\", &msg, msg.len());\n    match safe_div(10.0, 2.0) {\n        Some(v) => println!(\"Result: {}\", v),\n        None => println!(\"Cannot divide by zero\"),\n    }\n}",
                    output: "Len of Techspace is 9\nResult: 5",
                    lineByLine: ["&msg borrows msg without moving ownership.", "match forces handling both Some and None cases."]
                }],
                useCases: ["Systems & OS components", "WebAssembly", "High-reliability CLI tools (ripgrep, uv, ruff)"],
                commonErrors: ["Moving a String into a function and trying to print it afterward without borrowing (&)."],
                bestPractices: ["Start by accepting &str in functions instead of String for maximum flexibility."],
                recap: "Rust's ownership and Option/Result enums prevent entire classes of memory and null bugs.",
                practice: "Write a Rust function first_char(s: &str) -> Option<char>.",
                solution: "fn first_char(s: &str) -> Option<char> { s.chars().next() }"
            }],
            practicalTask: { title: "Cargo Test Suite", goal: "Create a cargo project with a math helper and a #[test] unit test.", steps: ["Run cargo new calc.", "Add #[test] fn test_add() and run cargo test."], expected: "1 passed; 0 failed." },
            quiz: [{ q: "How many mutable references (&mut T) to the same value can exist simultaneously in Rust?", options: ["Unlimited", "At most one", "Two"], answer: 1, explanation: "Exclusive &mut borrowing prevents data races at compile time." }]
        }],
        projects: [{
            title: "Fast Grep-Lite CLI in Rust",
            difficulty: "Advanced",
            description: "Build a command-line text searcher reading files via std::fs and printing matching lines with line numbers.",
            skills: ["Cargo", "Result Error Handling", "Iterators", "Slices"],
            requirements: ["Read query and filename from std::env::args.", "Propagate I/O errors cleanly with ?."],
            setup: "cargo new minireader",
            plan: ["Parse args cleanly.", "Read file with fs::read_to_string(&path)?.", "Filter lines with .enumerate()."],
            starterCode: "for (idx, line) in contents.lines().enumerate() { if line.contains(query) { println!(\"{}:{}\", idx+1, line); } }",
            explanation: "contents.lines() iterates lazily over zero-copy &str slices.",
            expectedResult: "Blazing-fast native text search binary.",
            extensions: ["Add --ignore-case flag."]
        }]
    },

    kotlin: {
        id: "kotlin",
        title: "Kotlin",
        category: "Programming Languages",
        difficulty: "Intermediate",
        intro: "Kotlin is a concise, null-safe JVM and multiplatform language—the official primary language for modern Android app development.",
        prerequisites: ["Basic programming logic"],
        outcomes: ["Prevent NullPointerExceptions with nullable types (?.) and Elvis (?:)", "Model data cleanly with data class", "Write concise Android/backend logic"],
        modules: [{
            title: "1. Null Safety, Data Classes & Collections",
            summary: "Write expressive, crash-resistant Kotlin with val, data classes, and null safety.",
            lessons: [{
                title: "val vs var & Nullable Types (?)",
                overview: "Kotlin distinguishes non-null String from nullable String?, forcing safe handling via ?. and ?:.",
                why: "NullPointerExceptions are one of the top crashes in Java/Android; Kotlin catches them at compile time.",
                steps: ["Prefer val (immutable) over var.", "Use ?. safe calls and ?: Elvis fallback.", "Declare models with data class."],
                syntax: "val len = name?.length ?: 0",
                examples: [{
                    title: "Data Class & Safe Call",
                    lang: "Kotlin",
                    code: "data class Course(val title: String, val hours: Int)\n\nfun formatLabel(tag: String?): String = tag?.uppercase() ?: \"GENERAL\"\n\nfun main() {\n    val c = Course(\"Kotlin Android\", 14)\n    println(\"${c.title} [${formatLabel(null)}]\")\n}",
                    output: "Kotlin Android [GENERAL]",
                    lineByLine: ["data class auto-generates equals, hashCode, toString, and copy."]
                }],
                useCases: ["Jetpack Compose Android apps", "Ktor & Spring Boot backends"],
                commonErrors: ["Overusing !! (not-null assertion) which crashes if the value is actually null."],
                bestPractices: ["Use val by default and avoid !! unless an invariant is proven."],
                recap: "Kotlin brings null safety and concise data classes to Android and JVM development.",
                practice: "Write a Kotlin filter on listOf(1, 2, 3, 4) keeping even numbers.",
                solution: "println(listOf(1, 2, 3, 4).filter { it % 2 == 0 })"
            }],
            practicalTask: { title: "Kotlin Task Model", goal: "Create a data class Task and toggle completion using .copy(done = !task.done).", steps: ["Use immutable val properties.", "Use .copy() to produce updated instance."], expected: "Clean immutable state update." },
            quiz: [{ q: "What does the Elvis operator ?: do in Kotlin?", options: ["Throws an error", "Provides a default value when the left expression is null", "Loops over items"], answer: 1, explanation: "a ?: b returns a if non-null, otherwise b." }]
        }],
        projects: [{
            title: "Kotlin Study Tracker CLI",
            difficulty: "Intermediate",
            description: "Build a Kotlin console app tracking lessons with data classes and extension functions.",
            skills: ["Data Classes", "Null Safety", "Collection Lambdas"],
            requirements: ["Compute completion percentage safely.", "Use extension function String.slugify()."],
            setup: "kotlinc Main.kt -include-runtime -d app.jar && java -jar app.jar",
            plan: ["Define Lesson data class.", "Filter completed lessons with .count { it.done }.", "Print summary."],
            starterCode: "fun String.slugify() = lowercase().replace(\" \", \"-\")",
            explanation: "Extension functions add readable helpers without subclassing.",
            expectedResult: "Concise, null-safe Kotlin app.",
            extensions: ["Port UI to Jetpack Compose on Android."]
        }]
    },

    swift: {
        id: "swift",
        title: "Swift",
        category: "Programming Languages",
        difficulty: "Intermediate",
        intro: "Swift is Apple's fast, type-safe language for iOS, macOS, watchOS, and SwiftUI applications—featuring Optionals and value-type structs.",
        prerequisites: ["Basic programming logic"],
        outcomes: ["Use let/var and Optionals safely with if let / guard let", "Model state with structs and protocols", "Build declarative SwiftUI views"],
        modules: [{
            title: "1. Swift Optionals, Structs & Protocols",
            summary: "Write safe Apple-platform code with Optionals and value semantics.",
            lessons: [{
                title: "let, var & Guard Unwrapping",
                overview: "Swift uses let for constants, var for variables, and Optional<T> (T?) to represent values that might be absent.",
                why: "guard let forces early return when optional inputs are missing, keeping happy-path code unindented.",
                steps: ["Prefer let by default.", "Unwrap optionals safely using if let, guard let, or ??.", "Use struct for data models."],
                syntax: "guard let name = inputName else { return }",
                examples: [{
                    title: "Struct & Safe Optional Unwrapping",
                    lang: "Swift",
                    code: "struct Course {\n    let title: String\n    let level: String?\n}\n\nfunc describe(_ c: Course) -> String {\n    let lvl = c.level ?? \"All Levels\"\n    return \"\\(c.title) — \\(lvl)\"\n}\n\nprint(describe(Course(title: \"SwiftUI\", level: nil)))",
                    output: "SwiftUI — All Levels",
                    lineByLine: ["\\(expr) interpolates values inside Swift strings.", "?? unwraps nil safely to a default string."]
                }],
                useCases: ["iOS & iPadOS apps (SwiftUI / UIKit)", "macOS & visionOS apps"],
                commonErrors: ["Force-unwrapping with ! on nil values, causing a fatal runtime crash."],
                bestPractices: ["Prefer structs and protocols over deep class inheritance in Swift."],
                recap: "Swift Optionals and structs eliminate null surprises and accidental shared mutation.",
                practice: "Write a Swift function using guard let to print an optional Int score.",
                solution: "func show(_ s: Int?) { guard let v = s else { return }; print(v) }"
            }],
            practicalTask: { title: "SwiftUI Badge Model", goal: "Model a Badge struct conforming to Identifiable.", steps: ["Add let id = UUID().", "Add title and unlocked Bool."], expected: "Ready for SwiftUI List rendering." },
            quiz: [{ q: "Which keyword declares an immutable constant in Swift?", options: ["const", "let", "final"], answer: 1, explanation: "let defines a constant; var defines a mutable variable." }]
        }],
        projects: [{
            title: "Swift Habit Streak Calculator",
            difficulty: "Intermediate",
            description: "Build a Swift struct and unit-tested streak calculator ready to drop into a SwiftUI app.",
            skills: ["Structs", "Optionals", "Array map/filter"],
            requirements: ["Track completed dates.", "Compute longest streak safely."],
            setup: "swift package init --type executable",
            plan: ["Define Habit struct.", "Implement streak method.", "Test with swift test."],
            starterCode: "struct Habit { let title: String; var days: Set<String> }",
            explanation: "Set<String> deduplicates completed days automatically.",
            expectedResult: "Clean Swift module ready for iOS.",
            extensions: ["Wrap in a SwiftUI ContentView."]
        }]
    },

    dart: {
        id: "dart",
        title: "Dart",
        category: "Programming Languages",
        difficulty: "Beginner",
        intro: "Dart is a client-optimized, sound null-safe language by Google powering cross-platform Flutter apps for Android, iOS, web, and desktop.",
        prerequisites: ["Basic programming logic"],
        outcomes: ["Use sound null safety (?, ??, late)", "Write async/await Futures and Streams", "Define clean classes with named parameters"],
        modules: [{
            title: "1. Sound Null Safety, Named Params & Async",
            summary: "Master the Dart idioms used in every Flutter widget.",
            lessons: [{
                title: "Named Parameters, Null Safety & Futures",
                overview: "Dart functions frequently use curly-brace named parameters ({required this.title}) which make Flutter widget trees super readable.",
                why: "Sound null safety guarantees non-nullable variables can never hold null at runtime.",
                steps: ["Use final for immutable locals.", "Use required for mandatory named params.", "Await Futures with async/await."],
                syntax: "class Lesson { final String title; const Lesson({required this.title}); }",
                examples: [{
                    title: "Dart Class & Async Future",
                    lang: "Dart",
                    code: "class Course {\n  final String name;\n  final int lessons;\n  const Course({required this.name, this.lessons = 10});\n}\n\nFuture<void> main() async {\n  const c = Course(name: 'Dart & Flutter', lessons: 14);\n  await Future.delayed(Duration(milliseconds: 50));\n  print('${c.name}: ${c.lessons} lessons');\n}",
                    output: "Dart & Flutter: 14 lessons",
                    lineByLine: ["this.lessons = 10 provides a clean default named value."]
                }],
                useCases: ["Flutter mobile/web apps", "Dart backend & CLI tooling"],
                commonErrors: ["Forgetting 'required' on a non-nullable named parameter."],
                bestPractices: ["Use const constructors whenever fields are compile-time constants."],
                recap: "Dart combines sound null safety, named parameters, and clean async Futures.",
                practice: "Write a Dart function greet({required String name, String role = 'Student'}).",
                solution: "String greet({required String name, String role = 'Student'}) => '$name ($role)';"
            }],
            practicalTask: { title: "Dart JSON Mapper", goal: "Write a factory Course.fromJson(Map<String, dynamic> json) constructor.", steps: ["Extract fields safely with ?? fallbacks.", "Return Course instance."], expected: "Safe API model deserialization." },
            quiz: [{ q: "Which Dart keyword marks an async function returning a single future value?", options: ["Promise", "Future", "Deferred"], answer: 1, explanation: "Dart represents async results with Future<T>." }]
        }],
        projects: [{
            title: "Dart CLI Quiz Engine",
            difficulty: "Beginner",
            description: "Create a null-safe Dart console quiz engine using classes, named constructors, and lists.",
            skills: ["Dart Classes", "Null Safety", "Lists"],
            requirements: ["Model Question class with required fields.", "Compute final percentage."],
            setup: "dart run bin/quiz.dart",
            plan: ["Define Question class.", "Score answers in a loop.", "Print breakdown."],
            starterCode: "class Question { final String text; final int answer; const Question({required this.text, required this.answer}); }",
            explanation: "Mastering Dart classes directly translates to writing clean Flutter widgets.",
            expectedResult: "Reusable quiz core module.",
            extensions: ["Add async file loading via dart:io."]
        }]
    },

    assembly: {
        id: "assembly",
        title: "Assembly Language",
        category: "Programming Languages",
        difficulty: "Advanced",
        intro: "Assembly Language maps 1-to-1 with CPU machine instructions—essential for understanding registers, stack frames, OS bootloaders, and reverse engineering.",
        prerequisites: ["C Programming basics & binary/hex numbers"],
        outcomes: ["Understand CPU registers (RAX, RBX, RSP, RIP) and flags", "Trace arithmetic, jumps, and stack calls", "Read disassembled functions in security/systems work"],
        modules: [{
            title: "1. Registers, Memory & Control Flow",
            summary: "See how high-level variables and loops actually execute on an x86-64 CPU.",
            lessons: [{
                title: "x86-64 Registers, MOV, ADD & Syscalls",
                overview: "CPUs compute inside tiny ultra-fast registers rather than directly in RAM; instructions like mov, add, cmp, and jmp drive every program.",
                why: "Understanding assembly demystifies recursion stack overflows, compiler optimizations, and malware analysis.",
                steps: ["Load values into registers with mov.", "Compute arithmetic with add/sub.", "Compare with cmp and branch with je/jne/jl."],
                syntax: "mov rax, 5\nadd rax, 3    ; rax = 8",
                examples: [{
                    title: "x86-64 Linux Exit Syscall (NASM)",
                    lang: "x86-64 Assembly",
                    code: "section .text\nglobal _start\n\n_start:\n    mov rax, 60     ; syscall number for sys_exit\n    mov rdi, 42     ; exit status code 42\n    syscall         ; invoke Linux kernel",
                    output: "Process exits cleanly with status code 42 (echo $? -> 42).",
                    lineByLine: ["rax holds the syscall ID (60 = exit).", "rdi holds the first argument per the System V AMD64 ABI."]
                }],
                useCases: ["Reverse engineering & vulnerability research", "Bootloaders & firmware startup", "Performance-critical SIMD kernels"],
                commonErrors: ["Forgetting to restore callee-saved registers or misaligning the 16-byte stack before call."],
                bestPractices: ["Inspect compiler output with gcc -S -O2 file.c to learn real x86-64 idioms."],
                recap: "Assembly reveals how registers, stack frames, and kernel syscalls execute underneath C and Python.",
                practice: "What register holds the return value of a function on x86-64 System V ABI?",
                solution: "RAX (64-bit) / EAX (32-bit)."
            }],
            practicalTask: { title: "Disassemble a C Loop", goal: "Compile a C sum function with gcc -S -O1 and identify cmp/jge instructions.", steps: ["Write int sum(int n) in C.", "Run gcc -S -O1 sum.c and inspect sum.s."], expected: "Identify registers used for n and accumulator." },
            quiz: [{ q: "Which register points to the top of the call stack on x86-64?", options: ["RAX", "RSP", "RSI"], answer: 1, explanation: "RSP is the 64-bit Stack Pointer." }]
        }],
        projects: [{
            title: "x86-64 Hello & Exit Binary (NASM)",
            difficulty: "Advanced",
            description: "Assemble and link a pure x86-64 Linux program printing a message via sys_write and exiting cleanly via sys_exit.",
            skills: ["NASM", "Linux Syscalls", "Registers"],
            requirements: ["Use sys_write (rax=1) and sys_exit (rax=60).", "Assemble with nasm -f elf64 and ld."],
            setup: "Linux/WSL with nasm and binutils ld.",
            plan: ["Define msg db in .data.", "Invoke sys_write to stdout (rdi=1).", "Invoke sys_exit (rdi=0)."],
            starterCode: "mov rax, 1\nmov rdi, 1\nmov rsi, msg\nmov rdx, len\nsyscall",
            explanation: "Direct syscalls require zero C runtime overhead, producing tiny executables.",
            expectedResult: "Prints message to terminal with exit code 0.",
            extensions: ["Write a loop printing digits 0–9."]
        }]
    },

    perl: {
        id: "perl",
        title: "Perl",
        category: "Programming Languages",
        difficulty: "Intermediate",
        intro: "Perl is a classic text-processing and system-administration scripting language famed for first-class regular expressions and one-line log parsing.",
        prerequisites: ["Basic command-line or scripting familiarity"],
        outcomes: ["Use scalars ($), arrays (@), and hashes (%)", "Match and transform text with built-in regex operators (=~)", "Write safe scripts with use strict; use warnings;"],
        modules: [{
            title: "1. Sigils, Regex & Log Processing",
            summary: "Process text streams and logs rapidly with strict Perl.",
            lessons: [{
                title: "Scalars, Hashes & Built-in Regex",
                overview: "Perl prefixes variables by type: $scalar, @array, %hash, and integrates regex matching directly via =~.",
                why: "Legacy Unix tools, bioinformatics pipelines, and quick log transforms still rely heavily on Perl.",
                steps: ["Always begin scripts with use strict; use warnings;.", "Declare locals with my.", "Match patterns with $line =~ /pattern/."],
                syntax: "use strict; use warnings;\nmy $text = 'error 404';\nprint $1 if $text =~ /error (\\d+)/;",
                examples: [{
                    title: "Counting Log Levels in Perl",
                    lang: "Perl",
                    code: "use strict;\nuse warnings;\n\nmy @logs = ('INFO start', 'ERROR timeout', 'ERROR disk', 'INFO ok');\nmy %counts;\nfor my $line (@logs) {\n    if ($line =~ /^(\\w+)/) {\n        $counts{$1}++;\n    }\n}\nprint \"Errors: $counts{ERROR}\\n\";",
                    output: "Errors: 2",
                    lineByLine: ["$1 captures the first word matched by ^(\\w+).", "%counts autovivifies numeric keys cleanly."]
                }],
                useCases: ["Log aggregation one-liners", "Legacy sysadmin scripts", "BioPerl text parsing"],
                commonErrors: ["Omitting use strict; use warnings;, allowing silent typos in variable names."],
                bestPractices: ["Use 3-argument open(my $fh, '<', $path) instead of 2-argument open."],
                recap: "Perl's sigils and native regex make text transformation concise.",
                practice: "Write a Perl substitution turning multiple spaces into a single space.",
                solution: "$s =~ s/\\s+/ /g;"
            }],
            practicalTask: { title: "Perl IP Extractor", goal: "Extract IPv4 patterns from sample log lines.", steps: ["Loop over lines.", "Match /(\\d+\\.\\d+\\.\\d+\\.\\d+)/."], expected: "Lists extracted IP addresses." },
            quiz: [{ q: "Which two pragmas should start every modern Perl script?", options: ["use fast; use safe;", "use strict; use warnings;", "use types; use lint;"], answer: 1, explanation: "strict and warnings catch undeclared variables and common mistakes." }]
        }],
        projects: [{
            title: "Apache/Nginx Log Summary Script",
            difficulty: "Intermediate",
            description: "Parse HTTP access log lines and report counts per status code (200, 404, 500).",
            skills: ["Perl Regex", "Hashes", "3-Arg File Open"],
            requirements: ["Handle missing files via die $!.", "Sort status counts numerically."],
            setup: "perl log_summary.pl access.log",
            plan: ["Open file safely.", "Capture status code with regex.", "Print sorted frequency table."],
            starterCode: "open(my $fh, '<', $file) or die \"Cannot open $file: $!\";",
            explanation: "3-argument open protects against filenames containing shell characters.",
            expectedResult: "Clean HTTP status breakdown.",
            extensions: ["Add top 5 requested URLs."]
        }]
    },

    solidity: {
        id: "solidity",
        title: "Solidity",
        category: "Programming Languages",
        difficulty: "Intermediate",
        intro: "Solidity is the smart-contract language for Ethereum and EVM blockchains—requiring strict care around state storage, gas costs, and security.",
        prerequisites: ["JavaScript or C-style syntax familiarity"],
        outcomes: ["Write contracts with state variables, mappings, events, and modifiers", "Enforce access control and emit on-chain events", "Prevent reentrancy and integer bugs"],
        modules: [{
            title: "1. Smart Contracts, Storage & Security",
            summary: "Write deterministic EVM smart contracts safely.",
            lessons: [{
                title: "Contracts, Mappings, Events & Modifiers",
                overview: "A Solidity contract stores persistent state on-chain, emits events for frontend indexers, and uses require() to revert invalid transactions.",
                why: "Deployed smart contracts are immutable and manage real assets—input checks and access modifiers are critical.",
                steps: ["Specify SPDX license and pragma solidity ^0.8.20;.", "Use require(condition, 'message') for validation.", "Follow Checks-Effects-Interactions before external calls."],
                syntax: "// SPDX-License-Identifier: MIT\npragma solidity ^0.8.20;\ncontract Counter { uint256 public count; function inc() external { count++; } }",
                examples: [{
                    title: "Course Certificate Registry Contract",
                    lang: "Solidity",
                    code: "// SPDX-License-Identifier: MIT\npragma solidity ^0.8.20;\n\ncontract CertificateRegistry {\n    address public owner;\n    mapping(address => bool) public certified;\n    event Issued(address indexed student);\n\n    constructor() { owner = msg.sender; }\n\n    function issue(address student) external {\n        require(msg.sender == owner, \"Only owner\");\n        certified[student] = true;\n        emit Issued(student);\n    }\n}",
                    output: "Only the deployer can mark a student address as certified and emit an Issued event.",
                    lineByLine: ["msg.sender is the caller address.", "0.8+ has built-in overflow checks."]
                }],
                useCases: ["ERC-20 / ERC-721 tokens", "Escrow & DAO governance contracts"],
                commonErrors: ["Updating balance AFTER sending Ether (reentrancy vulnerability)."],
                bestPractices: ["Use OpenZeppelin audited contracts and ReentrancyGuard."],
                recap: "Solidity requires strict access control, event logging, and Checks-Effects-Interactions ordering.",
                practice: "Add a modifier onlyOwner() to reuse the msg.sender == owner check.",
                solution: "modifier onlyOwner() { require(msg.sender == owner, \"Not owner\"); _; }"
            }],
            practicalTask: { title: "Simple Escrow State Machine", goal: "Design a contract tracking Created -> Funded -> Released enum states.", steps: ["Define enum State.", "Guard transitions with require()."], expected: "Prevents double-release." },
            quiz: [{ q: "Which pattern prevents reentrancy attacks when transferring ETH?", options: ["Interactions-Checks-Effects", "Checks-Effects-Interactions", "No require statements"], answer: 1, explanation: "Always validate and update state BEFORE making external calls." }]
        }],
        projects: [{
            title: "Voting Smart Contract with Hardhat/Foundry",
            difficulty: "Intermediate",
            description: "Write and unit-test a one-vote-per-address proposal contract.",
            skills: ["Solidity 0.8+", "Mappings", "Events", "Testing"],
            requirements: ["Prevent double voting using mapping(address => bool).", "Emit VoteCast event."],
            setup: "Test in Remix IDE (browser) or Hardhat.",
            plan: ["Write Proposal struct.", "Guard vote() with require(!hasVoted[msg.sender]).", "Write revert tests."],
            starterCode: "mapping(address => bool) public hasVoted;",
            explanation: "Remix IDE lets you deploy and test Solidity right in your browser.",
            expectedResult: "Verified tamper-resistant voting contract.",
            extensions: ["Add voting deadline using block.timestamp."]
        }]
    },

    fortran: {
        id: "fortran",
        title: "Fortran",
        category: "Programming Languages",
        difficulty: "Intermediate",
        intro: "Modern Fortran (90/2008/2018) remains a powerhouse for high-performance scientific computing, climate modeling, and array-native numerical simulation.",
        prerequisites: ["Basic algebra and loops"],
        outcomes: ["Always enforce implicit none for type safety", "Perform vectorized array arithmetic natively", "Write modular functions and subroutines"],
        modules: [{
            title: "1. Modern Fortran Arrays & Subroutines",
            summary: "Write fast numerical simulations with 1-based vectorized arrays.",
            lessons: [{
                title: "implicit none, Array Operations & Modules",
                overview: "Fortran handles whole-array math natively (c = a + b) and supports fast vectorization.",
                why: "Physics, aerospace, and weather models achieve peak supercomputer throughput in Fortran.",
                steps: ["Start every program/module with implicit none.", "Declare types cleanly: real :: x, integer :: n.", "Compile with gfortran -O2 main.f90."],
                syntax: "program demo\n  implicit none\n  real :: a(3) = [1.0, 2.0, 3.0]\n  print *, sum(a)\nend program demo",
                examples: [{
                    title: "Vector Dot Product & Mean",
                    lang: "Fortran 90+",
                    code: "program stats\n  implicit none\n  real :: temps(4) = [22.5, 24.0, 21.5, 26.0]\n  real :: avg\n  avg = sum(temps) / size(temps)\n  print '(A, F5.2)', 'Average temp: ', avg\nend program stats",
                    output: "Average temp: 23.50",
                    lineByLine: ["sum() and size() are built-in array intrinsics.", "implicit none catches misspelled variable names."]
                }],
                useCases: ["CFD & finite-element engineering", "Weather & climate forecasting"],
                commonErrors: ["Omitting implicit none, causing variables starting with I–N to default silently to integers."],
                bestPractices: ["Place reusable procedures inside module ... contains blocks."],
                recap: "Modern Fortran offers clean whole-array intrinsics and high numerical speed.",
                practice: "Write a Fortran snippet squaring all elements of integer :: v(3) = [2, 3, 4].",
                solution: "v = v ** 2 ! produces [4, 9, 16]"
            }],
            practicalTask: { title: "1D Heat Equation Step", goal: "Compute one discrete diffusion step across a 5-element real array.", steps: ["Initialize boundary values.", "Update interior elements using array slicing u(2:4)."], expected: "Clean vectorized numerical update." },
            quiz: [{ q: "Why should every modern Fortran file include implicit none?", options: ["Enables graphics", "Forces explicit declaration of all variables, preventing typo bugs", "Speeds up printing"], answer: 1, explanation: "Without implicit none, Fortran implicitly types undeclared variables by first letter." }]
        }],
        projects: [{
            title: "Projectile Trajectory Simulator in Fortran",
            difficulty: "Intermediate",
            description: "Simulate projectile motion over time steps and output (t, x, y) coordinates.",
            skills: ["Fortran Modules", "Real Precision", "Do Loops"],
            requirements: ["Use implicit none and double precision (real(8)).", "Stop loop when height y < 0."],
            setup: "gfortran -Wall traj.f90 -o traj && ./traj",
            plan: ["Read angle and velocity.", "Step dt = 0.1s in a do while loop.", "Print trajectory table."],
            starterCode: "do while (y >= 0.0d0)\n  t = t + dt\nend do",
            explanation: "Fortran's trigonometric intrinsics use radians, so convert degrees via pi/180.",
            expectedResult: "Accurate numerical simulation table.",
            extensions: ["Add air drag force proportional to v^2."]
        }]
    }
});
