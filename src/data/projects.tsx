import AceTernityLogo from "@/components/logos/aceternity";
import SlideShow from "@/components/slide-show";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight, ExternalLink, Link2, MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";
const BASE_PATH = "/assets/projects-screenshots";

// Renders a brand SVG from /public as a monochrome glyph that inherits the
// surrounding text color (the skill dock styles every icon via currentColor),
// so full-color marks like Mistral flatten to match the rest of the set.
const MaskIcon = ({ src, title }: { src: string; title?: string }) => (
  <span
    role="img"
    aria-label={title}
    className="block bg-current"
    style={{
      width: "1em",
      height: "1em",
      WebkitMaskImage: `url(${src})`,
      maskImage: `url(${src})`,
      WebkitMaskRepeat: "no-repeat",
      maskRepeat: "no-repeat",
      WebkitMaskPosition: "center",
      maskPosition: "center",
      WebkitMaskSize: "contain",
      maskSize: "contain",
    }}
  />
);

const ProjectsLinks = ({ live, repo }: { live?: string; repo?: string }) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      {live && live !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={live}
        >
          <Button variant={"default"} size={"sm"}>
            Visit Website
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
      {repo && repo !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={repo}
        >
          <Button variant={"default"} size={"sm"}>
            Github
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};
// Brand chips sourced from thesvg CLI mono SVGs in /public/assets/logos,
// rendered via MaskIcon so each one inherits the dock's currentColor.
const brand = (title: string, file: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <MaskIcon src={`/assets/logos/${file}`} title={title} />,
});
const PROJECT_SKILLS = {
  next: brand("Next.js", "nextdotjs-mono.svg"),
  chakra: brand("Chakra UI", "chakra-ui-mono.svg"),
  node: brand("Node.js", "nodedotjs-mono.svg"),
  python: brand("Python", "python-mono.svg"),
  prisma: brand("Prisma", "prisma-mono.svg"),
  postgres: brand("PostgreSQL", "postgresql-mono.svg"),
  mongo: brand("MongoDB", "mongodb-mono.svg"),
  express: brand("Express", "express-mono.svg"),
  reactQuery: brand("React Query", "react-query-mono.svg"),
  shadcn: brand("shadcn/ui", "shadcn-ui-mono.svg"),
  // Not in the thesvg registry — keep the existing custom logo.
  aceternity: {
    title: "Aceternity",
    bg: "black",
    fg: "white",
    icon: <AceTernityLogo />,
  },
  tailwind: brand("Tailwind", "tailwind-css-mono.svg"),
  docker: brand("Docker", "docker-mono.svg"),
  // Not in the thesvg registry — keep the text mark.
  yjs: {
    title: "Y.js",
    bg: "black",
    fg: "white",
    icon: (
      <span>
        <strong>Y</strong>js
      </span>
    ),
  },
  firebase: brand("Firebase", "firebase-mono.svg"),
  sockerio: brand("Socket.io", "socketdotio-mono.svg"),
  js: brand("JavaScript", "javascript-mono.svg"),
  ts: brand("TypeScript", "typescript-mono.svg"),
  vue: brand("Vue.js", "vuedotjs-mono.svg"),
  react: brand("React.js", "react-mono.svg"),
  sanity: brand("Sanity", "sanity-mono.svg"),
  gsap: brand("GSAP", "gsap-mono.svg"),
  motion: brand("Motion", "motion.svg"),
  supabase: brand("Supabase", "supabase-mono.svg"),
  trpc: brand("tRPC", "trpc-mono.svg"),
  drizzle: brand("Drizzle ORM", "drizzle-mono.svg"),
  hono: brand("Hono", "hono-mono.svg"),
  redis: brand("Redis / BullMQ", "redis-mono.svg"),
  cloudflare: brand("Cloudflare", "cloudflare-mono.svg"),
  // React Native reuses the React mark.
  reactNative: brand("React Native", "react-mono.svg"),
  betterAuth: brand("Better Auth", "better-auth-mono.svg"),
  // Not in the thesvg registry — keep the text marks.
  zustand: {
    title: "Zustand",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Zu</span>,
  },
  partykit: {
    title: "PartyKit",
    bg: "black",
    fg: "white",
    icon: <span className="text-base">🎈</span>,
  },
  hocuspocus: {
    title: "Hocuspocus",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Hp</span>,
  },
  // React Flow ships under the xyflow brand.
  reactFlow: brand("React Flow", "xyflow-mono.svg"),
  codemirror: brand("CodeMirror", "codemirror-mono.svg"),
  // "Satori / sharp" — uses the sharp mark.
  satori: brand("Satori / sharp", "sharp-mono.svg"),
  turborepo: brand("Turborepo", "turborepo-mono.svg"),
  // Vercel AI SDK uses the Vercel mark.
  aiSDK: brand("Vercel AI SDK", "vercel-mono.svg"),
  anthropic: brand("Anthropic Claude", "anthropic-mono.svg"),
  mistral: brand("Mistral AI", "mistral-ai-mono.svg"),
  electron: brand("Electron", "electron-mono.svg"),
  vite: brand("Vite", "vite-mono.svg"),
  astro: brand("Astro", "astro-mono.svg"),
  sqlite: brand("SQLite", "sqlite-mono.svg"),
  ffmpeg: brand("FFmpeg", "ffmpeg-mono.svg"),
  ollama: brand("Ollama", "ollama-mono.svg"),
  // Not in the thesvg registry — keep the text mark.
  nextIntl: {
    title: "next-intl",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">i18n</span>,
  },
  // Not in the thesvg registry — keep the text marks.
  expo: {
    title: "Expo",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Expo</span>,
  },
  // ---- ML / GenAI stack (Simple Icons mono SVGs in /public/assets/logos) ----
  fastapi: brand("FastAPI", "fastapi-mono.svg"),
  flask: brand("Flask", "flask-mono.svg"),
  langchain: brand("LangChain", "langchain-mono.svg"),
  huggingface: brand("Hugging Face", "huggingface-mono.svg"),
  pytorch: brand("PyTorch", "pytorch-mono.svg"),
  sklearn: brand("Scikit-learn", "scikitlearn-mono.svg"),
  pandas: brand("Pandas", "pandas-mono.svg"),
  numpy: brand("NumPy", "numpy-mono.svg"),
  jupyter: brand("Jupyter", "jupyter-mono.svg"),
  streamlit: brand("Streamlit", "streamlit-mono.svg"),
  plotly: brand("Plotly / Dash", "plotly-mono.svg"),
  gemini: brand("Gemini", "googlegemini-mono.svg"),
  openai: brand("OpenAI", "openai-mono.svg"),
  railway: brand("Railway", "railway-mono.svg"),
  render: brand("Render", "render-mono.svg"),
  vercel: brand("Vercel", "vercel-mono.svg"),
  threejs: brand("Three.js", "threedotjs-mono.svg"),
  chroma: { title: "ChromaDB", bg: "black", fg: "white", icon: <span className="text-xs font-bold">Chr</span> },
  groq: { title: "Groq", bg: "black", fg: "white", icon: <span className="text-xs font-bold">Groq</span> },
  pgvector: { title: "pgvector", bg: "black", fg: "white", icon: <span className="text-xs font-bold">pgv</span> },
  sgp4: { title: "SGP4 / Astropy", bg: "black", fg: "white", icon: <span className="text-base">🛰️</span> },
  xgboost: { title: "XGBoost", bg: "black", fg: "white", icon: <span className="text-xs font-bold">XGB</span> },
  shap: { title: "SHAP", bg: "black", fg: "white", icon: <span className="text-xs font-bold">SHAP</span> },
  sqlmodel: { title: "SQLModel / SQLite", bg: "black", fg: "white", icon: <span className="text-xs font-bold">SQL</span> },
  recharts: { title: "Recharts", bg: "black", fg: "white", icon: <span className="text-xs font-bold">Rc</span> },
  mcp: {
    title: "MCP",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">MCP</span>,
  },
};
export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live: string;
};
const projects: Project[] = [
  {
    id: "fintrust",
    category: "GenAI · RAG assistant",
    title: "FinTrust AI",
    src: "/assets/projects-screenshots/fintrust/landing.jpg",
    screenshots: ["landing.jpg"],
    skills: {
      frontend: [PROJECT_SKILLS.ts, PROJECT_SKILLS.react, PROJECT_SKILLS.vite, PROJECT_SKILLS.vercel],
      backend: [
        PROJECT_SKILLS.python,
        PROJECT_SKILLS.fastapi,
        PROJECT_SKILLS.chroma,
        PROJECT_SKILLS.huggingface,
        PROJECT_SKILLS.groq,
        PROJECT_SKILLS.gemini,
        PROJECT_SKILLS.supabase,
        PROJECT_SKILLS.docker,
      ],
    },
    live: "https://fintrustai.vercel.app",
    github: "https://github.com/adityaklaur/fintrust_ai",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Source-grounded answers for Indian banking, UPI and payment grievances.
          </TypographyP>
          <TypographyP className="font-mono ">
            A full-stack Retrieval-Augmented Generation copilot (FastAPI + React +
            TypeScript) that answers banking, UPI and payments grievance questions
            with cited sources, a complaint category, a risk level, an evidence
            checklist and the right escalation route — and refuses when the
            evidence isn&apos;t there. It is a human-reviewable draft, never final
            legal or financial advice.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">Corpus &amp; retrieval</TypographyH3>
          <p className="font-mono mb-2">
            Curated a 200+ file corpus of RBI, NPCI and bank policy documents and
            built a metadata-tagged ingestion pipeline that indexes 550 chunks into
            ChromaDB with MiniLM sentence embeddings, retrieving the top-8 passages
            per query.
          </p>
          <SlideShow images={[`${BASE_PATH}/fintrust/answer.jpg`, `${BASE_PATH}/fintrust/evidence.jpg`]} />

          <TypographyH3 className="my-4 mt-8">Measured, not guessed</TypographyH3>
          <p className="font-mono mb-2">
            An evaluation harness over a 32-question golden set: <strong>92.6%</strong>{" "}
            source-hit rate (the expected regulatory source was retrieved),{" "}
            <strong>100%</strong> citation coverage on answerable queries and{" "}
            <strong>100%</strong> correct refusals on requests for advice.
          </p>

          <TypographyH3 className="my-4 mt-8">Beyond retrieval</TypographyH3>
          <p className="font-mono mb-2">
            A 16-category complaint classifier, risk scoring, evidence checklists
            and escalation routing (bank → RBI Ombudsman → NPCI) on top of the
            retrieved context. Groq, Gemini and OpenAI are interchangeable, with an
            offline extractive fallback so it still answers with no API key.
            Supabase handles auth and audit logging; deployed with Docker on Render
            and Vercel.
          </p>
        </div>
      );
    },
  },
  {
    id: "healthcare-rag",
    category: "Enterprise RAG · access control",
    title: "Healthcare RAG",
    src: "/assets/projects-screenshots/healthcare-rag/landing.jpg",
    screenshots: ["landing.jpg"],
    skills: {
      frontend: [PROJECT_SKILLS.streamlit],
      backend: [
        PROJECT_SKILLS.python,
        PROJECT_SKILLS.postgres,
        PROJECT_SKILLS.pgvector,
        PROJECT_SKILLS.huggingface,
        PROJECT_SKILLS.docker,
      ],
    },
    // Re-enable once the demo is back up (demo currently shows a DB connection error (check DATABASE_URL secret)):
    // live: "https://healthcare-rag-adityaklaur.streamlit.app",
    live: "#",
    github: "https://github.com/adityaklaur/healthcare-rag",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Retrieval is not permission to answer.
          </TypographyP>
          <TypographyP className="font-mono ">
            A safe, auditable clinical Q&amp;A prototype. Every question passes
            through query understanding, hybrid search, access control, a
            Clinical Evidence Trust Engine and an output guard before anything is
            shown — and every decision lands in an append-only audit log.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">One database does the security</TypographyH3>
          <p className="font-mono mb-2">
            Documents, chunks, embeddings, roles, audit log and evaluation results
            live in PostgreSQL + pgvector. Corpus-wide vector, full-text and
            exact-code search are fused with Reciprocal Rank Fusion, and row-level
            security means a role only ever receives chunks it is allowed to see —
            restricted text never leaves retrieval.
          </p>

          <TypographyH3 className="my-4 mt-8">Five possible decisions</TypographyH3>
          <p className="font-mono mb-2">
            Deterministic trust rules and an evidence sufficiency/conflict judge
            pick exactly one outcome with fixed precedence: ANSWER,
            ANSWER_WITH_WARNING, CONFLICT, REFUSE or RESTRICTED. Grounded
            generation only runs when the evidence earns it, with PHI safeguards
            on ingestion and output. Hackathon prototype on synthetic questions —
            not a medical device.
          </p>
        </div>
      );
    },
  },
  {
    id: "spaceplanner",
    category: "Orbital mechanics console",
    title: "SpacePlanner",
    src: "/assets/projects-screenshots/spaceplanner/landing.jpg",
    screenshots: ["landing.jpg"],
    skills: {
      frontend: [PROJECT_SKILLS.react, PROJECT_SKILLS.ts, PROJECT_SKILLS.threejs, PROJECT_SKILLS.vite],
      backend: [PROJECT_SKILLS.python, PROJECT_SKILLS.sgp4, PROJECT_SKILLS.numpy, PROJECT_SKILLS.flask, PROJECT_SKILLS.docker, PROJECT_SKILLS.vercel],
    },
    live: "https://spaceplanner-two.vercel.app",
    github: "https://github.com/adityaklaur/spaceplanner",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Mission control for satellite conjunction screening.
          </TypographyP>
          <TypographyP className="font-mono ">
            Pulls live CelesTrak TLEs, propagates satellites with the SGP4 orbital
            model and screens every pair for close approaches — visualised on a
            real-time 3D globe with day/night lighting, ground tracks and a
            playback timeline.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">Real-time 3D globe</TypographyH3>
          <p className="font-mono mb-2">
            A React + Three.js console renders Earth with NASA imagery, city lights
            on the night side and an atmosphere glow, rotated by sidereal time and
            lit by the true sun position. Orbits leave fading trails; a ground-track
            map shows the live day/night terminator, and a timeline plays the
            screening window at up to 1200× with markers at every close approach.
          </p>

          <TypographyH3 className="my-4 mt-8">Closest-approach screening</TypographyH3>
          <p className="font-mono mb-2">
            Vectorized SGP4 samples every pair on a 30 s grid, then re-propagates the
            best candidates at 1 s resolution to pin down miss distance, time of
            closest approach and relative speed. Docked modules (such as the ISS
            segments, which share one orbit) are recognised and kept out of the
            alerts. Users can pick any of 12 CelesTrak groups or paste their own TLEs.
          </p>

          <TypographyH3 className="my-4 mt-8">Explainable decisions</TypographyH3>
          <p className="font-mono mb-2">
            A transparent decision engine ranks conjunctions into P1–P4 priorities
            (WATCH / MONITOR / PREPARE / ESCALATE) from miss distance, lead time and
            relative speed, with first-order Δv avoidance estimates and a range-vs-time
            chart for each pair. Containerised with Docker, deployed on Vercel and
            covered by unit, API and browser tests. Educational screening
            estimates — not operational collision-probability analysis.
          </p>
        </div>
      );
    },
  },
  {
    id: "halo-cme",
    category: "Research · space weather",
    title: "Halo-CME Detection",
    src: "/assets/projects-screenshots/halo-cme/landing.jpg",
    screenshots: ["landing.jpg"],
    skills: {
      frontend: [PROJECT_SKILLS.streamlit, PROJECT_SKILLS.plotly],
      backend: [PROJECT_SKILLS.python, PROJECT_SKILLS.pandas, PROJECT_SKILLS.numpy, PROJECT_SKILLS.sklearn],
    },
    live: "https://halocme-adityal1.streamlit.app",
    github: "https://github.com/adityaklaur/halo_cme",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Detecting solar-wind disturbances in real Aditya-L1 data.
          </TypographyP>
          <TypographyP className="font-mono ">
            An ongoing research prototype for detecting and labelling halo
            coronal mass ejections and other solar-wind disturbances from Aditya-L1
            ASPEX/SWIS particle spectra and magnetometer data, with NASA OMNI kept
            as separately labelled reference context.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">Signal pipeline</TypographyH3>
          <p className="font-mono mb-2">
            Reads Level-2 SWIS CDF files, aligns two instrument planes on a common
            log-energy grid and measures how the spectra diverge (Jensen–Shannon,
            Hellinger, Wasserstein). A calibrated quiet-period baseline feeds a
            rule-based state machine — NORMAL → WATCH → ALERT → ICME CANDIDATE —
            that only escalates after a persistent change point.
          </p>

          <TypographyH3 className="my-4 mt-8">Leak-free evaluation</TypographyH3>
          <p className="font-mono mb-2">
            Events from five independent source intervals are registered with
            traceable ground truth. Logistic Regression, Random Forest and
            Histogram Gradient Boosting baselines are compared with
            leave-one-interval-out evaluation, so windows from one event can never
            leak into another&apos;s test set.
          </p>
        </div>
      );
    },
  },
  {
    id: "evox-ddos",
    category: "ML reliability research",
    title: "EvoX-DDoS",
    src: "/assets/projects-screenshots/evox-ddos/landing.png",
    screenshots: ["landing.png"],
    skills: {
      frontend: [PROJECT_SKILLS.ts, PROJECT_SKILLS.react, PROJECT_SKILLS.recharts, PROJECT_SKILLS.streamlit],
      backend: [
        PROJECT_SKILLS.python,
        PROJECT_SKILLS.xgboost,
        PROJECT_SKILLS.shap,
        PROJECT_SKILLS.sklearn,
        PROJECT_SKILLS.pandas,
        PROJECT_SKILLS.fastapi,
      ],
    },
    live: "#",
    github: "https://github.com/adityaklaur/EvoX-DDoS",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Can a DDoS detector tell when it shouldn&apos;t be trusted?
          </TypographyP>
          <TypographyP className="font-mono ">
            A reproducible research prototype on CIC-DDoS2019 and CICIoT2023 that
            pairs an XGBoost classifier with split-conformal uncertainty, kNN
            novelty scoring, exact TreeSHAP explanations and CCRED — a
            class-conditional residual-explanation drift monitor — fused into
            calibrated per-window alerts.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">Honest results</TypographyH3>
          <p className="font-mono mb-2">
            The study reports its negative findings: a 100% IoT accuracy collapses
            to 93.5% after removing two aggregate fields (a leakage signal), and
            conformal coverage falls to ~48% on unseen attack families against a
            90% target. Nine monitoring baselines are compared under a common alarm
            budget, backed by 48 automated tests.
          </p>
          <SlideShow images={[`${BASE_PATH}/evox-ddos/classification.png`, `${BASE_PATH}/evox-ddos/drift.png`]} />

          <TypographyH3 className="my-4 mt-8">Web console</TypographyH3>
          <p className="font-mono mb-2">
            A React + Recharts console over a FastAPI backend: 11 views covering
            classification, conformal uncertainty, novelty, SHAP, drift, alerts,
            run comparison and CSV scoring with the saved models — tested
            end-to-end in a headless browser across every run and scenario.
          </p>
          <SlideShow images={[`${BASE_PATH}/evox-ddos/predict.png`]} />
        </div>
      );
    },
  },
  {
    id: "rag-research",
    category: "RAG · document Q&A",
    title: "AI Research Assistant",
    src: "/assets/projects-screenshots/rag-research/landing.jpg",
    screenshots: ["landing.jpg"],
    skills: {
      frontend: [PROJECT_SKILLS.js],
      backend: [
        PROJECT_SKILLS.python,
        PROJECT_SKILLS.fastapi,
        PROJECT_SKILLS.chroma,
        PROJECT_SKILLS.gemini,
        PROJECT_SKILLS.docker,
        PROJECT_SKILLS.railway,
      ],
    },
    // Re-enable once the demo is back up (Railway deployment currently returns 404):
    // live: "https://rag-research-assistant-production-8987.up.railway.app/",
    live: "#",
    github: "https://github.com/adityaklaur/rag-research-assistant",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Upload papers, ask questions, get grounded answers.
          </TypographyP>
          <TypographyP className="font-mono ">
            A single-service RAG app: upload PDFs or text files, and FastAPI
            chunks and embeds them with Gemini (gemini-embedding-001, task-typed
            768-d vectors) into ChromaDB, then answers questions with sources and
            bounded chat memory.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Built to deploy</TypographyH3>
          <p className="font-mono mb-2">
            Re-uploading a file replaces its chunks instead of duplicating them,
            uploads are size- and type-validated, documents can be removed from the
            index, and a health endpoint reports dependency status. Ships with
            Docker, Docker Compose and Railway/Render configs.
          </p>
        </div>
      );
    },
  },
  {
    id: "supportdesk",
    category: "Full-stack web app",
    title: "SupportDesk",
    src: "/assets/projects-screenshots/supportdesk/landing.jpg",
    screenshots: ["landing.jpg"],
    skills: {
      frontend: [PROJECT_SKILLS.ts, PROJECT_SKILLS.react, PROJECT_SKILLS.vite],
      backend: [PROJECT_SKILLS.python, PROJECT_SKILLS.fastapi, PROJECT_SKILLS.sqlmodel],
    },
    live: "https://supportdesk-rouge.vercel.app/",
    github: "https://github.com/adityaklaur/support-desk-system",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            A support-ticket workspace, end to end.
          </TypographyP>
          <TypographyP className="font-mono ">
            Agents create and update tickets, assign owners, reply or add internal
            notes, search and filter queues, and review a full activity timeline —
            with a dashboard summarising the whole lifecycle.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Architecture</TypographyH3>
          <p className="font-mono mb-2">
            A three-tier React + TypeScript + Vite frontend over a FastAPI +
            SQLModel + SQLite backend, with Pydantic validation and a service layer
            that commits ticket changes and their history records in the same
            transaction. Covered by an isolated pytest suite.
          </p>
        </div>
      );
    },
  },
];
export default projects;
