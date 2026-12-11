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
    id: "cartdeck",
    category: "Commerce platform",
    title: "CartDeck",
    src: "/assets/projects-screenshots/cartdeck/landing.png",
    screenshots: ["landing.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.reactNative,
        PROJECT_SKILLS.tailwind,
      ],
      backend: [
        PROJECT_SKILLS.hono,
        PROJECT_SKILLS.trpc,
        PROJECT_SKILLS.drizzle,
        PROJECT_SKILLS.postgres,
        PROJECT_SKILLS.redis,
        PROJECT_SKILLS.betterAuth,
        PROJECT_SKILLS.cloudflare,
        PROJECT_SKILLS.docker,
      ],
    },
    live: `${config.site}/#cartdeck`,
    // Private repo (commercial product) — intentionally no public source link
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            A multi-tenant commerce platform for small shops, built as a
            full-stack demo.
          </TypographyP>
          <TypographyP className="font-mono ">
            A pnpm/Turborepo monorepo with 5 applications and 9 shared packages:
            a merchant dashboard, customer storefront, catalog API, and React
            Native apps for shoppers and checkout staff. A 42-table
            Drizzle/Postgres schema and 26 tRPC routers share types across the
            applications. The sample catalog covers 4 store types: retail,
            takeaway, local pickup, and downloads.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">Payments &amp; reliability</TypographyH3>
          <p className="font-mono mb-2">
            A sandbox payment provider issues store tokens cached in Redis.
            Orders, refunds, and checkout sessions use idempotency keys so
            refreshes and repeated test webhooks leave the same result. A
            BullMQ/Redis queue retries notification and order jobs up to 4
            times with backoff, while a sample event log lets merchants review
            and replay failed jobs.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/cartdeck/orders.png`,
              `${BASE_PATH}/cartdeck/login.png`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">AI storefront generation</TypographyH3>
          <p className="font-mono mb-2">
            <em>In progress.</em> A generator uses a sample product catalog and
            a style brief to draft storefront sections in an isolated
            container. Type checking and linting run before a queued preview
            deploys to a Cloudflare Worker. A preview health check can send the
            store back to its previous theme.
          </p>

          <TypographyH3 className="my-4 mt-8">Domain modeling &amp; breadth</TypographyH3>
          <p className="font-mono mb-2">
            A typed event bus and per-store plugins share the same order flow
            across 4 sample stores. The merchant dashboard includes a theme
            builder, reports, inventory, discounts, and a cart recovery queue.
            Clerk, a sample assistant, answers questions from seeded store
            records. The checkout app previews printed receipts and supports
            barcode entry and local printer discovery.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/cartdeck/storefront.png`,
              `${BASE_PATH}/cartdeck/themes.png`,
            ]}
          />
        </div>
      );
    },
  },
  {
    id: "notivo",
    category: "Local-first desktop app",
    title: "notivo",
    src: "/assets/projects-screenshots/notivo/landing.webp",
    screenshots: ["landing.webp"],
    skills: {
      frontend: [
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.electron,
        PROJECT_SKILLS.vite,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.astro,
      ],
      backend: [
        PROJECT_SKILLS.node,
        PROJECT_SKILLS.sqlite,
        PROJECT_SKILLS.drizzle,
        PROJECT_SKILLS.ffmpeg,
        PROJECT_SKILLS.aiSDK,
        PROJECT_SKILLS.ollama,
        PROJECT_SKILLS.cloudflare,
      ],
    },
    live: `${config.site}/#notivo`,
    github: `${config.site}/#github-notivo`,
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            A private meeting archive — &quot;your notes stay on your desk.&quot;
          </TypographyP>
          <TypographyP className="font-mono ">
            A desktop demo watches a folder of practice recordings and creates
            searchable transcripts with a side-by-side video player. Speaker
            labels, search, and transcripts are stored on the device. The
            Electron, React 19, and TypeScript app has sample builds for Linux
            x64 and Apple Silicon, with a $59 one-time license shown in the
            mock checkout.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">
            Drop a file, get a transcript
          </TypographyH3>
          <p className="font-mono mb-2">
            New sample recordings move through a saved queue: discover, probe,
            extract audio, detect speech, transcribe, label speakers, merge,
            and index. An interrupted job picks up from the last completed
            stage. Whisper runs in a utility process on Vulkan or Metal and
            saves roughly 25-second chunks to SQLite as they finish. Speaker
            labels use a local diarization model with a CPU fallback, and
            users can edit speaker names across the sample library.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/notivo/transcript.png`,
              `${BASE_PATH}/notivo/library.png`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">
            Search every word, land on the exact second
          </TypographyH3>
          <p className="font-mono mb-2">
            SQLite FTS5 searches practice transcripts, summaries, and notes
            and opens a recording at the matching time. A command palette
            jumps between recordings, speaker bands mark the timeline, and
            glossary rules correct terms across a transcript. Exports include
            TXT, JSON, SRT, and VTT, with a Markdown copy for notes.
          </p>

          <TypographyH3 className="my-4 mt-8">
            Optional AI with timestamp citations
          </TypographyH3>
          <p className="font-mono mb-2">
            Overviews and chat threads can use a local Ollama or LM Studio
            connection or a configurable provider. The demo sends selected
            text with segment IDs, resolves valid citations to timestamps,
            and omits references that cannot be found in the recording. A
            preview panel lists the transcript excerpts before sending. The
            playback files stay in the local library.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/notivo/overview.png`,
              `${BASE_PATH}/notivo/ai-connection.png`,
            ]}
          />
        </div>
      );
    },
  },
  {
    id: "codinggeese",
    category: "Real-time coding platform",
    title: "Coding Geese",
    src: "/assets/projects-screenshots/codinggeese/landing.png",
    screenshots: ["landing.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.codemirror,
        PROJECT_SKILLS.reactFlow,
      ],
      backend: [
        PROJECT_SKILLS.node,
        PROJECT_SKILLS.trpc,
        PROJECT_SKILLS.drizzle,
        PROJECT_SKILLS.postgres,
        PROJECT_SKILLS.yjs,
        PROJECT_SKILLS.hocuspocus,
        PROJECT_SKILLS.betterAuth,
        PROJECT_SKILLS.docker,
      ],
    },
    live: `${config.site}/#coding-geese`,
    github: `${config.site}/#github-coding-geese`,
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            A coding practice demo with a multi-language judge, a shared
            editor, and a system design simulation.
          </TypographyP>
          <TypographyP className="font-mono ">
            Coding Geese is a sample real-time coding platform with 2 apps
            and 6 shared packages in a TypeScript Turborepo workspace. Next.js
            and React serve the web UI, tRPC handles typed requests, and
            Drizzle stores practice submissions in a 16-table PostgreSQL
            schema. A separate Node service manages collaboration rooms.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">
            Goslings — real-time collaborative editor
          </TypographyH3>
          <p className="font-mono mb-2">
            A shared Y.js editor syncs over a Hocuspocus WebSocket service.
            It shows peer cursors and stores document snapshots in Postgres.
            The seeded rooms include owners, editors, and read-only viewers,
            with membership checked by the server for each connection.
            Participants can fork a room, review a saved revision, send a
            message, and open a preview that refreshes once per minute.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/codinggeese/goslings-editor.png`,
              `${BASE_PATH}/codinggeese/goslings.png`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">
            CG Judge — sample code execution engine
          </TypographyH3>
          <p className="font-mono mb-2">
            A practice judge offers 8 languages, including Python, JavaScript,
            and Rust. Each language has a test wrapper that parses typed
            inputs, compares results, and limits feedback for hidden cases.
            The demo queues a submission, polls for its verdict, and stores
            the score once. Sample statistics use a rolling set of past
            submissions to show the runtime percentile.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/codinggeese/problems.png`,
              `${BASE_PATH}/codinggeese/problem.png`,
              `${BASE_PATH}/codinggeese/machine-coding.png`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">
            System Design — simulation game
          </TypographyH3>
          <p className="font-mono mb-2">
            Assemble a network from 14 building blocks on a React Flow
            canvas and run simulated requests through it. The TypeScript
            engine models capacity, latency, warm caches, and single points
            of failure. Eight example levels award up to 3 stars across
            reliability, performance, and efficiency. Reference diagrams
            exercise each level with several traffic patterns.
          </p>
          <SlideShow images={[`${BASE_PATH}/codinggeese/sysdesign.png`]} />
        </div>
      );
    },
  },
  {
    id: "quizblox",
    category: "Real-time quiz platform",
    title: "QuizBlox",
    src: "/assets/projects-screenshots/quizblox/landing.png",
    screenshots: ["landing.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.motion,
      ],
      backend: [
        PROJECT_SKILLS.trpc,
        PROJECT_SKILLS.partykit,
        PROJECT_SKILLS.drizzle,
        PROJECT_SKILLS.postgres,
        PROJECT_SKILLS.betterAuth,
        PROJECT_SKILLS.cloudflare,
        PROJECT_SKILLS.docker,
      ],
    },
    live: `${config.site}/#quizblox`,
    // Private repo (commercial product) — intentionally no public source link
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            A live quiz and audience engagement platform for sample events
            and classrooms.
          </TypographyP>
          <TypographyP className="font-mono ">
            Hosts write questions or start from a generated draft and run a
            shared quiz. Players join a sample room with a PIN or QR code
            and see scores update as the host advances. Example organizations
            can try self-paced quizzes, team rounds, reports, billing screens,
            and custom branding. The demo spans about 36K lines of TypeScript
            across 210 files.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">
            Server-authoritative game engine
          </TypographyH3>
          <p className="font-mono mb-2">
            PartyKit keeps a state machine in each room and sends updates
            over WebSockets. The server owns the timer and scores answers by
            speed and streak, then ranks ties consistently. Team rounds use
            the same message protocol as solo rooms. Returning players receive
            a snapshot of the current round, and correct answers appear when
            the host closes the question.
          </p>
          <SlideShow images={[`${BASE_PATH}/quizblox/dashboard.png`]} />

          <TypographyH3 className="my-4 mt-8">
            Edge-to-DB security boundary &amp; AI authoring
          </TypographyH3>
          <p className="font-mono mb-2">
            The room worker persists results through an internal Next.js API
            so the Postgres connection stays in one service. Fifteen tRPC
            routers use Zod to validate inputs and enforce workspace roles.
            A drafting tool turns sample topics or PDF handouts into questions,
            with a quota for each workspace. Hosts can export demo reports as
            CSV, Excel, or PDF.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/quizblox/editor.png`,
              `${BASE_PATH}/quizblox/library.png`,
            ]}
          />
        </div>
      );
    },
  },
  {
    id: "postsprig",
    category: "AI social SaaS",
    title: "PostSprig",
    src: "/assets/projects-screenshots/postsprig/landing.png",
    screenshots: ["landing.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.motion,
        PROJECT_SKILLS.nextIntl,
      ],
      backend: [
        PROJECT_SKILLS.trpc,
        PROJECT_SKILLS.drizzle,
        PROJECT_SKILLS.postgres,
        PROJECT_SKILLS.betterAuth,
        PROJECT_SKILLS.aiSDK,
        PROJECT_SKILLS.anthropic,
        PROJECT_SKILLS.mistral,
        PROJECT_SKILLS.cloudflare,
      ],
    },
    // Private repo (commercial product) — intentionally no public source link
    live: `${config.site}/#postsprig`,
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            A sample SaaS for turning café feedback into social posts in
            several languages.
          </TypographyP>
          <TypographyP className="font-mono ">
            A Next.js App Router demo with about 42K lines of TypeScript.
            Postgres, Drizzle, tRPC, and React share types across separate
            views for diners, shop owners, counter staff, admins, and
            visitors. The example includes 170 React components, 12 typed
            routers, and an 18-table schema. Seeded content illustrates four
            languages and several brand voices.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">
            Spriglet — agentic AI analytics assistant
          </TypographyH3>
          <p className="font-mono mb-2">
            Spriglet uses the Vercel AI SDK and Mistral to query seeded
            reports through eight workspace tools. It skips repeated calls,
            caps each response, and trims chat history before sending a request.
            Within five steps, the assistant uses a{" "}
            <code>present_actions</code> tool to return structured suggestions.
            Links are checked against the current workspace before they appear
            in the sample answer.
          </p>
          <SlideShow images={[`${BASE_PATH}/postsprig/dashboard.png`]} />

          <TypographyH3 className="my-4 mt-8">
            AI content-generation pipeline
          </TypographyH3>
          <p className="font-mono mb-2">
            Claude drafts sample captions from a café rating, a photo, and a
            short note. Zod validates the structured output for five platforms
            and four languages. The workspace supplies tone and moderation
            settings, with a set of canned drafts when generation is
            unavailable. A searchable help library combines Mistral embeddings
            with keyword matching.
          </p>
          <SlideShow images={[`${BASE_PATH}/postsprig/posts.png`]} />

          <TypographyH3 className="my-4 mt-8">
            In-browser video editor &amp; multi-tenant security
          </TypographyH3>
          <p className="font-mono mb-2">
            A sample editor renders pictures and short H.264 clips in the
            browser with Canvas 2D, WebCodecs <code>VideoEncoder</code>, and
            mp4-muxer. Users can drag or resize captions and choose a preset.
            Zustand and IndexedDB save unfinished drafts, while compressed
            media uploads through presigned R2 URLs. Workspace and outlet
            roles guard the tRPC routes. Cross-workspace records return
            <code>NOT_FOUND</code>, and counter staff sign in with a device
            token and a staff PIN.
          </p>
        </div>
      );
    },
  },
  {
    id: "tasko",
    category: "Realtime project tracker",
    title: "Tasko",
    src: "/assets/projects-screenshots/tasko/landing.png",
    screenshots: ["landing.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.reactNative,
        PROJECT_SKILLS.expo,
        PROJECT_SKILLS.tailwind,
      ],
      backend: [
        PROJECT_SKILLS.trpc,
        PROJECT_SKILLS.drizzle,
        PROJECT_SKILLS.postgres,
        PROJECT_SKILLS.betterAuth,
        PROJECT_SKILLS.mcp,
        PROJECT_SKILLS.cloudflare,
        PROJECT_SKILLS.turborepo,
        PROJECT_SKILLS.docker,
      ],
    },
    live: `${config.site}/#tasko`,
    github: `${config.site}/#github-tasko`,
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            A keyboard-first Kanban tracker for small teams working on shared
            boards.
          </TypographyP>
          <TypographyP className="font-mono ">
            A TypeScript demo in a pnpm and Turborepo workspace. A Next.js
            app, an OAuth MCP server, and an Expo companion share types from
            Postgres and Drizzle through tRPC and React. The workspace
            includes about 18K lines of TypeScript, 14 routers, 22 tables,
            and six scoped agent tools for sample task boards.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">
            Realtime collaboration &amp; fractional ordering
          </TypographyH3>
          <p className="font-mono mb-2">
            Dragging a card updates the board immediately. tRPC subscriptions
            emit a <code>boardId</code> scoped signal over Server-Sent Events
            so other clients can refetch their own view with React Query.
            Updates snapshot and roll back through <code>onMutate</code>,
            <code>onError</code>, and <code>onSettled</code>. A deleted card
            can be restored for five seconds. Neighboring positions determine
            each card&apos;s new index, with occasional rebalancing when
            positions get too close.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/tasko/board.png`,
              `${BASE_PATH}/tasko/dashboard.png`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">
            One auth model, three clients &amp; an MCP server for AI agents
          </TypographyH3>
          <p className="font-mono mb-2">
            Access checks run through <code>protectedProcedure</code>,{" "}
            <code>projectProcedure</code>, and <code>boardProcedure</code>.
            A <code>publicBoardProcedure</code> handles view-only links.
            Browser sessions, mobile device tokens, and OAuth tokens map to
            the same sample workspace roles. The MCP server offers six
            tools over Streamable HTTP, including reading a card and moving
            it to another column. It reuses the same tRPC validation and
            publishes the usual board update event.
          </p>
          <SlideShow images={[`${BASE_PATH}/tasko/profile.png`]} />

          <TypographyH3 className="my-4 mt-8">
            Native Android dock dashboard &amp; AI task drafting
          </TypographyH3>
          <p className="font-mono mb-2">
            A Kotlin Expo module uses Android&apos;s <code>DreamService</code>{" "}
            to display the current task and a focus timer while a phone is
            docked. A <code>showWhenLocked</code> screen displays the timer.
            Demo devices pair through a QR code and keep the token in{" "}
            <code>expo-secure-store</code>. The web app turns a sample support
            note into draft titles, labels, and priorities. Tiptap supports
            <code>@mention</code> and <code>#ticket</code> references in
            task descriptions.
          </p>
          <SlideShow images={[`${BASE_PATH}/tasko/ai-draft.png`]} />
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
    live: config.site,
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
            A sample developer portfolio with interactive 3D scenes, project
            notes, and a few things to discover along the way.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">
            Beautiful 3D Objects{" "}
          </TypographyH3>
          <p className="font-mono mb-2">
            The interactive 3D keyboard doubles as a skills list. Press a
            keycap to see the corresponding tool and a short description.
            The sample scene also reacts to a few familiar keyboard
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
            Sample personal and freelance projects with previews and tech stacks.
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
