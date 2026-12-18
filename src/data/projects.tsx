import AceTernityLogo from "@/components/logos/aceternity";
import SlideShow from "@/components/slide-show";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { config } from "@/data/config";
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
  mcp: {
    title: "MCP",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">MCP</span>,
  },
  // Not in /public/assets/logos — text marks, same style as Expo / MCP.
  fastapi: {
    title: "FastAPI",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">API</span>,
  },
  langgraph: {
    title: "LangGraph",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">LG</span>,
  },
  celery: {
    title: "Celery",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Ce</span>,
  },
  sqlalchemy: {
    title: "SQLAlchemy",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">SA</span>,
  },
  streamlit: {
    title: "Streamlit",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">St</span>,
  },
  plotly: {
    title: "Plotly",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Pl</span>,
  },
  pandas: {
    title: "pandas",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">pd</span>,
  },
  sklearn: {
    title: "scikit-learn",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">sk</span>,
  },
  jupyter: {
    title: "Jupyter",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Jp</span>,
  },
  whisper: {
    title: "Whisper.cpp",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Wh</span>,
  },
  flask: {
    title: "Flask",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Fl</span>,
  },
  openai: {
    title: "OpenAI",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">AI</span>,
  },
  pytorch: {
    title: "PyTorch",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Pt</span>,
  },
  huggingface: {
    title: "Hugging Face Transformers",
    bg: "black",
    fg: "white",
    icon: <span className="text-base">🤗</span>,
  },
  chartjs: {
    title: "Chart.js",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Ch</span>,
  },
  llamacpp: {
    title: "llama.cpp / Qwen2.5",
    bg: "black",
    fg: "white",
    icon: <span className="text-base">🦙</span>,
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
    id: "prospectai",
    category: "AI sales agent",
    title: "ProspectAI",
    src: "/assets/projects-screenshots/prospectai/dashboard.png",
    screenshots: ["dashboard.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.vite,
        PROJECT_SKILLS.reactQuery,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.shadcn,
      ],
      backend: [
        PROJECT_SKILLS.python,
        PROJECT_SKILLS.fastapi,
        PROJECT_SKILLS.langgraph,
        PROJECT_SKILLS.sqlalchemy,
        PROJECT_SKILLS.postgres,
        PROJECT_SKILLS.redis,
        PROJECT_SKILLS.celery,
        PROJECT_SKILLS.docker,
      ],
    },
    live: "#",
    github: "https://github.com/alihamzajamil/AI-Sales-Intelligence-Agent---ProspectAI",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            An AI sales-intelligence agent for B2B teams, where nothing the AI
            suggests changes data until a person approves it.
          </TypographyP>
          <TypographyP className="font-mono ">
            ProspectAI scores and qualifies leads, researches prospects across
            the CRM, drafts outreach grounded in real account data, and
            proposes next steps. A FastAPI backend with async SQLAlchemy,
            PostgreSQL and pgvector serves a React 19 + TypeScript app whose
            API types are generated from the backend&apos;s OpenAPI schema.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">
            Hybrid lead scoring
          </TypographyH3>
          <p className="font-mono mb-2">
            Five deterministic criteria (industry, size, title, purchasing
            power, geography) combine with two AI rubric criteria (business
            need and product fit). Every score comes with its breakdown,
            signals, missing information and a recommended action. If the AI
            step fails, the score falls back to rules only and is labelled as
            a fallback.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/prospectai/leads.png`,
              `${BASE_PATH}/prospectai/lead-detail.png`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">
            LangGraph agent with human-in-the-loop approvals
          </TypographyH3>
          <p className="font-mono mb-2">
            A fixed LangGraph workflow, run on a Celery worker, interprets an
            objective, searches and enriches candidates, scores and ranks
            them, then proposes actions and outreach. Each step and tool call
            is traced live. Tools are allow-listed per step, and write tools
            only create approval requests. Each decision in the approval
            center runs under a row lock and lands in the audit trail.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/prospectai/approvals.png`,
              `${BASE_PATH}/prospectai/pipeline.png`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">
            Grounded outreach &amp; evaluation
          </TypographyH3>
          <p className="font-mono mb-2">
            Every personalised fact in a draft cites its source and is checked
            against the record; invented figures and leftover placeholders are
            flagged. A labelled 120-lead dataset measures precision, recall,
            F1 and calibration for each scoring strategy. JWT auth with
            rotating refresh cookies, role-based access and rate limits on AI
            spend round out the backend, with CI running unit, integration and
            Playwright end-to-end tests.
          </p>
          <SlideShow images={[`${BASE_PATH}/prospectai/evaluation.png`]} />
        </div>
      );
    },
  },
  {
    id: "marketlens",
    category: "Quant research & data science",
    title: "MarketLens",
    src: "/assets/projects-screenshots/marketlens/overview.png",
    screenshots: ["overview.png"],
    skills: {
      frontend: [PROJECT_SKILLS.streamlit, PROJECT_SKILLS.plotly],
      backend: [
        PROJECT_SKILLS.python,
        PROJECT_SKILLS.pandas,
        PROJECT_SKILLS.sklearn,
        PROJECT_SKILLS.jupyter,
      ],
    },
    live: "#",
    github: "https://github.com/alihamzajamil/marketlens-sp500",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Evidence-based research on 98 years of the S&amp;P 500, built to
            survive scrutiny.
          </TypographyP>
          <TypographyP className="font-mono ">
            MarketLens tests the claims investors repeat most (&quot;buy the
            dip&quot;, &quot;sell in May&quot;, &quot;time the market with a
            moving average&quot;) against data from 1928 to today. It ships 6
            research reports, 14 interactive charts, 40+ figures and an
            8-page Streamlit dashboard, backed by about 8,000 lines of Python
            and 208 automated tests. Every number is reproducible from an
            immutable data snapshot.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">
            Returns, crashes &amp; recoveries
          </TypographyH3>
          <p className="font-mono mb-2">
            With dividends reinvested the index returned 10.2% a year (7.0%
            after inflation) versus 6.3% on price alone. The study catalogues
            74 falls of 5% or more and 7 of 30% or more, and shows that buying
            after a dip did no better than buying on a random day across 48
            comparisons.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/marketlens/m2_growth_of_one_dollar.png`,
              `${BASE_PATH}/marketlens/m3_drawdown_price.png`,
              `${BASE_PATH}/marketlens/calendar.png`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">
            Machine learning &amp; strategy backtests
          </TypographyH3>
          <p className="font-mono mb-2">
            Walk-forward models refitted yearly could not beat a base rate at
            forecasting market direction, but volatility proved forecastable,
            with plain GARCH(1,1) beating the ML models. Fifteen
            moving-average, momentum and volatility-target rules were
            backtested against buy-and-hold; none beat its 11.0% a year once
            multiple testing was accounted for.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/marketlens/strategies.png`,
              `${BASE_PATH}/marketlens/m7_growth.png`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">
            Guarding against false discoveries
          </TypographyH3>
          <p className="font-mono mb-2">
            Benjamini-Hochberg adjusted p-values, deflated Sharpe ratios,
            block bootstrap and HAC standard errors control for luck and
            autocorrelation. Macro series from FRED, Shiller and Cboe are
            joined by publication date, and automated leakage tests guard
            against look-ahead bias.
          </p>
        </div>
      );
    },
  },
  {
    id: "voice-agent",
    category: "Local AI voice assistant",
    title: "Local Voice Agent",
    src: "/assets/projects-screenshots/voice-agent/desktop-calculator.png",
    screenshots: ["desktop-calculator.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.tailwind,
      ],
      backend: [
        PROJECT_SKILLS.python,
        PROJECT_SKILLS.fastapi,
        PROJECT_SKILLS.whisper,
        PROJECT_SKILLS.llamacpp,
        PROJECT_SKILLS.sqlalchemy,
        PROJECT_SKILLS.sqlite,
      ],
    },
    live: "#",
    github: "https://github.com/alihamzajamil/AI_Voice_Agent",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            A voice assistant that runs entirely on an Intel Mac.
          </TypographyP>
          <TypographyP className="font-mono ">
            Ask a question out loud or type it, hear the reply, and pick up
            the conversation later. After the initial downloads, speech
            recognition, response generation, tool calls and speech
            synthesis all run on the machine. A Next.js and Web Audio front
            end talks to a FastAPI server over HTTP and WebSockets.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">
            Real-time local speech pipeline
          </TypographyH3>
          <p className="font-mono mb-2">
            The browser streams mono PCM to FastAPI over a WebSocket. Silero
            VAD detects when you pause, Whisper.cpp produces a live draft
            transcript while you speak and a final one when the turn ends,
            Qwen2.5 1.5B via llama.cpp writes the reply, and Kokoro (with
            Piper as a fallback) speaks it back. Speaking during playback
            interrupts the reply.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/voice-agent/live-transcript.png`,
              `${BASE_PATH}/voice-agent/desktop-calculator.png`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">
            Memory, tools &amp; performance
          </TypographyH3>
          <p className="font-mono mb-2">
            Conversations are saved in SQLite and can be reopened from the
            sidebar, and Qwen can call a local calculator or read the
            Mac&apos;s clock. Tuning cut the median repeat turn from 3.93 s
            to 2.67 s. 66 backend tests, lint and the production build pass
            on the target Mac.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/voice-agent/saved-conversation.png`,
              `${BASE_PATH}/voice-agent/mobile-light.png`,
            ]}
          />
        </div>
      );
    },
  },
  {
    id: "quizup",
    category: "AI learning platform",
    title: "QuizUp",
    src: "/assets/projects-screenshots/quizup/quiz-builder.png",
    screenshots: ["quiz-builder.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.zustand,
      ],
      backend: [
        PROJECT_SKILLS.python,
        PROJECT_SKILLS.flask,
        PROJECT_SKILLS.openai,
        PROJECT_SKILLS.mongo,
      ],
    },
    live: "#",
    github: "https://github.com/alihamzajamil/AI-Integerated-Self-Assesment-Portal",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            An AI self-assessment portal that turns a topic or a passage into
            a practice quiz.
          </TypographyP>
          <TypographyP className="font-mono ">
            Choose the education level, language (English or Urdu), question
            format and length, then answer the generated questions in the
            browser. Signed-in learners can save attempts and review their
            answers, explanations and scores from a dashboard. Next.js 14
            serves the React and TypeScript interface, and a Flask service
            generates questions with OpenAI.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">
            Generate, answer &amp; review
          </TypographyH3>
          <p className="font-mono mb-2">
            Paste a reading passage or name a topic to get multiple-choice or
            true/false questions with an answer key and explanations. Each
            correct answer scores 10 points, saved attempts show your
            responses next to the expected answers, and the generated quiz
            can be exported as a PDF.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/quizup/quiz-builder.png`,
              `${BASE_PATH}/quizup/portal-home.jpg`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">
            Accounts, dashboards &amp; architecture
          </TypographyH3>
          <p className="font-mono mb-2">
            JWT access and refresh tokens secure learner accounts, and
            Mongoose stores attempts in MongoDB. The learner dashboard tracks
            saved quizzes and aggregate scores, while an admin analytics view
            is available to accounts with the admin role. Zustand holds user
            and quiz state on the client.
          </p>
          <SlideShow images={[`${BASE_PATH}/quizup/sign-up.png`]} />
        </div>
      );
    },
  },
  {
    id: "nhs-nlp",
    category: "NLP research",
    title: "NHS Patient Feedback NLP",
    src: "/assets/projects-screenshots/nhs-nlp/visualization-sentiment.png",
    screenshots: ["visualization-sentiment.png"],
    skills: {
      frontend: [PROJECT_SKILLS.jupyter],
      backend: [
        PROJECT_SKILLS.python,
        PROJECT_SKILLS.pandas,
        PROJECT_SKILLS.sklearn,
        PROJECT_SKILLS.pytorch,
        PROJECT_SKILLS.huggingface,
      ],
    },
    live: "#",
    github: "https://github.com/alihamzajamil/NHS-Patient-Feedback-NLP",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            My MSc Data Analytics dissertation used natural language processing
            and machine learning to classify written NHS patient feedback.
          </TypographyP>
          <p className="mt-2 text-center font-mono text-sm text-muted-foreground">
            London Metropolitan University · Feb 2026 – May 2026
          </p>
          <TypographyP className="font-mono ">
            Using 1,998 Care Opinion feedback records, the project asks two
            questions: can a model tell whether a comment is positive,
            negative or neutral, and can it assign several feedback
            categories to the same comment? Six notebooks cover exploratory
            analysis, preprocessing, classical baselines, a pretrained
            RoBERTa model, and multi-label classification with fine-tuned
            BERT.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">
            Sentiment classification
          </TypographyH3>
          <p className="font-mono mb-2">
            TF-IDF features over words and two-word phrases feed logistic
            regression, a linear SVM and multinomial Naive Bayes, compared
            against a pretrained CardiffNLP RoBERTa model. The Linear SVM
            scored best with 0.937 accuracy and 0.920 macro F1. Because 84% of
            comments are positive, macro F1 exposes how much accuracy alone
            can hide.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/nhs-nlp/sentiment-models.png`,
              `${BASE_PATH}/nhs-nlp/sentiment-distribution.png`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">
            Multi-label category prediction
          </TypographyH3>
          <p className="font-mono mb-2">
            Keeping the 29 most frequent of 51 category codes, one-vs-rest
            logistic regression over TF-IDF was compared with a fine-tuned
            bert-base-uncased model, each using a probability threshold to
            assign labels. The classical model led in the recorded runs with
            a micro F1 of 0.445.
          </p>
        </div>
      );
    },
  },
  {
    id: "umt-navigator",
    category: "Campus navigation app",
    title: "UMT Navigator",
    src: "/assets/projects-screenshots/umt-navigator/campus-home.png",
    screenshots: ["campus-home.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.js,
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.chartjs,
      ],
      backend: [],
    },
    live: "#",
    github: "https://github.com/alihamzajamil/UMT-Naviagtion",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            A React prototype that helps students, staff and visitors find
            their way around UMT Lahore.
          </TypographyP>
          <TypographyP className="font-mono ">
            UMT Navigator introduces the University of Management and
            Technology campus through public pages that lead into a dedicated
            navigator, with a separate admin area exploring how campus
            information could be managed. Built with React 18, React Router 6,
            Tailwind CSS, Chart.js and Axios.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">
            Campus pages &amp; navigator
          </TypographyH3>
          <p className="font-mono mb-2">
            The homepage, About and Features pages introduce the university and
            link to the navigator and a contact form. The navigator page
            reserves space for an interactive campus map, ready for a map
            integration with searchable destinations and directions.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/umt-navigator/campus-home.png`,
              `${BASE_PATH}/umt-navigator/navigator.png`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">Admin dashboard</TypographyH3>
          <p className="font-mono mb-2">
            The admin view renders a Chart.js chart alongside a sidebar for
            location, user and settings screens, prototyping how campus data
            could be managed.
          </p>
          <SlideShow images={[`${BASE_PATH}/umt-navigator/admin-dashboard.png`]} />
        </div>
      );
    },
  },
  {
    id: "portfolio",
    category: "Portfolio",
    title: "My Portfolio",
    src: "/assets/projects-screenshots/portfolio/landing.png",
    screenshots: ["1.png"],
    live: config.site || "#",
    github: config.github.repoUrl,
    skills: {
      frontend: [
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.motion,
      ],
      backend: [],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono ">
            My developer portfolio, with interactive 3D scenes, project
            notes, and a few things to discover along the way.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">
            Beautiful 3D Objects{" "}
          </TypographyH3>
          <p className="font-mono mb-2">
            The interactive 3D keyboard doubles as a skills list. Press a
            keycap to see the corresponding tool and a short description.
            The scene also reacts to a few familiar keyboard
            shortcuts.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/portfolio/landing.png`,
              `${BASE_PATH}/portfolio/skills.png`,
            ]}
          />
          <TypographyH3 className="my-4 ">Space Theme</TypographyH3>
          <p className="font-mono mb-2">
            The dark background and drifting particles tie the pages together.
          </p>
          <SlideShow images={[`${BASE_PATH}/portfolio/navbar.png`]} />
          <TypographyH3 className="my-4 mt-8">Projects</TypographyH3>

          <p className="font-mono mb-2">
            My AI, data science and full-stack projects with previews and tech
            stacks.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/portfolio/projects.png`,
              `${BASE_PATH}/portfolio/project.png`,
            ]}
          />
          <p className="font-mono mb-2 mt-8 text-center">
            Save a tour of the site for after you&apos;ve tried the keyboard.
          </p>
        </div>
      );
    },
  },
];
export default projects;
