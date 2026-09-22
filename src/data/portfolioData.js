export const portfolioData = {
  personalInfo: {
    name: "Saranya S",
    title: "B.Sc. Computer Science Student & Aspiring Software Developer",
    tagline: "Exploring the universe of code, one project at a time.",
    description: "Passionate about programming, web technologies, databases, and building practical software solutions.",
    aboutText: "I am Saranya S, a B.Sc. Computer Science student with an interest in software development and web technologies. I enjoy learning programming concepts, working with databases, and building practical applications. My current technical skills include Python, HTML, CSS, JavaScript, and SQL, and I am continuously expanding my knowledge through hands-on projects and learning.",
    github: "https://github.com/Saranyalakshmi01",
  },
  skills: [
    { name: "Python", description: "Programming and problem solving.", icon: "python" },
    { name: "HTML", description: "Semantic and structured web development.", icon: "html" },
    { name: "CSS", description: "Responsive design and styling.", icon: "css" },
    { name: "JavaScript", description: "Interactive web development.", icon: "javascript" },
    { name: "SQL", description: "Database queries and data management.", icon: "sql" }
  ],
  projects: [
    {
      title: "LibSpace \u2013 Digital Library Management REST API",
      category: "Backend Development / REST API",
      description: "LibSpace is a backend API project designed around authentication and digital library management. It provides user registration and login, JWT-based authentication, password hashing, and CRUD operations for book records.",
      technologies: ["Node.js", "Express.js", "MongoDB", "JWT", "bcrypt", "REST API"],
      features: [
        { name: "Authentication", description: "User registration and login functionality." },
        { name: "JWT Security", description: "JWT-based authentication for protected operations." },
        { name: "Password Security", description: "Password hashing using bcrypt." },
        { name: "Book Management", description: "CRUD operations for library book records." },
        { name: "Database", description: "MongoDB integration for storing application data." },
        { name: "API Architecture", description: "Backend REST API structure using Node.js and Express.js." }
      ],
      githubUrl: "https://github.com/Saranyalakshmi01/libspace_naan_muthalvan_project",
      liveUrl: null, // No fake live demo
      image: null
    }
  ],
  education: {
    degree: "B.Sc. Computer Science",
    college: "College Name \u2014 To Be Added",
    duration: "Duration \u2014 To Be Added",
    focus: "Software Development",
    interests: "Programming \u2022 Web Technologies \u2022 Databases"
  }
};
