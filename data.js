window.DATA = {
  profile: {
    name: "Anton Dimitrov",
    title: "Software Developer • Student @ FMI • Judo Athlete",
    location: "Sofia, Bulgaria",
    about:
      "Born in Philadelphia and raised in Bulgaria since 2013, I’ve dedicated myself to two main paths — software development and competitive judo. I’m currently studying Software Engineering at the Faculty of Mathematics and Informatics at Sofia University, and compete as part of the Bulgarian National Judo Team, both of which have built my discipline and competitive mindset.",
    email: "a.vdimitrov06@gmail.com",
    website: "https://antondimtrov.github.io",
    socials: {
      github: "https://github.com/AntonDimtrov",
      linkedin: "https://www.linkedin.com/in/antondimtrov",
      leetcode: "https://leetcode.com/antondimitrov",
    },
  },
  skills: {
    languages: [
      { name: "C#", logo: "./assets/icons/csharp.svg" },
      { name: "C++", logo: "./assets/icons/cpp.svg" },
      { name: "Java", logo: "./assets/icons/java.svg" },
      { name: "HTML", logo: "./assets/icons/html.svg" },
      { name: "CSS", logo: "./assets/icons/css.svg" },
      { name: "JavaScript", logo: "./assets/icons/js.svg" },
      { name: "TypeScript", logo: "./assets/icons/ts.svg" },
      { name: "SQL", logo: "./assets/icons/mysql.svg" },
      { name: "Python", logo: "./assets/icons/python.svg" },
    ],
    frontend: [
      { name: "React", logo: "./assets/icons/react.svg" },
      { name: "React Native", logo: "./assets/icons/react.svg" },
      { name: "TailwindCSS", logo: "./assets/icons/tailwind.svg" },
      { name: "UI/UX Principles", logo: "./assets/icons/figma.svg" },
    ],
    backend: [
      { name: ".NET Core", logo: "./assets/icons/dotnet.png" },
      { name: "Node.js", logo: "./assets/icons/nodejs.svg" },
      { name: "Express.js", logo: "./assets/icons/express.svg" },
    ],
    databases: [
      { name: "MySQL", logo: "./assets/icons/mysql.svg" },
      { name: "PostgreSQL", logo: "./assets/icons/postgre.svg" },
    ],
  },

  projects: [
    {
      name: "Uber Clone App (React Native)",
      desc: "Built an Uber-style app with maps, routing, auth, and payments using React Native and Supabase.",
      tags: ["React Native", "Supabase", "Maps API", "Stripe"],
      url: "https://github.com/AntonDimtrov/uber-clone",
    },
    {
      name: "Chess Console Game (C++)",
      desc: "Turn-based console chess engine showcasing OOP, inheritance, and algorithmic move logic.",
      tags: ["C++", "OOP", "Algorithms"],
      url: "https://github.com/AntonDimtrov/Chess_OOP",
    },
    {
      name: "Rei Martial Arts Tracker",
      desc: "Full-stack gym management app for logging training sessions, attendance, and progress.",
      tags: [".NET Core", "C#", "React", "TS", "PostgreSQL"],
      url: "https://github.com/AntonDimtrov/rei-martial-arts-tracker",
    },
  ],

  education: [
    {
      school: "PMG 'Acad. Boyan Petkanchin'",
      degree: "Informatics and Mathematics",
      years: "2016–2024",
      url: "https://pmg-haskovo.org",
      note: "Graduated as Student of the Year in the field of Informatics.",
    },
    {
      school: "Sofia University (FMI)",
      degree: "BSc • Software Engineering",
      years: "2024–Present",
      url: "https://www.fmi.uni-sofia.bg/en",
    },
  ],
  experience: [
    {
      title: "Software Development Intern",
      company: "Fourth",
      years: "Summer 2023",
      location: "Sofia, Bulgaria",
      desc: [
        "Developed a full-stack C# / React web app for managing EVs and charging stations.",
        "Built RESTful APIs, tested with Postman, and connected to a SQL database.",
        "Created internal NuGet packages for shared logic and integrated Google Maps API.",
        "Documented APIs with Swagger, followed MVC architecture, and participated in Agile team practices.",
        "Gained practical experience in full-stack development, teamwork, and version control.",
      ],
      url: "https://www.fourth.com",
    },
    {
      title: "Professional Qualification — IT Career (Application Programmer)",
      company: "High School Program",
      years: "2021–2024",
      desc: [
        "Built full-stack web apps in C#/.NET using MVC and Razor Pages.",
        "Developed SQL databases and integrated them via ADO.NET and Entity Framework.",
        "Created responsive web interfaces using HTML, CSS, and JavaScript.",
        "Explored functional programming concepts in Haskell for algorithmic problem solving.",
        "Practiced clean code, debugging, and unit testing across all projects.",
      ],
    },
  ],

  hobbies: [
    {
      name: "Judo",
      desc: "A big part of my life for over 13 years, the sport has taught me discipline, resilience, and focus.",
    },
    {
      name: "Kitesurfing & Skiing",
      desc: "My seasonal sports of choice.",
    },
    {
      name: "Reading & Self-Improvement",
      desc: "I read books on performance, psychology, leadership, sports and finance.",
    },
    {
      name: "Hiking",
      desc: "Spending time in nature helps me unwind and think clearly.",
    },
  ],
  languages: [
    {
      name: "English",
      level: "C2 (Proficient)",
    },
    {
      name: "Bulgarian",
      level: "Native",
    },
    {
      name: "Spanish",
      level: "A2 (Basic)",
    },
  ],
  certifications: [
    {
      name: "Cambridge English C2 Proficiency (CPE)",
      year: "2024",
    },
    {
      name: "Codecademy — Front-End Developer Career Path",
      year: "2024",
    },
  ],
  commands: [
    "help",
    "about",
    "skills",
    "projects",
    "education",
    "experience",
    "hobbies",
    "contact",
    "links",
    "languages",
    "certs",
    "clear",
    "theme",
    "date",
    "echo",
    "open",
    "history",
    "sudo",
  ],
};
