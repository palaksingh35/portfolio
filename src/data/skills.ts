export interface SkillCategory {
  title: string;
  description: string;
  comfortableWith: string[];
  currentlyLearning: string[];
}

export const skillsData: SkillCategory[] = [
  {
    title: "Programming Languages",
    description: "Foundational & primary problem solving languages.",
    comfortableWith: ["C", "C++", "Java", "JavaScript"],
    currentlyLearning: ["Advanced C++ Concepts", "TypeScript"],
  },
  {
    title: "Web Development",
    description: "Progressively mastering core web technologies & modern frameworks.",
    comfortableWith: ["HTML5", "CSS3", "JavaScript (ES6+)"],
    currentlyLearning: ["React", "APIs & Fetching", "Git & Version Control", "Tailwind CSS"],
  },
  {
    title: "Development & Tools",
    description: "Environments & version control workflows.",
    comfortableWith: ["Git", "GitHub", "VS Code"],
    currentlyLearning: ["RESTful APIs", "Vite", "Modern Tooling"],
  },
  {
    title: "Data Structures & Algorithms (DSA)",
    description: "Consistent problem solving in C++ following Love Babbar DSA series.",
    comfortableWith: [
      "Arrays & 2D Matrices",
      "Strings & Searching",
      "Binary Search",
      "Sorting Algorithms (Selection Sort)",
      "Recursion & Mathematics",
      "C++ STL & Time/Space Complexity",
    ],
    currentlyLearning: [
      "Sieve of Eratosthenes & Prime Optimization",
      "Spiral Matrix & Wave Print Traversal",
      "Matrix Reshape & Rotation",
      "Advanced Dynamic Programming Patterns",
    ],
  },
];

export const dsaTopics = [
  "Arrays",
  "Strings",
  "2D Arrays",
  "Matrix Problems",
  "Searching",
  "Binary Search",
  "Sorting",
  "Selection Sort",
  "Recursion",
  "Prime Numbers",
  "GCD / LCM",
  "Sieve of Eratosthenes",
  "Time Complexity",
  "Space Complexity",
  "STL",
  "Algorithm Optimization",
];

export const practicedProblemTypes = [
  "Spiral Matrix",
  "Wave Print",
  "Matrix Reshape",
  "Rotate Image",
  "Search a 2D Matrix",
  "Set Matrix Zeroes",
  "Count Primes",
  "Climbing Stairs",
  "Two Sum",
  "Palindrome Number",
];
