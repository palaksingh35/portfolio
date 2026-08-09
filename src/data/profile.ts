export interface ProfileData {
  name: string;
  tagline: string;
  education: {
    year: string;
    degree: string;
    description: string;
  };
  roles: string[];
  bio: string;
  github: string;
  leetcode: {
    url: string;
    problemsSolved: string;
    primaryLanguage: string;
    status: string;
  };
  codolio: string;
  linkedin: string;
  codeforces: string;
  email: string;
  location: string;
  resume: string;
  status: string;
  hlsVideoUrl: string;
}

export const profile: ProfileData = {
  name: "Palak Singh",
  tagline: "COMPUTER SCIENCE • 2026",
  education: {
    year: "2nd Year",
    degree: "Computer Science",
    description: "Actively growing into a professional software developer, continuously learning, solving problems, and building things with code.",
  },
  roles: [
    "Computer Science Student",
    "Problem Solver",
    "DSA Learner",
    "Web Developer",
    "C++ Programmer",
    "Java Developer",
    "Future Full-Stack Developer",
  ],
  bio: "I'm Palak, a second-year Computer Science student exploring software development, problem solving and web technologies — constantly learning, building and pushing myself to become a better developer.",
  github: "https://github.com/palaksingh-35",
  leetcode: {
    url: "https://leetcode.com/u/palak_singh_12/",
    problemsSolved: "50+",
    primaryLanguage: "C++",
    status: "Ongoing Learning",
  },
  codolio: "https://codolio.com/profile/coderNinga",
  linkedin: "https://www.linkedin.com/in/palak-singh-3ba364310",
  codeforces: "",
  email: "palaksingh35012@gmail.com",
  location: "[YOUR LOCATION]",
  resume: "[YOUR RESUME]",
  status: "Currently learning & building",
  hlsVideoUrl: "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8",
};
