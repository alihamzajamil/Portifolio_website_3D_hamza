const author = "Ali Hamza";
const site = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "") ?? "";
const tagline = "Software Engineer & Data Analyst";

const config = {
  title: `${author} | ${tagline}`,
  description: {
    long: `${author} is a software engineer and data analyst working with the MERN stack, Python and SQL. Explore his web applications, data projects and MSc research on NHS patient feedback.`,
    short: `Web development, data analytics and machine learning projects by ${author}.`,
  },
  keywords: [
    author,
    "portfolio",
    "software engineer",
    "data analyst",
    "MERN stack",
    "Python",
    "SQL",
    "machine learning",
    "creative technologist",
    "web development",
    "3D animations",
    "interactive websites",
    "ProspectAI",
    "MarketLens",
    "Local Voice Agent",
    "QuizUp",
    "NHS Patient Feedback NLP",
    "UMT Navigator",
    "web design",
    "GSAP",
    "React",
    "Next.js",
    "Framer Motion",
  ],
  author,
  tagline,
  profile: {
    bio: "I build full-stack web applications with MongoDB, Express, React and Node.js, and use Python and SQL to analyse data. I’ve worked in software teams and with freelance clients worldwide. For my MSc dissertation, I used natural language processing and machine learning to analyse NHS patient feedback.",
    location: "United Kingdom",
    freelancePlatform: "Fiverr",
    linkedinFollowers: "2,723",
    linkedinConnections: "500+",
    skills: [
      "MERN stack",
      "Next.js",
      "Vue.js",
      "Python",
      "SQL",
      "Data analysis",
      "Machine learning",
      "AI",
    ],
    education: [
      {
        degree: "MSc Data Analytics",
        institution: "London Metropolitan University",
        period: "May 2025 – May 2026",
      },
      {
        degree: "Bachelor’s in Computer Science",
        institution: "University of Management and Technology (UMT)",
        period: "Sep 2020 – 2024",
        grade: "A",
      },
    ],
    certifications: [
      {
        title: "Software Development Internship",
        issuer: "shopterial.io",
        issued: "Dec 2023",
      },
      {
        title: "Front-End Web Developer",
        issuer: "SolutionSurface",
        issued: "Sep 2021",
      },
    ],
  },
  email: "",
  site,
  resumePath: "/Ali_Hamza_Resume.pdf",

  github: {
    repoUrl: "https://github.com/alihamzajamil/Portifolio_website_3D_hamza",
    stars: 0,
  },

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  social: {
    linkedin: "https://www.linkedin.com/in/ali-hamza-005245219",
    github: "https://github.com/alihamzajamil",
  },
};
export { config };
