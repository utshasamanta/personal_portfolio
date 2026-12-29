import seaBike from "../assets/photos/sea_bike.png";
import tunnelBluffs from "../assets/photos/tunnel_bluffs.jpg";
import englishBaySunset from "../assets/photos/english_bay_sunset.jpg";

export const photos = [
  [seaBike, "Sea Bike"],
  [tunnelBluffs, "Tunnel Bluffs"],
  [englishBaySunset, "English Bay Sunset"],
];

// Demo tool lists and job descriptions are provisional.
export const experience = [
  {
    company: "SAP",
    role: "Software Engineer Intern (API & Infrastructure)",
    location: "Vancouver, BC",
    description: "Worked on the Public API for SAP Business Data Cloud and its underlying cloud infrastructure. Owned initiatives across API reliability, Kubernetes autoscaling, and CI/CD optimization, while building autonomous AI agents to improve developer productivity.",
    tools: ["Java", "Spring Boot", "TypeScript", "Kubernetes", "Docker", "Jenkins", "Agentic AI", "CI/CD", "Grafana", "Dynatrace", "Observability", "Developer Tools", "Testing"],
    dates: "Jan – Aug 2026",
  },
  {
    company: "Alberta Newsprint Company",
    role: "Software Developer Intern",
    location: "Whitecourt, AB",
    description: "Worked on building and modernizing legacy industrial applications. Automated business-critical workflows, built backend services that reduced hours of manual work to minutes, and developed data pipelines and machine learning solutions for electricity price forecasting.",
    tools: ["Python", "JavaScript", "React", "MariaDB", "FastAPI", "Full-Stack Development", "Machine Learning", "REST APIs"],
    dates: "Jan – Aug 2025",
  },
  {
    company: "UofA Autonomous Robotic Vehicle Project",
    role: "Software Developer",
    location: "Edmonton, AB",
    description: "University club where I worked on developing simulation tools for autonomous underwater vehicles.",
    tools: ["Python", "ROS2", "JavaScript", "React", "Gazebo"],
    dates: "Jun – Dec 2024",
  },
];

export const projects = [
    {
    name: "Co-Sound",
    url: "https://github.com/ohjime/cosound",
    description: "An adaptive soundscape platform that uses machine learning, NFC interactions, and real-time feedback to personalize shared listening experiences. Developed with professor Michael Frishkopf and currently deployed at the University of Alberta's Cameron Library.",
    tools: ["Python", "Django", "React", "JavaScript", "Supabase", "Scikit-learn", "Machine Learning", "NFC"],
  },
  {
    name: "Stranger Things Game",
    url: "https://github.com/utshasamanta/stranger-things-game",
    description: "Built a 2D game engine from scratch in C++ using SFML and used it to develop a Stranger Things inspired platformer. Implemented an entity-component system, physics, collision detection, spatial partitioning, sprite batching, and custom shaders.",
    tools: ["C++", "SFML", "CMake", "ECS Engine", "Shaders"],
  },
  {
    name: "Social Distribution",
    url: "https://github.com/utshasamanta/social-distribution",
    description: "A federated social media platform, which can connect with independent servers. Uses a distributed inbox architecture to share posts, synchronize user activity, and enable friendships, likes, and comments across different servers.",
    tools: ["Python", "Django", "DRF", "JavaScript", "PostgreSQL"],
  },
  {
    name: "Branch Predictor",
    url: "https://github.com/utshasamanta/branch-predictor-assembly",
    description: "Built a little branch predictor in RISC-V assembly that simulates how CPUs predict branch outcomes using a simple perceptron-based machine learning algorithm to learn from past branches.",
    tools: ["RISC-V Assembly"],
  },
  {
    name: "Scene Search",
    url: "https://github.com/utshasamanta/sceneSearch",
    description: "A multimodal search engine that lets users find images/videos using natural language. Combines audio transcription and visual embeddings with vector search to retrieve relevant scenes based on what's being said or shown.",
    tools: ["Python", "FastAPI", "React", "OpenAI Whisper", "BLIP", "AWS", "Cohere", "MongoDB", "Vector Search"],
  },
];

export const education = {
  school: "University of Alberta",
  degree: "B.Sc. in Computer Science with Specialization",
  graduation: "Expected Grad: Dec 2027",
  honors: "3× Dean’s Honor List",
  gpa: 3.9,
};

export const skills = {
  Languages: ["Python", "Java", "C/C++", "JavaScript", "SQL", "Bash", "RISC-V Assembly", "HTML/CSS"],
  Frameworks: ["Django", "Express.js", "Spring Boot", "React", "Node.js", "FastAPI"],
  Infrastructure: ["Docker", "Kubernetes", "Jenkins", "CI/CD", "AWS", "Grafana", "Dynatrace", "Loki", "Prometheus"],
  "Databases & Tools": ["PostgreSQL", "MariaDB", "SQLite", "MongoDB", "Git", "REST APIs"],
};
