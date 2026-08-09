export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  image: string;
  github?: string;
  live?: string;
  category: "Web" | "C++ / DSA" | "Exploration";
  featured?: boolean;
}

export const projectsData: Project[] = [
  {
    id: "dsa-cpp-workspace",
    title: "C++ Data Structures & Algorithm Solutions",
    description: "A structured, organized collection of 50+ LeetCode problem solutions, 2D matrix algorithms, array optimizations, and recursion patterns written in clean C++.",
    technologies: ["C++", "DSA", "LeetCode", "Algorithms", "STL"],
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop",
    github: "https://github.com/palaksingh-35",
    category: "C++ / DSA",
    featured: true,
  },
  {
    id: "personal-portfolio",
    title: "Interactive Cinematic Portfolio",
    description: "Built with React, TypeScript, Tailwind CSS, GSAP, and Framer Motion. Features a Mux HLS background stream, 0-100 loading screen, interactive matrix visualizer, and parallax gallery.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "GSAP", "Framer Motion", "hls.js"],
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1200&auto=format&fit=crop",
    github: "https://github.com/palaksingh-35",
    live: "https://github.com/palaksingh-35",
    category: "Web",
    featured: true,
  },
  {
    id: "web-dev-labs",
    title: "Web Development Learning Labs & UI Experiments",
    description: "Hands-on projects and UI components built while following Code With Harry's web development journey, focusing on DOM manipulation, flexbox/grid responsive layouts, and REST APIs.",
    technologies: ["HTML5", "CSS3", "JavaScript", "DOM API", "Fetch API"],
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1200&auto=format&fit=crop",
    github: "https://github.com/palaksingh-35",
    category: "Web",
    featured: true,
  },
  {
    id: "matrix-algorithm-visualizer",
    title: "2D Matrix & Spiral Algorithm Visualizer",
    description: "Interactive visual tool demonstrating step-by-step 2D matrix traversal techniques including Wave Print, Spiral Traversal, Search in 2D Matrix, and Matrix Rotation.",
    technologies: ["C++ Logic", "JavaScript", "HTML5 Canvas", "Algorithm Design"],
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1200&auto=format&fit=crop",
    github: "https://github.com/palaksingh-35",
    category: "C++ / DSA",
    featured: false,
  },
];
