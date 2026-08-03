import { 
  Database, 
  Layout, 
  Server, 
  Code,
  Terminal,
  Brain
} from 'lucide-react';

export const resumeData = {
  personalInfo: {
    name: "Aum Mehta",
    title: "Software Engineer",
    summary: "Backend-focused Software Engineer skilled in designing and building scalable RESTful APIs using Node.js, Express.js, TypeScript, PostgreSQL, and Prisma ORM. Experienced in secure authentication practices, relational database design, and backend performance optimization, with hands-on exposure to AI integration using the Google Gemini API. Strong foundation in Data Structures & Algorithms and object-oriented programming, with a focus on building reliable, maintainable backend systems.",
    email: "aum281004@gmail.com",
    location: "Ahmedabad, Gujarat",
    socials: {
      github: "https://github.com/Aummehta",
      linkedin: "https://www.linkedin.com/in/aum-mehta-0883b5268/",
      twitter: "https://leetcode.com/u/aum281004/", 
    },
    resumeUrl: "/Aum_Mehta_Resume.pdf", 
  },
  about: {
    summary: "Backend-focused Software Engineer skilled in designing and building scalable RESTful APIs using Node.js, Express.js, TypeScript, PostgreSQL, and Prisma ORM. Experienced in secure authentication practices, relational database design, and backend performance optimization, with hands-on exposure to AI integration using the Google Gemini API. Strong foundation in Data Structures & Algorithms and object-oriented programming, with a focus on building reliable, maintainable backend systems.",
    objective: "Seeking to leverage my expertise in backend architecture and API development to build impactful, highly scalable software products while continuing to grow as a senior technical leader.",
  },
  skills: [
    {
      category: "Languages",
      icon: Code,
      items: ["JavaScript", "TypeScript", "SQL", "C++"]
    },
    {
      category: "Backend",
      icon: Server,
      items: ["Node.js", "Express.js", "NestJS", "RESTful APIs", "WebSockets", "BullMQ"]
    },
    {
      category: "Databases & ORM",
      icon: Database,
      items: ["PostgreSQL", "MongoDB", "Prisma ORM", "Redis"]
    },
    {
      category: "Frontend",
      icon: Layout,
      items: ["React", "Angular", "HTML5", "CSS3"]
    },
    {
      category: "Tools",
      icon: Terminal,
      items: ["Git", "GitHub", "Postman", "ESLint", "Prettier", "Husky", "Commitlint"]
    },
    {
      category: "Concepts",
      icon: Brain,
      items: ["Data Structures & Algorithms", "Object Oriented Programming"]
    }
  ],
  experience: [
    {
      id: 1,
      company: "Simform",
      role: "MEAN Stack Developer Intern",
      duration: "Jan 2026 - July 2026",
      description: "Engineered scalable backend services and robust REST APIs within a feature-based architecture.",
      technologies: ["Node.js", "TypeScript", "PostgreSQL", "Prisma ORM", "Express.js"],
      achievements: [
        "Engineered scalable backend services using Node.js, Express.js, TypeScript, PostgreSQL, and Prisma ORM within a modular, feature-based architecture.",
        "Designed secure RESTful APIs featuring JWT authentication, refresh token rotation, RBAC, and Zod validation, alongside robust relational database modeling.",
        "Optimized backend performance through PostgreSQL query tuning, caching strategies, and rate limiting.",
        "Practiced backend optimization patterns including a global error-handling middleware, an async-handler wrapper to eliminate repetitive try/catch across controllers, promise memoization for async call deduplication, TTL-based in-memory caching, and offloading CPU-intensive image-processing tasks to worker threads to keep the event loop responsive.",
        "Built a working understanding of Node.js runtime architecture and event-loop internals, along with PostgreSQL's MVCC-based concurrency model, to write more efficient, concurrency-aware backend code.",
        "Maintained high code quality by enforcing ESLint, Prettier, Husky, and Commitlint standards, collaborating through Git-based workflows and code reviews, and exploring NestJS architecture."
      ]
    },
    {
      id: 2,
      company: "MEGA IT",
      role: "Full Stack Web Development Intern",
      duration: "June 2024",
      description: "Delivered responsive web modules and seamless frontend-backend integration.",
      technologies: ["Node.js", "Express.js", "EJS", "HTML/CSS"],
      achievements: [
        "Delivered responsive web modules using Node.js, Express.js, EJS, HTML, and CSS.",
        "Established REST APIs enabling seamless communication between frontend and backend services.",
        "Applied secure, token-based authentication workflows, including login, registration, and session handling."
      ]
    }
  ],
  projects: [
    {
      id: 1,
      title: "GuidedLearn AI",
      description: "An AI-powered learning platform generating adaptive study roadmaps based on user goals, proficiency, and deadlines.",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
      technologies: ["TypeScript", "Node.js", "Express.js", "PostgreSQL", "Prisma ORM", "Gemini API", "Redis", "BullMQ", "WebSockets"],
      githubUrl: "https://github.com/Aummehta/GuidedLearn-AI",
      liveUrl: "https://guided-learn-ai.vercel.app",
      engineeringHighlights: [
        "Architected an AI-powered learning platform generating adaptive study roadmaps based on user goals, proficiency, and deadlines.",
        "Implemented secure REST APIs with JWT authentication, refresh token rotation, and Zod validation.",
        "Integrated Google Gemini API for roadmap generation, weekly quizzes, quiz evaluation, and weak-topic-based progress tracking.",
        "Created an AI-assisted resource recommendation engine surfacing contextual docs and videos while minimizing hallucinated links.",
        "Integrated Redis and BullMQ for robust asynchronous job processing and WebSockets for real-time data synchronization, reducing system latency by 95%."
      ]
    },
    {
      id: 2,
      title: "Doctor Appointment System",
      description: "A role-based full-stack system with dedicated Admin, Doctor, and Patient portals for seamless clinic management.",
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80",
      technologies: ["Node.js", "Express.js", "MongoDB", "React"],
      githubUrl: "https://github.com/Aummehta/Doctor-Appointment-Management-System",
      liveUrl: "https://doctor-appointment-management-syste-ten.vercel.app/",
      engineeringHighlights: [
        "Developed a role-based full-stack system with dedicated Admin, Doctor, and Patient portals.",
        "Coordinated appointment approval and doctor leave-management workflows across all three roles."
      ]
    },
    {
      id: 3,
      title: "Zoom-Main (Live Video Call)",
      description: "A full-stack video meeting application built with modern web technologies, featuring real-time communication, user authentication, and meeting management capabilities.",
      image: "https://images.unsplash.com/photo-1616469829581-73993eb86b02?auto=format&fit=crop&w=800&q=80",
      technologies: ["Node.js", "Express.js", "Socket.io", "React.js", "Context API"],
      githubUrl: "https://github.com/Aummehta/Live-Video-Call",
      engineeringHighlights: [
        "Built a real-time video meeting system enabling multiple participants to host and join conferences.",
        "Implemented real-time bidirectional event-based data synchronization utilizing WebSockets (Socket.io).",
        "Configured secure user authentication and meeting management workflows (create, schedule, manage).",
        "Structured a responsive, mobile-first frontend using React Context API for state management."
      ]
    },
    {
      id: 4,
      title: "Travel Booking System (BOOK)",
      description: "A comprehensive travel booking website providing a seamless user experience for both travelers and hotel owners, integrating essential features for hotel management and reservations.",
      image: "https://images.unsplash.com/photo-1491841550275-ad7854e35ca6?auto=format&fit=crop&w=800&q=80",
      technologies: ["Node.js", "Express.js", "MongoDB", "EJS"],
      githubUrl: "https://github.com/Aummehta/BOOK",
      engineeringHighlights: [
        "Developed comprehensive RESTful CRUD APIs to facilitate editing, deleting, creating, and fetching hotel reservations.",
        "Integrated MongoDB for data persistence, utilizing aggregation and robust schema design.",
        "Implemented client-side and server-side form validation using Express.js middleware to enhance data integrity.",
        "Rendered dynamic web pages securely using EJS (Embedded JavaScript) templating."
      ]
    }
  ],
  education: [
    {
      id: 1,
      institution: "Charotar University of Science and Technology",
      degree: "Bachelor of Technology (Information Technology)",
      duration: "2022 - 2026",
      cgpa: "9.13 / 10",
      description: "Strong foundation in Data Structures, Algorithms, and Core Computer Science principles."
    }
  ],
  certifications: [
    {
      id: 1,
      name: "MongoDB Node.js Developer Path",
      issuer: "MongoDB University",
      date: "2024",
    },
    {
      id: 2,
      name: "Web Development Bootcamp",
      issuer: "Udemy",
      date: "2024",
    },
    {
      id: 3,
      name: "Docker Training Course",
      issuer: "KodeKloud",
      date: "2024",
    },
    {
      id: 4,
      name: "Data Structures & Algorithms (Elite + Silver)",
      issuer: "NPTEL",
      date: "2023",
    },
    {
      id: 5,
      name: "Database Management System (Elite)",
      issuer: "NPTEL",
      date: "2023",
    }
  ],
  achievements: [
    "Winner - Internal Simform Hackathon (among 8 competing teams)",
    "Finalist - Meditab Hackathon (among 400+ participants)",
    "3rd Rank - College competitive programming contest"
  ]
};
