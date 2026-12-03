import type { GithubComHttpsUrl } from "@/lib/github-repo"

export type ActiveToolCategory =
  | "environment"
  | "sandboxes"
  | "cli-tui"
  | "agents-sdk"
  | "autonomous-agents"

export type ToolCategory = ActiveToolCategory | "graveyard"
export type FilterId = ToolCategory | "all"

export type ToolSeed = {
  name: string
  url: string
  domain: string
  description: string
  languages?: string[]
  /**
   * Optional `https://github.com/...` URL for star counts when `url` is not a repo path
   * (e.g. product pages under `/features/...`). Type enforces the prefix.
   */
  githubStarsUrl?: GithubComHttpsUrl
  formerCategory?: ActiveToolCategory
  status?: string
}

export type Tool = ToolSeed & {
  category: ToolCategory
}

export type RouteMeta = {
  filter: FilterId
  slug: string
  path: string
  title: string
  description: string
  ogEyebrow: string
  ogTitle: string
  ogSubtitle: string
  ogBadge: string
  ogImage: string
  ogImageAlt: string
}

function githubComTool(
  tool: Omit<ToolSeed, "domain"> & { url: GithubComHttpsUrl }
): ToolSeed {
  return { ...tool, domain: "github.com" }
}

const environmentTools: ToolSeed[] = [
  {
    name: "Air",
    url: "https://air.dev/",
    domain: "air.dev",
    description:
      "IntelliJ-based agent development environment for managing and running AI coding workflows.",
  },
  {
    name: "SoloTerm",
    url: "https://soloterm.com",
    domain: "soloterm.com",
    description:
      "Run Claude Code, Codex, and Gemini CLI alongside your local dev services.",
  },
  {
    name: "cmux",
    url: "https://cmux.dev",
    domain: "cmux.dev",
    githubStarsUrl: "https://github.com/manaflow-ai/cmux",
    description:
      "A native macOS terminal built for multitasking with AI coding agents.",
  },
  {
    name: "Conductor",
    url: "https://conductor.build",
    domain: "conductor.build",
    description:
      "Run parallel Codex and Claude Code agents in isolated local workspaces.",
  },
  {
    name: "Capy",
    url: "https://capy.ai/",
    domain: "capy.ai",
    description:
      "AI-native IDE for parallel development, running multiple coding agents from task to PR.",
  },
  {
    name: "Jean",
    url: "https://jean.build/",
    domain: "jean.build",
    githubStarsUrl: "https://github.com/coollabsio/jean",
    description:
      "Run AI agents in parallel, in isolated workspaces, with automated worktree and context loading.",
  },
  {
    name: "Cursor",
    url: "https://cursor.com/",
    domain: "cursor.com",
    description:
      "AI code editor built to help teams build software faster with intelligent agents.",
  },
  {
    name: "Polyscope",
    url: "https://getpolyscope.com/",
    domain: "getpolyscope.com",
    githubStarsUrl: "https://github.com/beyondcode/polyscope-community",
    description:
      "Desktop workspace for running and organizing multiple AI coding agents in parallel.",
  },
  {
    name: "Paradev",
    url: "https://paradev.com",
    domain: "paradev.com",
    githubStarsUrl: "https://github.com/ParadevAI/Paradev",
    description:
      "Open-source desktop ADE for running parallel CLI agents in isolated Git worktrees (formerly Superset).",
  },
  {
    name: "dmux",
    url: "https://dmux.ai",
    domain: "dmux.ai",
    githubStarsUrl: "https://github.com/standardagents/dmux",
    description:
      "A tmux pane manager for parallel AI development sessions with worktrees.",
  },
  {
    name: "Droid",
    url: "https://factory.ai/",
    domain: "factory.ai",
    githubStarsUrl: "https://github.com/Factory-AI/factory",
    description:
      "Factory's software engineering agent for delegating codebase tasks from natural language.",
  },
  {
    name: "Emdash",
    url: "https://www.emdash.sh/",
    domain: "emdash.sh",
    githubStarsUrl: "https://github.com/generalaction/emdash",
    description:
      "Open-source desktop ADE for orchestrating multiple coding agents in parallel Git worktrees.",
  },
  {
    name: "Codex GUI",
    url: "https://openai.com/codex/",
    domain: "openai.com",
    githubStarsUrl: "https://github.com/openai/codex",
    description:
      "OpenAI's web app for coding with agents that can complete tasks end to end.",
  },
  {
    name: "OpenCode Desktop",
    url: "https://opencode.ai",
    domain: "opencode.ai",
    githubStarsUrl: "https://github.com/anomalyco/opencode",
    description:
      "Open source AI coding agent you can run in the terminal, IDE, or desktop app.",
  },
  {
    name: "T3 Code",
    url: "https://t3.codes",
    domain: "t3.codes",
    githubStarsUrl: "https://github.com/pingdotgg/t3code",
    description:
      "A focused AI coding environment positioned as a fast way to ship.",
  },
  {
    name: "DPCode",
    url: "https://www.dpcode.cc/",
    domain: "dpcode.cc",
    githubStarsUrl: "https://github.com/Emanuele-web04/dpcode",
    description:
      "Open-source desktop ADE for running multiple AI subscriptions and worktrees in one place.",
  },
  {
    name: "bb",
    url: "https://getbb.app/",
    domain: "getbb.app",
    githubStarsUrl: "https://github.com/get-bb/bb",
    description:
      "Open-source agentic IDE that orchestrates coding agents and can extend itself with plugins or prompts.",
  },
  {
    name: "Orca",
    url: "https://orca.dev/",
    domain: "orca.dev",
    githubStarsUrl: "https://github.com/stablyai/orca",
    description:
      "Open-source ADE for running fleets of CLI coding agents in parallel worktrees, locally or remote.",
  },
  {
    name: "Paseo",
    url: "https://paseo.sh/",
    domain: "paseo.sh",
    githubStarsUrl: "https://github.com/getpaseo/paseo",
    description:
      "Self-hosted ADE daemon for parallel agents across desktop, mobile, web, and CLI clients.",
  },
  {
    name: "Synara",
    url: "https://www.trysynara.com/",
    domain: "trysynara.com",
    githubStarsUrl: "https://github.com/Emanuele-web04/synara",
    description:
      "Local-first desktop workspace for coding-agent threads, handoffs, worktrees, and review.",
  },
  {
    name: "MonoCode",
    url: "https://www.usemono.dev/",
    domain: "usemono.dev",
    githubStarsUrl: "https://github.com/hardbeat920/monocode",
    description:
      "Desktop GUI for tabbed coding-agent sessions with Git worktrees and in-app diff review.",
  },
  {
    name: "Zeron",
    url: "https://zeron.sh/",
    domain: "zeron.sh",
    githubStarsUrl: "https://github.com/zeronsh/zeron",
    description:
      "Native open-source control plane for coding agents with optional multi-device sync.",
  },
  {
    name: "Hoplite",
    url: "https://hoplite.sh/",
    domain: "hoplite.sh",
    description:
      "Cloud-first coding agents that complete tasks in isolated sandboxes and open pull requests.",
  },
  {
    name: "Traycer",
    url: "https://traycer.ai/",
    domain: "traycer.ai",
    githubStarsUrl: "https://github.com/TraycerAI/traycer",
    description:
      "Desktop ADE for parallel coding agents with shared specs, tickets, reviews, and mobile apps.",
  },
  {
    name: "super.engineering",
    url: "https://super.engineering/",
    domain: "super.engineering",
    description:
      "Native Rust agent control plane for parallel CLI agents in worktrees with diff-first review.",
  },
]

const sandboxTools: ToolSeed[] = [
  {
    name: "CodeSandbox",
    url: "https://codesandbox.io/",
    domain: "codesandbox.io",
    githubStarsUrl: "https://github.com/codesandbox/sandpack",
    description:
      "Cloud development sandboxes for instant, shareable coding environments.",
  },
  {
    name: "Daytona",
    url: "https://www.daytona.io/",
    domain: "daytona.io",
    description:
      "Platform for creating secure, reproducible development sandboxes.",
  },
  {
    name: "E2B",
    url: "https://e2b.dev/",
    domain: "e2b.dev",
    githubStarsUrl: "https://github.com/e2b-dev/E2B",
    description:
      "Open-source cloud runtime for executing AI-generated code in sandboxes.",
  },
  {
    name: "LangSmith Sandboxes",
    url: "https://blog.langchain.com/introducing-langsmith-sandboxes-secure-code-execution-for-agents/",
    domain: "langchain.com",
    githubStarsUrl: "https://github.com/langchain-ai/langsmith-sdk",
    description:
      "Secure code execution sandboxes for agent evaluations and testing workflows.",
  },
  {
    name: "Modal",
    url: "https://modal.com/products/sandboxes",
    domain: "modal.com",
    githubStarsUrl: "https://github.com/modal-labs/modal-client",
    description:
      "Ephemeral Python sandboxes for code execution and interactive workloads.",
  },
  {
    name: "Northflank",
    url: "https://northflank.com/product/sandboxes",
    domain: "northflank.com",
    description:
      "Managed container sandboxes for isolated development and runtime tasks.",
  },
  {
    name: "Vercel Sandbox",
    url: "https://vercel.com/sandbox",
    domain: "vercel.com",
    githubStarsUrl: "https://github.com/vercel/sandbox",
    description:
      "Instant cloud sandboxes for previewing and testing web projects.",
  },
]

const cliTuiTools: ToolSeed[] = [
  {
    name: "Amp",
    url: "https://ampcode.com/",
    domain: "ampcode.com",
    description:
      "Terminal-first AI coding assistant for running agentic development workflows.",
  },
  {
    name: "Claude Code",
    url: "https://code.claude.com/docs/en/overview",
    domain: "claude.com",
    description:
      "Anthropic's terminal coding agent for codebase-aware edits and execution.",
  },
  {
    name: "Cline CLI",
    url: "https://cline.bot/cli",
    domain: "cline.bot",
    githubStarsUrl: "https://github.com/cline/cline",
    description:
      "Command-line interface for running Cline's coding agent from your terminal.",
  },
  {
    name: "Codex CLI",
    url: "https://developers.openai.com/codex/cli/",
    domain: "openai.com",
    githubStarsUrl: "https://github.com/openai/codex",
    description:
      "OpenAI's command-line coding agent for terminal-native software tasks.",
  },
  githubComTool({
    name: "Copilot CLI",
    url: "https://github.com/features/copilot/cli",
    githubStarsUrl: "https://github.com/github/copilot-cli",
    description:
      "GitHub Copilot in the terminal for generating and explaining shell commands.",
  }),
  {
    name: "Cursor CLI",
    url: "https://cursor.com/cli",
    domain: "cursor.com",
    description:
      "Cursor's CLI for running coding and agent workflows outside the editor.",
  },
  {
    name: "Kiro CLI",
    url: "https://kiro.dev/cli/",
    domain: "kiro.dev",
    githubStarsUrl: "https://github.com/kirodotdev/Kiro",
    description:
      "Kiro command-line tooling for building and shipping with AI coding agents.",
  },
  {
    name: "OpenCode CLI",
    url: "https://opencode.ai/docs/cli/",
    domain: "opencode.ai",
    githubStarsUrl: "https://github.com/anomalyco/opencode",
    description:
      "OpenCode's CLI for running coding sessions from the terminal.",
  },
  {
    name: "Pi Agent",
    url: "https://pi.dev/",
    domain: "pi.dev",
    githubStarsUrl: "https://github.com/earendil-works/pi",
    description:
      "Terminal-native AI coding agent for command-line development workflows.",
  },
]

const agentsSdkTools: ToolSeed[] = [
  {
    name: "AI SDK (Vercel)",
    url: "https://ai-sdk.dev/docs/introduction",
    domain: "ai-sdk.dev",
    githubStarsUrl: "https://github.com/vercel/ai",
    description:
      "Type-safe toolkit for building AI chat apps and agent workflows.",
    languages: ["TypeScript", "JavaScript"],
  },
  {
    name: "Anthropic SDK",
    url: "https://platform.claude.com/docs/en/api/client-sdks",
    domain: "anthropic.com",
    githubStarsUrl: "https://github.com/anthropics/anthropic-sdk-python",
    description: "Official Claude API client SDKs for production integrations.",
    languages: ["Python", "TypeScript", "Java", "Go", "Ruby", "C#", "PHP"],
  },
  {
    name: "Cursor Agent SDK",
    url: "https://cursor.com/docs/sdk/typescript",
    domain: "cursor.com",
    description:
      "TypeScript SDK for building and integrating Cursor-native agents.",
    languages: ["TypeScript"],
  },
  {
    name: "OpenAI App Server",
    url: "https://developers.openai.com/codex/app-server/",
    domain: "openai.com",
    githubStarsUrl: "https://github.com/openai/codex",
    description:
      "Codex app server for harnessing coding-agent threads via JSON-RPC.",
    languages: ["Language-agnostic protocol", "TypeScript (official SDK)"],
  },
  githubComTool({
    name: "Kimi Agent SDK",
    url: "https://github.com/MoonshotAI/kimi-agent-sdk",
    description:
      "Programmatic SDK for integrating Moonshot's Kimi agent runtime.",
    languages: ["Python", "TypeScript/Node.js", "Go"],
  }),
  {
    name: "CrewAI",
    url: "https://crewai.com/",
    domain: "crewai.com",
    githubStarsUrl: "https://github.com/crewAIInc/crewAI",
    description:
      "Framework for orchestrating role-based multi-agent workflows.",
    languages: ["Python"],
  },
  {
    name: "Strands Agents",
    url: "https://strandsagents.com/",
    domain: "strandsagents.com",
    githubStarsUrl: "https://github.com/strands-agents/sdk-python",
    description:
      "Model-driven SDK for composing tools, memory, and agent loops.",
    languages: ["Python", "TypeScript"],
  },
  {
    name: "Pi (SDK)",
    url: "https://docs.pi.dev/latest/sdk",
    domain: "pi.dev",
    githubStarsUrl: "https://github.com/earendil-works/pi",
    description:
      "Programmatic interface for embedding the Pi coding agent in apps.",
    languages: ["TypeScript", "JavaScript"],
  },
  {
    name: "OpenCode SDK",
    url: "https://opencode.ai/docs/sdk/",
    domain: "opencode.ai",
    githubStarsUrl: "https://github.com/anomalyco/opencode",
    description: "Type-safe SDK for integrating OpenCode agents and sessions.",
    languages: ["TypeScript", "JavaScript"],
  },
  {
    name: "Qwen-Agent",
    url: "https://qwenlm.github.io/Qwen-Agent/",
    domain: "qwenlm.github.io",
    githubStarsUrl: "https://github.com/QwenLM/Qwen-Agent",
    description:
      "Framework for tool use, planning, and memory with Qwen models.",
    languages: ["Python"],
  },
  {
    name: "LangGraph",
    url: "https://www.langchain.com/langgraph",
    domain: "langchain.com",
    githubStarsUrl: "https://github.com/langchain-ai/langgraph",
    description:
      "Stateful graph framework for durable, multi-step agent workflows.",
    languages: ["Python", "TypeScript"],
  },
  {
    name: "PydanticAI",
    url: "https://ai.pydantic.dev/",
    domain: "ai.pydantic.dev",
    githubStarsUrl: "https://github.com/pydantic/pydantic-ai",
    description:
      "Type-safe agent framework built around Pydantic models and validation.",
    languages: ["Python"],
  },
  {
    name: "OpenAI Agents SDK",
    url: "https://developers.openai.com/api/docs/guides/agents-sdk/",
    domain: "openai.com",
    githubStarsUrl: "https://github.com/openai/openai-agents-python",
    description:
      "OpenAI's agent orchestration SDK with tools, handoffs, and guardrails.",
    languages: ["Python", "TypeScript"],
  },
]

const autonomousAgentsTools: ToolSeed[] = [
  {
    name: "Devin",
    url: "https://devin.ai/",
    domain: "devin.ai",
    description:
      "Cognition's autonomous AI software engineer for planning, coding, testing, and shipping.",
  },
  {
    name: "Zo",
    url: "https://zo.computer/",
    domain: "zo.computer",
    githubStarsUrl: "https://github.com/zocomputer/Zo",
    description:
      "Personal AI cloud computer that runs 24/7 with persistent execution and built-in integrations.",
  },
  {
    name: "OpenClaw",
    url: "https://openclaw.ai/",
    domain: "openclaw.ai",
    githubStarsUrl: "https://github.com/openclaw/openclaw",
    description:
      "Open-source autonomous AI personal assistant that runs on your devices across messaging platforms.",
  },
  {
    name: "Hermes",
    url: "https://hermes-agent.nousresearch.com/",
    domain: "nousresearch.com",
    githubStarsUrl: "https://github.com/NousResearch/hermes-agent",
    description:
      "Nous Research's self-improving autonomous agent with persistent memory and auto-generated skills.",
  },
  {
    name: "Manus",
    url: "https://manus.im/",
    domain: "manus.im",
    description:
      "General-purpose autonomous agent that plans and executes work in a cloud sandbox computer.",
  },
  {
    name: "Perplexity Computer",
    url: "https://www.perplexity.ai/products/computer",
    domain: "perplexity.ai",
    description:
      "General-purpose digital worker that runs long multi-step workflows across apps and tools.",
  },
  {
    name: "Grok Bot",
    url: "https://x.ai/bot",
    domain: "x.ai",
    description:
      "xAI's always-on AI teammates with their own cloud computer for end-to-end work.",
  },
  {
    name: "Muse",
    url: "https://muse.ai/",
    domain: "muse.ai",
    description:
      "Meta's personal AI agent that completes everyday tasks on a dedicated secure VM.",
  },
  {
    name: "ChatGPT Dots",
    url: "https://chatgpt.com/features/dots/",
    domain: "chatgpt.com",
    description:
      "OpenAI's always-on agents with their own cloud computer for ongoing delegated work.",
  },
  {
    name: "Claude Cowork",
    url: "https://claude.com/product/cowork",
    domain: "claude.com",
    description:
      "Anthropic's knowledge-work agent for multi-step tasks across files, apps, and browsers.",
  },
  {
    name: "Lindy",
    url: "https://www.lindy.ai/",
    domain: "lindy.ai",
    description:
      "AI employee that handles email, calendar, Slack, and workflows across connected tools.",
  },
  {
    name: "Agent Zero",
    url: "https://www.agent-zero.ai/",
    domain: "agent-zero.ai",
    githubStarsUrl: "https://github.com/agent0ai/agent-zero",
    description:
      "Open-source autonomous agent with its own Linux workspace, browser, and tool creation.",
  },
  {
    name: "OpenHands",
    url: "https://www.openhands.dev/",
    domain: "openhands.dev",
    githubStarsUrl: "https://github.com/OpenHands/OpenHands",
    description:
      "Open-source platform for autonomous coding agents, automations, and engineering workflows.",
  },
  {
    name: "Replit Agent",
    url: "https://replit.com/products/agent",
    domain: "replit.com",
    description:
      "Autonomous coding agent that builds, tests, and iterates production-ready apps from chat.",
  },
  {
    name: "Dust",
    url: "https://dust.tt/",
    domain: "dust.tt",
    description:
      "Company AI agents that run on schedules and events across connected workplace tools.",
  },
]

const graveyardTools: ToolSeed[] = [
  githubComTool({
    name: "Acepe",
    url: "https://github.com/flazouh/acepe",
    description:
      "Agent development environment for building with parallel AI coding workflows.",
    formerCategory: "environment",
    status: "Discontinued · GitHub repository and acepe.dev are offline (2026).",
  }),
  {
    name: "Aider",
    url: "https://aider.chat/",
    domain: "aider.chat",
    description:
      "Open source AI pair programmer that edits code directly in your repo.",
    formerCategory: "cli-tui",
    status:
      "Inactive · No commits on main since May 2026 and no releases since February 2026.",
  },
  {
    name: "Conare",
    url: "https://conare.ai/about",
    domain: "conare.ai",
    description:
      "macOS desktop app for persistent context management with Claude Code and Codex.",
    formerCategory: "environment",
    status:
      "Retired · macOS ADE product discontinued; pivoted to a retrieval API (2026).",
  },
  {
    name: "Dimension",
    url: "https://dimension.dev/winding-down",
    domain: "dimension.dev",
    description:
      "AI software engineer that plans and executes coding tasks autonomously from issue to PR.",
    formerCategory: "autonomous-agents",
    status: "Shut down · Wound down on May 20, 2026.",
  },
  {
    name: "Runloop",
    url: "https://docs.runloop.ai/docs/transitions/overview",
    domain: "runloop.ai",
    description:
      "Cloud sandboxes for running and managing agent-generated code securely.",
    formerCategory: "sandboxes",
    status:
      "Shut down · Services wound down; customer support ended November 13, 2026.",
  },
  {
    name: "vibe-kanban",
    url: "https://www.vibekanban.com/blog/shutdown",
    domain: "vibekanban.com",
    description:
      "Kanban board for planning and tracking vibe-coding tasks with AI agents.",
    formerCategory: "environment",
    status:
      "Sunsetting · Bloop shut down on April 10, 2026 and ended hosted services.",
  },
]

const withCategory = (category: ToolCategory, toolList: ToolSeed[]): Tool[] =>
  toolList.map((tool) => ({ ...tool, category }))

export const tools: Tool[] = [
  ...withCategory("environment", environmentTools),
  ...withCategory("sandboxes", sandboxTools),
  ...withCategory("cli-tui", cliTuiTools),
  ...withCategory("agents-sdk", agentsSdkTools),
  ...withCategory("autonomous-agents", autonomousAgentsTools),
  ...withCategory("graveyard", graveyardTools),
].sort((a, b) => a.name.localeCompare(b.name))

export const categoryLabels: Record<ToolCategory, string> = {
  environment: "ADE",
  sandboxes: "Sandboxes",
  "cli-tui": "CLI/TUI",
  "agents-sdk": "Agents SDK",
  "autonomous-agents": "Autonomous Agents",
  graveyard: "Graveyard",
}

export const filterPathById: Record<FilterId, string> = {
  all: "/",
  environment: "/environment",
  sandboxes: "/sandboxes",
  "cli-tui": "/cli-tui",
  "agents-sdk": "/agents-sdk",
  "autonomous-agents": "/autonomous-agents",
  graveyard: "/graveyard",
}

export const ogSlugByFilter: Record<FilterId, string> = {
  all: "default",
  environment: "environment",
  sandboxes: "sandboxes",
  "cli-tui": "cli-tui",
  "agents-sdk": "agents-sdk",
  "autonomous-agents": "autonomous-agents",
  graveyard: "graveyard",
}

export const activeToolCategories: ActiveToolCategory[] = [
  "environment",
  "sandboxes",
  "cli-tui",
  "agents-sdk",
  "autonomous-agents",
]

export const allFilterIds: FilterId[] = [
  "all",
  ...activeToolCategories,
  "graveyard",
]

export const normalizePathname = (pathname: string) =>
  pathname !== "/" && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname

export const getFilterFromPathname = (pathname: string): FilterId => {
  const normalizedPath = normalizePathname(pathname)
  for (const [id, path] of Object.entries(filterPathById)) {
    if (path === normalizedPath) {
      return id as FilterId
    }
  }
  return "all"
}

export const isVisibleForFilter = (tool: Tool, filter: FilterId) =>
  filter === "all"
    ? tool.category !== "graveyard"
    : tool.category === filter

export const getToolCountForFilter = (filter: FilterId) =>
  tools.filter((tool) => isVisibleForFilter(tool, filter)).length

export const activeToolsCount = getToolCountForFilter("all")
export const graveyardToolsCount = getToolCountForFilter("graveyard")

export const filterOptions: Array<{
  id: FilterId
  label: string
  path: string
  count: number
}> = [
  {
    id: "all",
    label: "All",
    path: filterPathById.all,
    count: activeToolsCount,
  },
  {
    id: "environment",
    label: "ADE",
    path: filterPathById.environment,
    count: getToolCountForFilter("environment"),
  },
  {
    id: "sandboxes",
    label: "Sandboxes",
    path: filterPathById.sandboxes,
    count: getToolCountForFilter("sandboxes"),
  },
  {
    id: "cli-tui",
    label: "CLI/TUI",
    path: filterPathById["cli-tui"],
    count: getToolCountForFilter("cli-tui"),
  },
  {
    id: "agents-sdk",
    label: "Agents SDK",
    path: filterPathById["agents-sdk"],
    count: getToolCountForFilter("agents-sdk"),
  },
  {
    id: "autonomous-agents",
    label: "Autonomous Agents",
    path: filterPathById["autonomous-agents"],
    count: getToolCountForFilter("autonomous-agents"),
  },
  {
    id: "graveyard",
    label: "Graveyard",
    path: filterPathById.graveyard,
    count: graveyardToolsCount,
  },
]

const padCount = (count: number) => String(count).padStart(2, "0")

export function getRouteMeta(filter: FilterId): RouteMeta {
  const count = getToolCountForFilter(filter)
  const slug = ogSlugByFilter[filter]
  const path = filterPathById[filter]
  const ogImage = `/og/${slug}.png`

  switch (filter) {
    case "graveyard":
      return {
        filter,
        slug,
        path,
        title: "AI Tooling Graveyard — ade.codes",
        description: `Archive of ${count} previously listed AI dev tools that have shut down, been retired, gone inactive, or gone offline.`,
        ogEyebrow: "ADE.CODES / GRAVEYARD",
        ogTitle: "AI Tooling Graveyard",
        ogSubtitle:
          "Archived AI dev tools that shut down, retired, or went offline.",
        ogBadge: `${padCount(count)} ARCHIVED`,
        ogImage,
        ogImageAlt: `AI Tooling Graveyard — ${count} archived AI dev tools on ade.codes`,
      }

    case "environment":
      return {
        filter,
        slug,
        path,
        title: "Agent Development Environments — ade.codes",
        description: `Directory of ${count} agent development environments (ADEs) for running parallel AI coding agents.`,
        ogEyebrow: "ADE.CODES / ADE",
        ogTitle: "Agent Development Environments",
        ogSubtitle:
          "Desktop and web workspaces for parallel AI coding agents.",
        ogBadge: `${padCount(count)} TOOLS`,
        ogImage,
        ogImageAlt: `Agent Development Environments — ${count} ADEs indexed on ade.codes`,
      }

    case "sandboxes":
      return {
        filter,
        slug,
        path,
        title: "AI Code Sandboxes — ade.codes",
        description: `Directory of ${count} isolated cloud runtimes and sandboxes for executing AI-generated code.`,
        ogEyebrow: "ADE.CODES / SANDBOXES",
        ogTitle: "AI Code Sandboxes",
        ogSubtitle:
          "Isolated cloud runtimes for running and testing agent code.",
        ogBadge: `${padCount(count)} TOOLS`,
        ogImage,
        ogImageAlt: `AI Code Sandboxes — ${count} cloud sandboxes indexed on ade.codes`,
      }

    case "cli-tui":
      return {
        filter,
        slug,
        path,
        title: "CLI & TUI Coding Agents — ade.codes",
        description: `Directory of ${count} terminal-native AI coding agents and command-line tools.`,
        ogEyebrow: "ADE.CODES / CLI-TUI",
        ogTitle: "CLI & TUI Coding Agents",
        ogSubtitle:
          "Terminal-native coding agents for command-line workflows.",
        ogBadge: `${padCount(count)} TOOLS`,
        ogImage,
        ogImageAlt: `CLI & TUI Coding Agents — ${count} terminal coding agents indexed on ade.codes`,
      }

    case "agents-sdk":
      return {
        filter,
        slug,
        path,
        title: "AI Agent SDKs — ade.codes",
        description: `Directory of ${count} frameworks and SDKs for building, orchestrating, and shipping AI agents.`,
        ogEyebrow: "ADE.CODES / AGENTS SDK",
        ogTitle: "AI Agent SDKs",
        ogSubtitle:
          "Frameworks and SDKs for composing tools, memory, and agent loops.",
        ogBadge: `${padCount(count)} TOOLS`,
        ogImage,
        ogImageAlt: `AI Agent SDKs — ${count} agent SDKs and frameworks indexed on ade.codes`,
      }

    case "autonomous-agents":
      return {
        filter,
        slug,
        path,
        title: "Autonomous AI Agents — ade.codes",
        description: `Directory of ${count} always-on and autonomous AI agents with their own cloud workspaces and workflows.`,
        ogEyebrow: "ADE.CODES / AUTONOMOUS",
        ogTitle: "Autonomous AI Agents",
        ogSubtitle:
          "Always-on agents that plan, execute, and ship software end to end.",
        ogBadge: `${padCount(count)} TOOLS`,
        ogImage,
        ogImageAlt: `Autonomous AI Agents — ${count} autonomous agents indexed on ade.codes`,
      }

    case "all":
    default:
      return {
        filter: "all",
        slug,
        path,
        title: "AI Coding & Agent Tools — ade.codes",
        description: `Compact directory of ${count} AI dev tools across ADEs, sandboxes, CLIs, agent SDKs, and autonomous agents.`,
        ogEyebrow: "ADE.CODES",
        ogTitle: "AI Coding & Agent Tools",
        ogSubtitle:
          "A compact directory of ADEs, sandboxes, CLIs, SDKs, and autonomous agents.",
        ogBadge: `${count} TOOLS · ${activeToolCategories.length} CATEGORIES`,
        ogImage,
        ogImageAlt: `ade.codes — directory of ${count} AI coding and agent tools`,
      }
  }
}

export const routeTitleByFilter: Record<FilterId, string> = {
  all: getRouteMeta("all").title,
  environment: getRouteMeta("environment").title,
  sandboxes: getRouteMeta("sandboxes").title,
  "cli-tui": getRouteMeta("cli-tui").title,
  "agents-sdk": getRouteMeta("agents-sdk").title,
  "autonomous-agents": getRouteMeta("autonomous-agents").title,
  graveyard: getRouteMeta("graveyard").title,
}

export const ogSampleNamesByFilter: Partial<Record<FilterId, string[]>> = {
  environment: ["Cursor", "Conductor", "Emdash", "cmux"],
  sandboxes: ["E2B", "Modal", "Daytona", "Vercel Sandbox"],
  "cli-tui": ["Claude Code", "Codex CLI", "Amp", "OpenCode CLI"],
  "agents-sdk": ["AI SDK (Vercel)", "Anthropic SDK", "LangGraph", "PydanticAI"],
  "autonomous-agents": ["Devin", "Manus", "OpenHands", "Claude Cowork"],
  graveyard: ["Aider", "Dimension", "Runloop", "vibe-kanban"],
}
