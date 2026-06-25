// Skillfi Central State Engine

const DEFAULT_STATE = {
  currentUser: null, // { name, role: 'student'|'teacher'|'admin', details: {...} }
  assignments: [
    {
      id: 'asg-1',
      title: 'Two Sum',
      description: 'Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.\n\n**Example 1:**\n```json\nInput: nums = [2,7,11,15], target = 9\nOutput: [0,1]\n```',
      difficulty: 'Easy',
      language: 'javascript',
      dueDate: '2026-06-15',
      mode: 'practice', // 'practice' or 'proctored'
      problemStatement: 'function twoSum(nums, target) {\n    // Write your code here\n    \n}',
      testCases: [
        { input: '[[2, 7, 11, 15], 9]', expected: '[0,1]' },
        { input: '[[3, 2, 4], 6]', expected: '[1,2]' }
      ]
    },
    {
      id: 'asg-2',
      title: 'Valid Parentheses',
      description: 'Given a string `s` containing just the characters `(`, `)`, `{`, `}`, `[` and `]`, determine if the input string is valid.\n\nAn input string is valid if open brackets are closed by the same type of brackets, and closed in the correct order.\n\n**Example 1:**\n```json\nInput: s = "()"\nOutput: true\n```',
      difficulty: 'Medium',
      language: 'javascript',
      dueDate: '2026-06-18',
      mode: 'proctored', // proctored mode triggers proctoring logs!
      problemStatement: 'function isValid(s) {\n    // Write your code here\n    \n}',
      testCases: [
        { input: '"()"', expected: 'true' },
        { input: '"()[]{}"', expected: 'true' },
        { input: '"(]"', expected: 'false' }
      ]
    },
    {
      id: 'asg-3',
      title: 'Longest Palindromic Substring',
      description: 'Given a string `s`, return the longest palindromic substring in `s`.\n\n**Example 1:**\n```json\nInput: s = "babad"\nOutput: "bab" or "aba"\n```',
      difficulty: 'Hard',
      language: 'javascript',
      dueDate: '2026-06-20',
      mode: 'proctored',
      problemStatement: 'function longestPalindrome(s) {\n    // Write your code here\n    \n}',
      testCases: [
        { input: '"babad"', expected: '"bab"' },
        { input: '"cbbd"', expected: '"bb"' }
      ]
    }
  ],
  submissions: [
    {
      id: 'sub-0',
      assignmentId: 'asg-1',
      studentName: 'Alex Mercer',
      studentRoll: 'CS-2023-042',
      department: 'Computer Science',
      submittedAt: '2026-06-05T10:14:00Z',
      status: 'Passed',
      code: '// Preloaded submit\nfunction twoSum(nums, target) { return [0, 1]; }',
      integrityScore: 98,
      compilesCount: 3,
      errorsCount: 1,
      duration: 320 // seconds
    },
    {
      id: 'sub-1',
      assignmentId: 'asg-1',
      studentName: 'Emily Watson',
      studentRoll: 'CS-2023-088',
      department: 'Computer Science',
      submittedAt: '2026-06-06T14:20:00Z',
      status: 'Passed',
      code: 'function twoSum(nums, target) { return [0, 1]; }',
      integrityScore: 100,
      compilesCount: 2,
      errorsCount: 0,
      duration: 210 // seconds
    },
    {
      id: 'sub-2',
      assignmentId: 'asg-2',
      studentName: 'Emily Watson',
      studentRoll: 'CS-2023-088',
      department: 'Computer Science',
      submittedAt: '2026-06-07T11:45:00Z',
      status: 'Passed',
      code: 'function isValid(s) { return true; }',
      integrityScore: 100,
      compilesCount: 4,
      errorsCount: 1,
      duration: 410 // seconds
    },
    {
      id: 'sub-3',
      assignmentId: 'asg-1',
      studentName: 'Jonathan Vance',
      studentRoll: 'CS-2023-115',
      department: 'Computer Science',
      submittedAt: '2026-06-06T18:30:00Z',
      status: 'Passed',
      code: 'function twoSum(nums, target) { return [0, 1]; }',
      integrityScore: 72,
      compilesCount: 8,
      errorsCount: 6,
      duration: 850 // seconds
    },
    {
      id: 'sub-4',
      assignmentId: 'asg-1',
      studentName: 'Marcus Brody',
      studentRoll: 'EE-2024-012',
      department: 'Electrical Engineering',
      submittedAt: '2026-06-07T16:05:00Z',
      status: 'Passed',
      code: 'function twoSum(nums, target) { return [0, 1]; }',
      integrityScore: 92,
      compilesCount: 4,
      errorsCount: 2,
      duration: 450 // seconds
    },
    {
      id: 'sub-5',
      assignmentId: 'asg-1',
      studentName: 'Clara Oswald',
      studentRoll: 'ME-2025-055',
      department: 'Mechanical Engineering',
      submittedAt: '2026-06-08T09:20:00Z',
      status: 'Passed',
      code: 'function twoSum(nums, target) { return [0, 1]; }',
      integrityScore: 82,
      compilesCount: 10,
      errorsCount: 8,
      duration: 980 // seconds
    }
  ],
  // Analytics and logs
  activityLogs: [
    { timestamp: '2026-06-08T10:00:00Z', eventType: 'LOGIN', user: 'Alex Mercer', details: 'Logged into student dashboard' },
    { timestamp: '2026-06-08T10:15:00Z', eventType: 'COMPILER_RUN', user: 'Alex Mercer', details: 'Executed test cases for Two Sum. Status: Success.' },
    { timestamp: '2026-06-08T11:30:00Z', eventType: 'AI_QUERY', user: 'Alex Mercer', details: 'Asked AI for hints on Valid Parentheses error' },
    { timestamp: '2026-06-08T14:40:00Z', eventType: 'PROCTORING_VIOLATION', user: 'Jonathan Vance', details: 'Proctored Focus lost (Tab swap #1). Integrity: 85%' }
  ],
  // Core metrics for the 5 Students
  intelligenceMetrics: {
    'Alex Mercer': {
      consistencyScore: 88,
      improvementScore: 82,
      engagementScore: 90,
      learningVelocity: 74,
      // Supporting parameters for engines
      activeDaysCount: 6,
      streakDays: 4,
      totalCompiles: 12,
      totalErrors: 4,
      totalAIQuestions: 5,
      avgSolveTimeSeconds: 410,
      skillsProfile: {
        'Data Structures': 85,
        'Algorithms': 78,
        'Recursion': 60,
        'Dynamic Programming': 45,
        'Time Complexity': 90
      }
    },
    'Jonathan Vance': {
      consistencyScore: 42,
      improvementScore: 35,
      engagementScore: 48,
      learningVelocity: 38,
      activeDaysCount: 2,
      streakDays: 1,
      totalCompiles: 15,
      totalErrors: 11,
      totalAIQuestions: 8,
      avgSolveTimeSeconds: 850,
      skillsProfile: {
        'Data Structures': 40,
        'Algorithms': 38,
        'Recursion': 30,
        'Dynamic Programming': 20,
        'Time Complexity': 45
      }
    },
    'Emily Watson': {
      consistencyScore: 96,
      improvementScore: 94,
      engagementScore: 92,
      learningVelocity: 94,
      activeDaysCount: 7,
      streakDays: 7,
      totalCompiles: 8,
      totalErrors: 1,
      totalAIQuestions: 2,
      avgSolveTimeSeconds: 310,
      skillsProfile: {
        'Data Structures': 95,
        'Algorithms': 92,
        'Recursion': 88,
        'Dynamic Programming': 80,
        'Time Complexity': 96
      }
    },
    'Marcus Brody': {
      consistencyScore: 78,
      improvementScore: 80,
      engagementScore: 72,
      learningVelocity: 76,
      activeDaysCount: 5,
      streakDays: 3,
      totalCompiles: 9,
      totalErrors: 3,
      totalAIQuestions: 4,
      avgSolveTimeSeconds: 450,
      skillsProfile: {
        'Data Structures': 75,
        'Algorithms': 70,
        'Recursion': 65,
        'Dynamic Programming': 55,
        'Time Complexity': 78
      }
    },
    'Clara Oswald': {
      consistencyScore: 54,
      improvementScore: 48,
      engagementScore: 56,
      learningVelocity: 44,
      activeDaysCount: 3,
      streakDays: 1,
      totalCompiles: 14,
      totalErrors: 9,
      totalAIQuestions: 6,
      avgSolveTimeSeconds: 980,
      skillsProfile: {
        'Data Structures': 50,
        'Algorithms': 45,
        'Recursion': 40,
        'Dynamic Programming': 30,
        'Time Complexity': 52
      }
    }
  },
  // Active cluster stats for educational operating system
  clusterStats: {
    cpuLoad: 18,
    latencyMs: 14,
    activeSandboxes: 4,
    totalRAM: 16384,
    freeRAM: 9140
  },
  // Active tracking state for student compilation runs (resets when swapping assignments)
  currentCodingSession: {
    assignmentId: null,
    startTime: null,
    typingDurationSeconds: 0,
    keystrokes: 0,
    executions: 0,
    errors: 0,
    focusLosses: 0,
    copyPastes: 0,
    lastActivityTime: null
  },
  // System Configurations
  systemConfig: {
    simulatorActive: true,
    simulatorTickRateSeconds: 8,
    aiTutorEnabled: true,
    cameraMandateEnabled: true,
    compilationEnabled: true,
    tabOutTolerance: 1
  },
  // Competition (Hackathon) States
  activeCompetition: null,
  competitions: [],

  // ─── NEW: Learning Capsules (Python Roadmap) ───
  learningCapsules: [
    {
      id: 'cap-py-1', language: 'Python', topic: 'Variables & Data Types',
      icon: 'box',
      estimatedMins: 6,
      description: 'Understand Python variables, dynamic typing, integers, floats, strings, and booleans.',
      content: `In Python, you don't need to declare variable types. Python infers the type automatically.\\n\\n**Key Concepts:**\\n- Variables are just labels pointing to objects in memory\\n- Python is dynamically typed\\n- Use \`type()\` to inspect a variable's type`,
      codeExample: `# Integer\\nage = 21\\nprint(type(age))   # <class 'int'>\\n\\n# Float\\ngpa = 8.5\\n\\n# String\\nname = "SkillFi"\\nprint(f"Hello, {name}")\\n\\n# Boolean\\nis_enrolled = True`,
      quiz: [
        { q: 'What does type(3.14) return?', options: ["<class 'int'>", "<class 'float'>", "<class 'str'>", "<class 'bool'>"], correct: 1 },
        { q: 'Which is a valid Python variable name?', options: ['2name', '_name', 'name-1', 'class'], correct: 1 },
        { q: 'What is the output of print(type(True))?', options: ["<class 'int'>", "<class 'bool'>", "<class 'str'>", "True"], correct: 1 }
      ],
      nextCapsule: 'cap-py-2', order: 1
    },
    {
      id: 'cap-py-2', language: 'Python', topic: 'Operators',
      icon: 'calculator',
      estimatedMins: 5,
      description: 'Arithmetic, comparison, logical, and assignment operators in Python.',
      content: `Python has a rich set of operators for computation and logic.\\n\\n**Arithmetic:** +, -, *, /, //, %, **\\n**Comparison:** ==, !=, <, >, <=, >=\\n**Logical:** and, or, not\\n**Assignment:** =, +=, -=, *=`,
      codeExample: `# Arithmetic\\nresult = 10 // 3   # Integer division → 3\\npower = 2 ** 8     # Exponentiation → 256\\n\\n# Comparison\\nprint(5 > 3)       # True\\n\\n# Logical\\nif age > 18 and is_enrolled:\\n    print("Eligible")`,
      quiz: [
        { q: 'What does 10 // 3 return?', options: ['3.33', '3', '4', '1'], correct: 1 },
        { q: 'Which operator gives the remainder?', options: ['/', '//', '**', '%'], correct: 3 },
        { q: 'What does 2 ** 10 equal?', options: ['20', '512', '1024', '2048'], correct: 2 }
      ],
      nextCapsule: 'cap-py-3', order: 2
    },
    {
      id: 'cap-py-3', language: 'Python', topic: 'Loops',
      icon: 'repeat',
      estimatedMins: 7,
      description: 'for loops, while loops, break, continue, and range() in Python.',
      content: `Loops let you repeat code. Python has two loop types.\\n\\n**for loop:** Iterates over a sequence\\n**while loop:** Runs while a condition is True\\n\\n**Control:** use \`break\` to exit early, \`continue\` to skip iteration`,
      codeExample: `# For loop with range\\nfor i in range(5):\\n    print(i)          # 0 1 2 3 4\\n\\n# While loop\\nn = 1\\nwhile n <= 5:\\n    print(n)\\n    n += 1\\n\\n# Break and continue\\nfor x in range(10):\\n    if x == 3: continue\\n    if x == 7: break\\n    print(x)`,
      quiz: [
        { q: 'What does range(3) produce?', options: ['1,2,3', '0,1,2', '0,1,2,3', '1,2'], correct: 1 },
        { q: 'Which keyword skips the current iteration?', options: ['break', 'pass', 'continue', 'skip'], correct: 2 },
        { q: 'A while loop runs when the condition is?', options: ['False', 'True', 'None', 'Zero'], correct: 1 }
      ],
      nextCapsule: 'cap-py-4', order: 3
    },
    {
      id: 'cap-py-4', language: 'Python', topic: 'Functions',
      icon: 'function-square',
      estimatedMins: 8,
      description: 'Defining functions, parameters, return values, default args, and scope.',
      content: `Functions are reusable blocks of code. Define with \`def\`.\\n\\n**Key concepts:**\\n- Parameters vs Arguments\\n- Return values with \`return\`\\n- Default parameter values\\n- Docstrings for documentation`,
      codeExample: `def greet(name, greeting="Hello"):\\n    """Return a greeting string."""\\n    return f"{greeting}, {name}!"\\n\\n# Call it\\nprint(greet("SkillFi"))         # Hello, SkillFi!\\nprint(greet("Alex", "Hi"))      # Hi, Alex!\\n\\n# Lambda (anonymous function)\\nsquare = lambda x: x * x\\nprint(square(5))   # 25`,
      quiz: [
        { q: 'What keyword defines a function?', options: ['func', 'function', 'def', 'lambda'], correct: 2 },
        { q: 'What is a default parameter?', options: ['A param that returns None', 'A param with a preset value', 'A required param', 'A global variable'], correct: 1 },
        { q: 'What does return do?', options: ['Prints a value', 'Exits the program', 'Sends a value back to caller', 'Starts a loop'], correct: 2 }
      ],
      nextCapsule: 'cap-py-5', order: 4
    },
    {
      id: 'cap-py-5', language: 'Python', topic: 'Lists',
      icon: 'list',
      estimatedMins: 7,
      description: 'Python lists, indexing, slicing, list methods, and list comprehension.',
      content: `Lists are ordered, mutable collections. Most versatile data structure in Python.\\n\\n**Key operations:**\\n- Index with \`list[i]\` (0-based)\\n- Slice with \`list[start:end]\`\\n- Methods: append, remove, sort, reverse, pop`,
      codeExample: `nums = [3, 1, 4, 1, 5, 9]\\n\\n# Indexing & slicing\\nprint(nums[0])       # 3\\nprint(nums[-1])      # 9\\nprint(nums[1:4])     # [1, 4, 1]\\n\\n# Methods\\nnums.append(2)\\nnums.sort()\\nprint(nums)\\n\\n# List comprehension\\nsquares = [x**2 for x in range(6)]\\nprint(squares)  # [0, 1, 4, 9, 16, 25]`,
      quiz: [
        { q: 'What index is the last element?', options: ['len(list)', 'len(list)-1', '-1', 'Both B and C'], correct: 3 },
        { q: 'Which method adds to end of list?', options: ['add()', 'insert()', 'append()', 'push()'], correct: 2 },
        { q: 'What does [x*2 for x in [1,2,3]] return?', options: ['[1,2,3]', '[2,4,6]', '[1,4,9]', '[2,3,4]'], correct: 1 }
      ],
      nextCapsule: 'cap-py-6', order: 5
    },
    {
      id: 'cap-py-6', language: 'Python', topic: 'OOP Basics',
      icon: 'boxes',
      estimatedMins: 8,
      description: 'Classes, objects, __init__, methods, and inheritance in Python.',
      content: `OOP organizes code around objects. A class is a blueprint; an object is an instance.\\n\\n**Key concepts:**\\n- \`class\` keyword\\n- \`__init__\` constructor\\n- \`self\` refers to the instance\\n- Inheritance with \`class Child(Parent)\``,
      codeExample: `class Student:\\n    def __init__(self, name, roll):\\n        self.name = name\\n        self.roll = roll\\n\\n    def info(self):\\n        return f"{self.name} ({self.roll})"\\n\\n# Inheritance\\nclass TopperStudent(Student):\\n    def __init__(self, name, roll, gpa):\\n        super().__init__(name, roll)\\n        self.gpa = gpa\\n\\nstudent = TopperStudent("Alex", "CS-042", 9.1)\\nprint(student.info())`,
      quiz: [
        { q: 'What is __init__?', options: ['A global variable', 'Constructor method', 'A loop', 'A module'], correct: 1 },
        { q: 'What does self refer to?', options: ['The class', 'The current instance', 'The parent class', 'The module'], correct: 1 },
        { q: 'How do you inherit in Python?', options: ['class B extends A', 'class B(A)', 'class B inherits A', 'import A in B'], correct: 1 }
      ],
      nextCapsule: 'cap-py-7', order: 6
    },
    {
      id: 'cap-py-7', language: 'Python', topic: 'File Handling',
      icon: 'file-text',
      estimatedMins: 6,
      description: 'Reading and writing files using open(), with statement, and file modes.',
      content: `Python can read, write, and append to files using built-in \`open()\`.\\n\\n**Modes:**\\n- \`'r'\` — Read (default)\\n- \`'w'\` — Write (overwrites)\\n- \`'a'\` — Append\\n- \`'b'\` — Binary mode`,
      codeExample: `# Writing to a file\\nwith open("output.txt", "w") as f:\\n    f.write("SkillFi Platform\\n")\\n    f.write("Student Portal\\n")\\n\\n# Reading from a file\\nwith open("output.txt", "r") as f:\\n    content = f.read()\\n    print(content)\\n\\n# Reading line by line\\nwith open("output.txt") as f:\\n    for line in f:\\n        print(line.strip())`,
      quiz: [
        { q: "What mode opens a file for writing?", options: ["'r'", "'w'", "'a'", "'x'"], correct: 1 },
        { q: 'What is the benefit of "with" statement?', options: ['Faster I/O', 'Auto-closes the file', 'Encrypts the file', 'Creates backup'], correct: 1 },
        { q: "Which mode appends to a file?", options: ["'w'", "'r'", "'a'", "'b'"], correct: 2 }
      ],
      nextCapsule: null, order: 7
    }
  ],

  // Per-student learning progress: { studentName: { capsuleId: { completed, quizScore, timeSpent } } }
  learningProgress: {
    'Alex Mercer': {
      'cap-py-1': { completed: true, quizScore: 100, timeSpentMins: 6 },
      'cap-py-2': { completed: true, quizScore: 67, timeSpentMins: 5 },
      'cap-py-3': { completed: false, quizScore: null, timeSpentMins: 0 }
    },
    'Emily Watson': {
      'cap-py-1': { completed: true, quizScore: 100, timeSpentMins: 5 },
      'cap-py-2': { completed: true, quizScore: 100, timeSpentMins: 4 },
      'cap-py-3': { completed: true, quizScore: 100, timeSpentMins: 6 },
      'cap-py-4': { completed: true, quizScore: 100, timeSpentMins: 7 },
      'cap-py-5': { completed: false, quizScore: null, timeSpentMins: 2 }
    }
  },

  // ─── NEW: Extended Practice Problems ───
  practiceProblems: [
    { id: 'prac-1', title: 'FizzBuzz', topic: 'Loops', difficulty: 'Easy', type: 'Daily', points: 10, estimatedMins: 10, description: 'Print numbers 1–100. For multiples of 3 print "Fizz", multiples of 5 print "Buzz", multiples of both print "FizzBuzz".', starter: 'for i in range(1, 101):\n    # Write your logic here\n    pass', testCases: [{ input: '-', expected: 'FizzBuzz at 15, 30...' }] },
    { id: 'prac-2', title: 'Palindrome Check', topic: 'Strings', difficulty: 'Easy', type: 'Exercise', points: 10, estimatedMins: 15, description: 'Given a string, return True if it is a palindrome (reads same forwards and backwards).', starter: 'def is_palindrome(s):\n    # Write your code here\n    pass', testCases: [{ input: '"racecar"', expected: 'True' }, { input: '"hello"', expected: 'False' }] },
    { id: 'prac-3', title: 'Fibonacci Sequence', topic: 'Recursion', difficulty: 'Medium', type: 'Exercise', points: 20, estimatedMins: 20, description: 'Return the nth Fibonacci number using recursion. F(0)=0, F(1)=1, F(n)=F(n-1)+F(n-2).', starter: 'def fib(n):\n    # Write recursive solution here\n    pass', testCases: [{ input: '6', expected: '8' }, { input: '10', expected: '55' }] },
    { id: 'prac-4', title: 'Binary Search', topic: 'Algorithms', difficulty: 'Medium', type: 'Mini Challenge', points: 25, estimatedMins: 25, description: 'Implement binary search on a sorted array. Return index of target or -1 if not found.', starter: 'def binary_search(arr, target):\n    left, right = 0, len(arr) - 1\n    # Write your code here\n    pass', testCases: [{ input: '([1,3,5,7,9], 5)', expected: '2' }, { input: '([1,3,5], 6)', expected: '-1' }] },
    { id: 'prac-5', title: 'Maximum Subarray', topic: 'Dynamic Programming', difficulty: 'Hard', type: 'Mini Challenge', points: 40, estimatedMins: 35, description: 'Given an array, find the contiguous subarray which has the largest sum (Kadane\'s Algorithm).', starter: 'def max_subarray(nums):\n    # Implement Kadane\'s algorithm\n    pass', testCases: [{ input: '[-2,1,-3,4,-1,2,1,-5,4]', expected: '6' }] },
    { id: 'prac-6', title: 'Merge Sort', topic: 'Algorithms', difficulty: 'Hard', type: 'Timed Challenge', points: 50, estimatedMins: 40, description: 'Implement merge sort to sort an array in O(n log n) time.', starter: 'def merge_sort(arr):\n    # Implement divide and conquer\n    pass', testCases: [{ input: '[38,27,43,3]', expected: '[3,27,38,43]' }] },
    { id: 'prac-7', title: 'Daily: Anagram Check', topic: 'Strings', difficulty: 'Easy', type: 'Daily', points: 15, estimatedMins: 12, description: 'Check if two strings are anagrams of each other (same characters, different order).', starter: 'def is_anagram(s, t):\n    # Write your code\n    pass', testCases: [{ input: '"anagram", "nagaram"', expected: 'True' }] }
  ],

  // ─── NEW: Opportunity Hub Data ───
  opportunityHub: {
    leaderboard: [
      { rank: 1, name: 'Emily Watson', roll: 'CS-2023-088', skillScore: 94, streak: 7, solved: 3, dept: 'CS' },
      { rank: 2, name: 'Alex Mercer', roll: 'CS-2023-042', skillScore: 83, streak: 4, solved: 1, dept: 'CS' },
      { rank: 3, name: 'Marcus Brody', roll: 'EE-2024-012', skillScore: 77, streak: 3, solved: 1, dept: 'EE' },
      { rank: 4, name: 'Clara Oswald', roll: 'ME-2025-055', skillScore: 53, streak: 1, solved: 1, dept: 'ME' },
      { rank: 5, name: 'Jonathan Vance', roll: 'CS-2023-115', skillScore: 40, streak: 1, solved: 1, dept: 'CS' }
    ],
    challenges: [
      { id: 'ch-1', title: 'Array Masters Sprint', type: 'Internal', deadline: '2026-07-10', prize: 'Certificate + Badge', participants: 24, difficulty: 'Medium', joined: false },
      { id: 'ch-2', title: 'String Manipulation Gauntlet', type: 'Internal', deadline: '2026-07-15', prize: 'Leaderboard Points', participants: 31, difficulty: 'Easy', joined: false },
      { id: 'ch-3', title: 'DP Deep Dive', type: 'Internal', deadline: '2026-07-20', prize: 'Gold Badge + Certificate', participants: 18, difficulty: 'Hard', joined: false }
    ],
    hackathons: [
      { id: 'hack-1', title: 'SkillFi Campus Hackathon 2026', date: 'Aug 5–7, 2026', status: 'Upcoming', registrationOpen: true, teamSize: '2–4', theme: 'EdTech Solutions' },
      { id: 'hack-2', title: 'Algorithm Olympics', date: 'Sep 12, 2026', status: 'Upcoming', registrationOpen: false, teamSize: 'Solo', theme: 'Competitive Programming' }
    ],
    workshops: [
      { id: 'ws-1', title: 'Python for Data Science', date: 'Jul 3, 2026', instructor: 'Dr. Evelyn Carter', duration: '3hrs', registered: false },
      { id: 'ws-2', title: 'System Design Fundamentals', date: 'Jul 17, 2026', instructor: 'Prof. Raj Malhotra', duration: '2hrs', registered: false }
    ]
  },

  // ─── NEW: Student Profiles (badges & achievements) ───
  studentProfiles: {
    'Alex Mercer': {
      badges: [
        { id: 'b-streak-3', title: '3-Day Streak', icon: 'flame', color: '#f59e0b', earned: true, earnedOn: '2026-06-05' },
        { id: 'b-first-solve', title: 'First Solve', icon: 'check-circle', color: '#10b981', earned: true, earnedOn: '2026-06-05' },
        { id: 'b-speed-solver', title: 'Speed Solver', icon: 'zap', color: '#8b5cf6', earned: false, earnedOn: null }
      ],
      certificates: [
        { id: 'cert-1', title: 'Python Basics Complete', issueDate: '2026-06-10', capsules: ['cap-py-1', 'cap-py-2'] }
      ],
      portfolio: []
    },
    'Emily Watson': {
      badges: [
        { id: 'b-streak-7', title: '7-Day Streak', icon: 'flame', color: '#ef4444', earned: true, earnedOn: '2026-06-08' },
        { id: 'b-first-solve', title: 'First Solve', icon: 'check-circle', color: '#10b981', earned: true, earnedOn: '2026-06-06' },
        { id: 'b-speed-solver', title: 'Speed Solver', icon: 'zap', color: '#8b5cf6', earned: true, earnedOn: '2026-06-07' },
        { id: 'b-perfect-score', title: 'Perfect Accuracy', icon: 'target', color: '#e11d48', earned: true, earnedOn: '2026-06-07' }
      ],
      certificates: [
        { id: 'cert-1', title: 'Python Basics Complete', issueDate: '2026-06-08', capsules: ['cap-py-1', 'cap-py-2', 'cap-py-3', 'cap-py-4'] }
      ],
      portfolio: []
    }
  },

  // ─── NEW: Teacher-created Capsules ───
  teacherCapsules: []
};

class StateManager {
  constructor() {
    let savedState = null;
    try {
      savedState = localStorage.getItem('skillfi_state');
    } catch (e) {
      console.warn('localStorage read blocked. Using memory-only store.', e);
    }
    
    if (savedState) {
      try {
        this.state = JSON.parse(savedState);
        // Safely merge new properties
        if (!this.state.systemConfig) {
          this.state.systemConfig = {
            simulatorActive: true,
            simulatorTickRateSeconds: 8,
            aiTutorEnabled: true,
            cameraMandateEnabled: true,
            compilationEnabled: true,
            tabOutTolerance: 1
          };
        }
        if (this.state.activeCompetition === undefined) {
          this.state.activeCompetition = null;
        }
        if (!this.state.competitions) {
          this.state.competitions = [];
        }
        // Migrate new fields if they don't exist in saved state
        if (!this.state.learningCapsules) this.state.learningCapsules = DEFAULT_STATE.learningCapsules;
        if (!this.state.learningProgress) this.state.learningProgress = DEFAULT_STATE.learningProgress;
        if (!this.state.practiceProblems) this.state.practiceProblems = DEFAULT_STATE.practiceProblems;
        if (!this.state.opportunityHub) this.state.opportunityHub = DEFAULT_STATE.opportunityHub;
        if (!this.state.studentProfiles) this.state.studentProfiles = DEFAULT_STATE.studentProfiles;
        if (!this.state.teacherCapsules) this.state.teacherCapsules = [];
      } catch(e) {
        console.error('Failed to parse saved state, using default', e);
        this.state = DEFAULT_STATE;
      }
    } else {
      this.state = DEFAULT_STATE;
    }
    this.listeners = [];
  }

  save() {
    try {
      localStorage.setItem('skillfi_state', JSON.stringify(this.state));
    } catch (e) {
      console.warn('localStorage write blocked. State changes will persist in memory only.', e);
    }
    this.triggerUpdate();
  }

  reset() {
    this.state = JSON.parse(JSON.stringify(DEFAULT_STATE));
    this.save();
  }

  // Session Management
  login(name, role, department = 'Computer Science', extraDetails = {}) {
    this.state.currentUser = {
      name,
      role,
      department,
      details: { ...extraDetails }
    };
    
    // Ensure metrics exist for this student if they log in
    if (role === 'student' && !this.state.intelligenceMetrics[name]) {
      this.state.intelligenceMetrics[name] = {
        consistencyScore: 0,
        improvementScore: 0,
        engagementScore: 0,
        learningVelocity: 0,
        activeDaysCount: 1,
        streakDays: 1,
        totalCompiles: 0,
        totalErrors: 0,
        totalAIQuestions: 0,
        avgSolveTimeSeconds: 0,
        skillsProfile: {
          'Data Structures': 0,
          'Algorithms': 0,
          'Recursion': 0,
          'Dynamic Programming': 0,
          'Time Complexity': 0
        }
      };
    }
    
    this.addLog('LOGIN', name, `Logged in as ${role.toUpperCase()} in ${department}`);
    this.save();
  }

  logout() {
    const name = this.state.currentUser ? this.state.currentUser.name : 'Unknown';
    this.addLog('LOGOUT', name, 'Logged out from portal');
    this.state.currentUser = null;
    this.state.currentCodingSession = {
      assignmentId: null,
      startTime: null,
      typingDurationSeconds: 0,
      keystrokes: 0,
      executions: 0,
      errors: 0,
      focusLosses: 0,
      copyPastes: 0,
      lastActivityTime: null
    };
    this.save();
  }

  getCurrentUser() {
    return this.state.currentUser;
  }

  // Logs / Real-time events
  addLog(eventType, user, details) {
    const logItem = {
      timestamp: new Date().toISOString(),
      eventType,
      user,
      details
    };
    // Keep max 100 logs
    this.state.activityLogs.unshift(logItem);
    if (this.state.activityLogs.length > 100) {
      this.state.activityLogs.pop();
    }
  }

  // Submissions
  addSubmission(submission) {
    this.state.submissions.unshift({
      id: 'sub-' + Date.now(),
      submittedAt: new Date().toISOString(),
      ...submission
    });
    this.save();
  }

  // Active coding session tracking
  startCodingSession(assignmentId) {
    this.state.currentCodingSession = {
      assignmentId,
      startTime: new Date().toISOString(),
      typingDurationSeconds: 0,
      keystrokes: 0,
      executions: 0,
      errors: 0,
      focusLosses: 0,
      copyPastes: 0,
      lastActivityTime: Date.now()
    };
    this.save();
  }

  updateCodingSession(updates) {
    this.state.currentCodingSession = {
      ...this.state.currentCodingSession,
      ...updates
    };
    this.save();
  }

  updateSystemConfig(updates) {
    this.state.systemConfig = {
      ...this.state.systemConfig,
      ...updates
    };
    this.save();
    
    // Trigger tick rate adjustment in events simulation
    if (window.WebSocketBroker && typeof window.WebSocketBroker.restartSimulation === 'function') {
      window.WebSocketBroker.restartSimulation();
    }
  }

  startCompetition(competitionData) {
    this.state.activeCompetition = {
      id: 'comp-' + Date.now(),
      title: competitionData.title || 'Platform Hackathon',
      duration: parseInt(competitionData.duration) || 60, // mins
      problemIds: competitionData.problemIds || [],
      active: true,
      startTime: new Date().toISOString(),
      leaderboard: [
        { studentName: 'Emily Watson', solvedCount: 0, score: 0 },
        { studentName: 'Jonathan Vance', solvedCount: 0, score: 0 },
        { studentName: 'Marcus Brody', solvedCount: 0, score: 0 },
        { studentName: 'Clara Oswald', solvedCount: 0, score: 0 },
        { studentName: 'Alex Mercer', solvedCount: 0, score: 0 }
      ]
    };
    this.state.competitions.push(this.state.activeCompetition);
    this.addLog('COMPETITION_START', 'System Admin', `Hackathon "${this.state.activeCompetition.title}" has been activated globally.`);
    this.save();
  }

  endCompetition() {
    if (this.state.activeCompetition) {
      this.addLog('COMPETITION_END', 'System Admin', `Hackathon "${this.state.activeCompetition.title}" has been terminated.`);
      this.state.activeCompetition.active = false;
      this.state.activeCompetition = null;
      this.save();
    }
  }

  // ─── NEW: Learning Progress Methods ───
  completeCapsule(studentName, capsuleId, quizScore, timeSpentMins) {
    if (!this.state.learningProgress[studentName]) {
      this.state.learningProgress[studentName] = {};
    }
    this.state.learningProgress[studentName][capsuleId] = {
      completed: true, quizScore, timeSpentMins
    };
    // Award badge & update intelligence metrics
    const metrics = this.state.intelligenceMetrics[studentName];
    if (metrics) {
      metrics.totalAIQuestions = (metrics.totalAIQuestions || 0);
      // Learning time tracking
      if (!metrics.learningTimeMinutes) metrics.learningTimeMinutes = 0;
      metrics.learningTimeMinutes += timeSpentMins;
      if (!metrics.quizScores) metrics.quizScores = [];
      metrics.quizScores.push(quizScore);
    }
    this.addLog('CAPSULE_COMPLETE', studentName, `Completed capsule "${capsuleId}" with quiz score ${quizScore}%`);
    if (window.IntelligenceEngine) window.IntelligenceEngine.recalculateAll(studentName);
    this.checkAndAwardBadges(studentName);
    this.save();
  }

  // ─── NEW: Badge System ───
  checkAndAwardBadges(studentName) {
    const metrics = this.state.intelligenceMetrics[studentName];
    if (!metrics) return;
    if (!this.state.studentProfiles[studentName]) {
      this.state.studentProfiles[studentName] = { badges: [], certificates: [], portfolio: [] };
    }
    const profile = this.state.studentProfiles[studentName];
    const existingIds = profile.badges.map(b => b.id);
    const subs = this.state.submissions.filter(s => s.studentName === studentName);
    const today = new Date().toISOString().slice(0,10);

    // First Solve
    if (subs.length > 0 && !existingIds.includes('b-first-solve')) {
      profile.badges.push({ id: 'b-first-solve', title: 'First Solve', icon: 'check-circle', color: '#10b981', earned: true, earnedOn: today });
    }
    // 3-Day Streak
    if ((metrics.streakDays||0) >= 3 && !existingIds.includes('b-streak-3')) {
      profile.badges.push({ id: 'b-streak-3', title: '3-Day Streak', icon: 'flame', color: '#f59e0b', earned: true, earnedOn: today });
    }
    // 7-Day Streak
    if ((metrics.streakDays||0) >= 7 && !existingIds.includes('b-streak-7')) {
      profile.badges.push({ id: 'b-streak-7', title: '7-Day Streak', icon: 'flame', color: '#ef4444', earned: true, earnedOn: today });
    }
    // Speed Solver: avg solve time < 300s
    if ((metrics.avgSolveTimeSeconds||999) < 300 && !existingIds.includes('b-speed-solver')) {
      profile.badges.push({ id: 'b-speed-solver', title: 'Speed Solver', icon: 'zap', color: '#8b5cf6', earned: true, earnedOn: today });
    }
    // Perfect Score in quiz
    const scores = metrics.quizScores || [];
    if (scores.some(s => s === 100) && !existingIds.includes('b-perfect-score')) {
      profile.badges.push({ id: 'b-perfect-score', title: 'Perfect Accuracy', icon: 'target', color: '#e11d48', earned: true, earnedOn: today });
    }
  }

  // ─── NEW: Opportunity Hub Methods ───
  joinChallenge(challengeId, studentName) {
    const challenge = this.state.opportunityHub.challenges.find(c => c.id === challengeId);
    if (challenge) {
      challenge.joined = true;
      challenge.participants += 1;
      this.addLog('CHALLENGE_JOIN', studentName, `Joined challenge "${challenge.title}"`);
      this.save();
    }
  }

  registerWorkshop(workshopId, studentName) {
    const ws = this.state.opportunityHub.workshops.find(w => w.id === workshopId);
    if (ws) {
      ws.registered = true;
      this.addLog('WORKSHOP_REGISTER', studentName, `Registered for workshop "${ws.title}"`);
      this.save();
    }
  }

  // ─── NEW: Teacher Capsule Builder ───
  publishTeacherCapsule(capsuleData, teacherName) {
    const newCapsule = {
      id: 'tcap-' + Date.now(),
      createdBy: teacherName,
      createdAt: new Date().toISOString(),
      ...capsuleData
    };
    this.state.teacherCapsules.push(newCapsule);
    this.addLog('CAPSULE_PUBLISH', teacherName, `Published capsule "${capsuleData.topic}"`);
    this.save();
    return newCapsule;
  }

  // Event Listeners for UI repainting
  subscribe(callback) {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter(l => l !== callback);
    };
  }

  triggerUpdate() {
    this.listeners.forEach(cb => cb(this.state));
  }
}

// Export singleton
window.State = new StateManager();
window.DEFAULT_STATE = DEFAULT_STATE;
console.log('Central state initialized.');
