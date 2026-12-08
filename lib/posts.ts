export type Block =
  | { t: "h2"; text: string }
  | { t: "p"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "note"; text: string };

export type Post = {
  slug: string;
  category: "AI" | "Cloud" | "Marketing";
  readTime: string;
  date: string; // ISO, placeholder dates: edit
  title: string;
  description: string;
  takeaways: string[];
  cover: [string, string, string];
  accent: string;
  bg: string;
  image?: string; // optional: path in /public replaces the generated cover
  body: Block[];
};

export const posts: Post[] = [
  {
    slug: "agentic-ai-managed-it-2026",
    category: "AI",
    readTime: "8 min",
    date: "2026-11-18",
    title: "Agentic AI in Managed IT: What to Automate in 2026",
    description:
      "Where AI agents can help with ticket triage, patching and incident response, and where a human should still approve each action.",
    takeaways: [
      "Start with read-only and low-risk tasks such as ticket triage and summaries.",
      "Let agents propose changes, and keep a person approving anything that touches production.",
      "Log every action an agent takes so you can review and roll back.",
    ],
    cover: ["How to use", "Agentic AI", "in IT operations"],
    accent: "#e9ff3d",
    bg: "radial-gradient(circle at 70% 90%, #2456b8, #07163a 70%)",
    body: [
      { t: "p", text: "An AI agent does more than answer a question. It reads a ticket, checks a system, decides on a next step and can act on it. That is useful in IT operations, where much of the day is repeated, well-understood work. It also means a mistake can do real damage, so the question is less “can an agent do this?” and more “should it do this alone?”" },
      { t: "h2", text: "Where agents help most" },
      { t: "ul", items: [
        "Ticket triage: reading new requests, tagging them, setting priority and routing them to the right person.",
        "Patching: working out which machines need which updates and scheduling them in maintenance windows.",
        "Incident response: collecting logs, checking recent changes and writing a summary before an engineer picks it up.",
        "Routine requests: password resets, access requests and onboarding checklists.",
      ] },
      { t: "h2", text: "Where a human should approve" },
      { t: "p", text: "Anything that changes production, deletes data, spends money or affects a customer should wait for a person. The agent can prepare the change, explain why and show what will happen. A person reads it and clicks approve. This keeps most of the time saving and removes most of the risk." },
      { t: "note", text: "A simple rule: if you could not undo it in five minutes, an agent should ask first." },
      { t: "h2", text: "A safe way to start" },
      { t: "ul", items: [
        "Pick one narrow task, such as triaging tickets, and run the agent in read-only mode.",
        "Compare its suggestions to what your team actually did for two to four weeks.",
        "Allow low-risk actions with a clear list of permissions.",
        "Log every action, keep the logs searchable and review them each month.",
      ] },
      { t: "h2", text: "What to measure" },
      { t: "p", text: "Track time to first response, tickets resolved without escalation and how often a person overrides the agent. If overrides stay high, the agent is not ready for that task yet. If they fall steadily, you can widen what it is allowed to do." },
    ],
  },
  {
    slug: "finops-ai-cloud-costs-2026",
    category: "Cloud",
    readTime: "7 min",
    date: "2026-11-04",
    title: "FinOps for AI: Keeping Cloud Bills Under Control in 2026",
    description:
      "Practical ways to track GPU and model API spend, set budgets, and choose the right size of model for each workload.",
    takeaways: [
      "Tag every AI workload so GPU and API costs can be traced to a team or product.",
      "Set budgets and alerts before launch, not after the first surprise bill.",
      "Use the smallest model that does the job well.",
    ],
    cover: ["Cloud costs", "FinOps", "for AI workloads"],
    accent: "#4dffa6",
    bg: "radial-gradient(circle at 50% 0%, #0d6b43, #020a06 65%)",
    body: [
      { t: "p", text: "AI workloads can turn a steady cloud bill into a volatile one. GPU hours are expensive, model APIs charge per token, and one badly written loop can run up a large cost overnight. FinOps, the practice of managing cloud spend as a shared responsibility, gives teams a way to stay in control." },
      { t: "h2", text: "Make spend visible" },
      { t: "p", text: "You cannot manage costs you cannot see. Tag every GPU instance, storage bucket and API key with the team, product and environment it belongs to. Then build one dashboard that shows spend by tag, per day." },
      { t: "ul", items: [
        "Separate development, testing and production spend.",
        "Track cost per request or per user, not only the monthly total.",
        "Review the top five cost drivers every week.",
      ] },
      { t: "h2", text: "Set budgets and alerts early" },
      { t: "p", text: "Set a monthly budget for each AI project and an alert at 50, 80 and 100 percent. Add rate limits and maximum token settings to API calls so a bug cannot spend without limit." },
      { t: "h2", text: "Right-size the model" },
      { t: "p", text: "Not every task needs the largest model. Classification, summaries and simple extraction often work well on a smaller, cheaper model. Test a smaller option on a sample of real requests and compare quality before you decide." },
      { t: "note", text: "Route easy requests to a small model and send only hard ones to a larger model. This alone can cut costs noticeably." },
      { t: "h2", text: "Cut idle waste" },
      { t: "ul", items: [
        "Shut down GPU instances outside working hours in non-production environments.",
        "Cache repeated prompts and responses where the answer does not change.",
        "Use committed or spot pricing for steady and interruptible workloads.",
      ] },
    ],
  },
  {
    slug: "generative-engine-optimization-2026",
    category: "Marketing",
    readTime: "6 min",
    date: "2026-10-21",
    title: "SEO to GEO: Getting Found in AI Search in 2026",
    description:
      "How to structure your content so AI answer engines can understand and cite it, without giving up classic SEO basics.",
    takeaways: [
      "Answer the question directly near the top of each page.",
      "Use clear headings, short sections and structured data.",
      "Keep classic SEO basics: speed, links and useful content still matter.",
    ],
    cover: ["Getting found in", "AI Search", "SEO meets GEO"],
    accent: "#ffd83d",
    bg: "radial-gradient(circle at 20% 70%, #5a4a00, #070601 65%)",
    body: [
      { t: "p", text: "More people now ask an AI assistant instead of scrolling through search results. Generative engine optimization, or GEO, is the work of making your content easy for those assistants to understand and cite. It builds on SEO rather than replacing it." },
      { t: "h2", text: "Lead with the answer" },
      { t: "p", text: "AI answer engines favour pages that state the answer plainly. Put a short, direct answer under each question heading, then add detail below it. Avoid long introductions before the point." },
      { t: "h2", text: "Structure helps machines and people" },
      { t: "ul", items: [
        "Use one clear H1 and descriptive H2 headings written as real questions where it fits.",
        "Keep paragraphs short and define terms the first time you use them.",
        "Add FAQ, Article and Organization structured data.",
        "Name your company, services and location consistently across the site.",
      ] },
      { t: "h2", text: "Build trust signals" },
      { t: "p", text: "Assistants prefer sources that look reliable. Show who wrote the page, when it was updated and where your numbers come from. Case studies with real results and links from respected sites all help." },
      { t: "note", text: "Do not stop doing SEO. Fast pages, good internal links and useful content feed AI search as well." },
      { t: "h2", text: "How to check progress" },
      { t: "ul", items: [
        "Ask the main AI assistants the questions your customers ask and note whether you are cited.",
        "Track referral traffic from AI tools in your analytics.",
        "Update your top pages every few months and repeat the check.",
      ] },
    ],
  },
];

export const categories = ["All", ...Array.from(new Set(posts.map((p) => p.category)))];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });