export const portfolioData = {
  personalInfo: {
    name: "Saranya S",
    title: "B.Sc. Computer Science Student & Aspiring Full Stack Developer",
    tagline: "Exploring the universe of code, one project at a time.",
    description: "A Computer Science student who enjoys building creative digital experiences, exploring new technologies, and developing practical solutions through programming.",
    email: "saranyalakshmi1177@gmail.com",
    aboutText: "I am Saranya S, a final-year B.Sc. Computer Science student at Government Arts College, Kumbakonam, with a strong interest in software development and web technologies. I enjoy exploring programming concepts, learning new technologies, working with databases, and building practical applications. My goal is to grow as a Full Stack Developer by continuously improving my technical knowledge and developing creative software solutions.",
    github: "https://github.com/Saranyalakshmi01",
  },
  skills: [
    { name: "C++", description: "Programming fundamentals and problem solving.", icon: "cpp" },
    { name: "Python", description: "Programming and application development.", icon: "python" },
    { name: "Java", description: "Object-oriented programming and software development.", icon: "java" },
    { name: "SQL", description: "Database queries and data management.", icon: "sql" }
  ],
  projects: [
    {
      id: "libspace",
      title: "LibSpace – Digital Library Management REST API",
      category: "Backend Development / REST API",
      description: "A digital library management backend project developed through Naan Mudhalvan.",
      overview: "LibSpace is a backend API project for digital library management and learning core authentication and CRUD concepts.",
      objectives: ["Build a digital library backend", "Practice authenticated book management"],
      technologies: ["Node.js", "Express.js", "MongoDB", "JWT", "bcrypt"],
      features: ["User registration and login", "JWT based authentication", "Password hashing with bcrypt", "Add, view, update and delete book records"],
      learning: "The repository presents practice with backend API structure, authentication and CRUD operations.",
      githubUrl: "https://github.com/Saranyalakshmi01/libspace_naan_muthalvan_project.git",
      icon: "library",
    },
    {
      id: "servicenow-import",
      title: "Employee Data Import Using ServiceNow Import Sets and Transform Maps",
      category: "ServiceNow / Data Management",
      description: "A project demonstrating the process of importing structured employee spreadsheet data into ServiceNow using Import Sets and Transform Maps.",
      overview: "The repository describes spreadsheet data upload, mapping to required fields, transformation and storage in the appropriate ServiceNow table.",
      objectives: ["Import structured spreadsheet records", "Map source fields to destination fields"],
      technologies: ["ServiceNow", "Import Sets", "Transform Maps"],
      features: ["Employee spreadsheet import", "Import Set staging", "Source-to-target field mapping", "Transform Maps and transformed record checks"],
      learning: "The project documents a data import workflow using ServiceNow Import Sets and Transform Maps.",
      githubUrl: "https://github.com/Saranyalakshmi01/Import-Data-Using-Transform-Maps.git",
      icon: "database",
    },
    {
      id: "portfolio",
      title: "Personal Developer Portfolio Website",
      category: "Frontend Development / Web Design",
      description: "A personal portfolio website designed to showcase technical skills, projects, education and a professional profile.",
      overview: "A responsive personal portfolio experience with a space inspired visual identity and dedicated profile sections.",
      objectives: ["Present portfolio information in one place", "Create a responsive web experience"],
      technologies: ["React", "Vite", "JavaScript", "CSS"],
      features: ["Responsive portfolio sections", "Interactive navigation", "Cosmic visual styling and animations"],
      learning: "This portfolio brings together React components, styling and responsive interface work.",
      githubUrl: "https://github.com/Saranyalakshmi01/saranya-portfolio.git",
      icon: "orbit",
    }
  ],
  education: {
    degree: "B.Sc. Computer Science",
    college: "Government Arts College, Kumbakonam",
    duration: "Final-Year Student",
    focus: "Full Stack Development",
    interests: "Programming • Software Development • Technology",
    location: "Kabisthalam, Tamil Nadu, India"
  }
};
