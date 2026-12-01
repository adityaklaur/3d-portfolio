// Public site origin. Set NEXT_PUBLIC_SITE_URL once the site has a domain
// (e.g. https://adityaklaur.vercel.app); Vercel's production URL is used otherwise.
const site =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

const config = {
  title: "Aditya Kumar Laur | AI/ML & GenAI Engineer",
  description: {
    long: "Aditya Kumar Laur, a final-year B.Tech CSE (AI & ML) student building machine-learning and Generative AI systems. Projects include FinTrust AI, Healthcare Enterprise RAG, SpacePlanner, Halo-CME detection, an AI research assistant and EvoX-DDoS.",
    short:
      "Portfolio of Aditya Kumar Laur — AI/ML and GenAI engineer building source-grounded RAG systems, ML pipelines and data dashboards.",
  },
  keywords: [
    "Aditya Kumar Laur",
    "Aditya Laur",
    "portfolio",
    "AI engineer",
    "ML engineer",
    "GenAI engineer",
    "machine learning",
    "Retrieval-Augmented Generation",
    "RAG",
    "LangChain",
    "PyTorch",
    "FastAPI",
    "ChromaDB",
    "pgvector",
    "FinTrust AI",
    "SpacePlanner",
    "Halo CME",
    "IILM University",
  ],
  author: "Aditya Kumar Laur",
  // hero line; reused as Person.description + llms.txt summary
  tagline: "AI/ML & Generative AI Engineer",
  email: "kumaraklaur777@gmail.com",
  site,

  // Header "GitHub stars" button. Set githubRepo to this portfolio's repo name
  // once it is pushed; leave empty to hide the button.
  githubUsername: "adityaklaur",
  githubRepo: "3d-portfolio",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  // Optional profile links — leave empty to hide them everywhere.
  social: {
    github: "https://github.com/adityaklaur",
    linkedin: "https://www.linkedin.com/in/adityaklaur/",
    twitter: "",
    instagram: "",
  },
};
export { config };
