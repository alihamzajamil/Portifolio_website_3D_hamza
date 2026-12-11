const author = "Ali Hamza";
const site = "https://example.com";

const config = {
  title: `${author} | AI Full Stack Developer & Data Analyst`,
  description: {
    long: `${author}, an AI full stack developer and data analyst. Projects include ProspectAI, MarketLens, Local Voice Agent, QuizUp, NHS Patient Feedback NLP and UMT Navigator.`,
    short:
      `Discover the portfolio of ${author}, an AI full stack developer and data analyst creating interactive web experiences and innovative projects.`,
  },
  keywords: [
    author,
    "portfolio",
    "AI full stack developer",
    "data analyst",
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
  // hero line; reused as Person.description + llms.txt summary
  tagline: "AI Full Stack Developer & Data Analyst",
  email: "morgan.parker@example.com",
  site,
  resumePath: "/Morgan_Parker_Resume.pdf",

  github: {
    repoUrl: "https://github.com/alihamzajamil/Portifolio_website_3D",
    stars: 1284,
  },

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  portfoliosHere: `${site}/#portfolio-directory`,
  social: {
    twitter: `${site}/#x-morgan-parker`,
    linkedin: `${site}/#linkedin-morgan-parker`,
    instagram: `${site}/#instagram-morgan-parker`,
    facebook: `${site}/#facebook-morgan-parker`,
    github: "https://github.com/alihamzajamil",
  },
};
export { config };
