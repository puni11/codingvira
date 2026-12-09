import ServiceHero from "@/component/ServiceHero";
import BusinessImpact from "@/component/ui/BusinessImpact";
import ProcessTimeline from "@/component/ui/ProcessTimeline";
import ProductShowcase from "@/component/ui/ProductShowCase";
import ServicesSection from "@/component/ui/ServicesSection";
import WhyChooseUs from "@/component/ui/WhyChooseUs";
import WhyChooseUs2 from "@/component/ui/WhyChooseUss";

export const metadata = {
  title: "AI Integration Services | CodeVira Labs",
  description:
    "Integrate artificial intelligence into your business with CodeVira Labs. We build AI-powered workflows, intelligent chatbots, custom AI agents, automation systems, and business integrations.",
  keywords: [
    "AI Integration Services",
    "AI Development",
    "AI Automation",
    "AI Chatbot Development",
    "AI Agent Development",
    "OpenAI Integration",
    "Generative AI Integration",
    "Business Process Automation",
    "AI API Integration",
    "CodeVira Labs",
  ],
  alternates: {
    canonical: "https://codevira.com/services/ai-integration",
  },
  openGraph: {
    title: "AI Integration Services | CodeVira Labs",
    description:
      "Bring AI into your business with intelligent automation, custom AI agents, chatbots, and seamless system integrations.",
    url: "https://codevira.com/services/ai-integration",
    siteName: "CodeVira Labs",
    type: "website",
    images: [
      {
        url: "https://codevira.com/ai-integration.png",
        width: 1200,
        height: 630,
        alt: "AI Integration Services by CodeVira Labs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Integration Services | CodeVira Labs",
    description:
      "Connect your business with AI-powered applications, intelligent agents, and automated workflows.",
    images: ["https://codevira.com/ai-integration.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function AIIntegrationPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* HERO */}
      <ServiceHero
        title="AI Integration That Makes Business Smarter"
        description="Bring artificial intelligence into your existing business systems. We integrate AI-powered tools, intelligent agents, and automated workflows to simplify operations, improve customer experiences, and unlock new possibilities."
        image="/ai.png"
        tags={[
          "AI Automation",
          "AI Chatbots",
          "Custom AI Agents",
          "LLM Integration",
          "Intelligent Workflows",
        ]}
      />

      {/* WHY AI INTEGRATION */}
      <WhyChooseUs
        title="Make AI Work for Your Business"
        description="AI delivers value when it solves real business problems. We help organisations identify practical AI opportunities and integrate intelligent solutions into their existing applications, workflows, and customer experiences."
        items={[
          {
            title: "Automate Repetitive Work",
            description:
              "Reduce manual effort by connecting AI with everyday business processes, data sources, and operational tools.",
          },
          {
            title: "Improve Customer Experiences",
            description:
              "Build intelligent assistants that help customers find information, get support, and interact with your business.",
          },
          {
            title: "Make Better Use of Business Data",
            description:
              "Connect AI models with relevant business information to support document analysis, knowledge retrieval, and insights.",
          },
          {
            title: "Connect Your Existing Systems",
            description:
              "Integrate AI capabilities into websites, applications, CRMs, internal platforms, and third-party services.",
          },
        ]}
      />

      {/* AI SHOWCASE */}
      {/* <ProductShowcase
        title="Connect Intelligence With Your Business Systems"
        description="From AI-powered customer support to intelligent internal workflows, we develop integrations that make your existing technology more capable and useful."
      /> */}

      {/* SERVICES */}
      <div id="services">
        <ServicesSection
          title="Our AI Integration Services"
          description="Explore practical AI solutions designed to connect your technology, automate processes, and create smarter digital experiences."
          services={[
            {
              label: "AI Chatbot Integration",
              text: "Integrate conversational AI into your website, applications, and customer support channels to provide intelligent assistance.",
              points: [
                "Website AI chatbots",
                "Customer support assistants",
                "Knowledge-based question answering",
              ],
            },
            {
              label: "Custom AI Agent Development",
              text: "Build AI agents that can understand instructions, use connected tools, retrieve information, and perform defined business tasks.",
              points: [
                "Tool-enabled AI agents",
                "Multi-step task automation",
                "Agent workflows and orchestration",
              ],
            },
            {
              label: "Generative AI Integration",
              text: "Connect large language models with your applications to introduce intelligent content generation, summarisation, and assistance.",
              points: [
                "OpenAI API integration",
                "LLM provider integration",
                "AI-powered content generation",
              ],
            },
            {
              label: "AI Workflow Automation",
              text: "Integrate AI into business workflows to reduce repetitive tasks and improve coordination between systems.",
              points: [
                "Automated data processing",
                "Intelligent task routing",
                "Workflow automation",
              ],
            },
            {
              label: "RAG & Knowledge Base Integration",
              text: "Connect AI models with your business documents and knowledge sources to generate context-aware responses.",
              points: [
                "Retrieval-Augmented Generation",
                "Document-based AI search",
                "Vector database integration",
              ],
            },
            {
              label: "CRM & Business Software Integration",
              text: "Connect AI capabilities with business platforms to support lead management, customer communication, and operational workflows.",
              points: [
                "CRM AI integration",
                "Lead qualification workflows",
                "Business application integrations",
              ],
            },
            {
              label: "AI Document Processing",
              text: "Use AI to extract, classify, summarise, and process information from business documents and files.",
              points: [
                "Document data extraction",
                "Intelligent document classification",
                "AI-powered summarisation",
              ],
            },
            {
              label: "AI Consulting & Implementation",
              text: "Identify suitable AI use cases, select technologies, and plan integrations around your business requirements.",
              points: [
                "AI readiness assessment",
                "Technology and model selection",
                "AI implementation strategy",
              ],
            },
          ]}
        />
      </div>

      {/* BUSINESS IMPACT */}
      <BusinessImpact
        title="Turn AI Capabilities Into Business Value"
        description="AI integration is about more than adding a chatbot. It is about connecting intelligence with the systems and processes your business already depends on."
        photo={{
          src: "https://i.pinimg.com/1200x/d0/98/bc/d098bc7c099234321ed0e832721fc3f6.jpg",
          title: "Intelligence Across Your Business",
          text: "Connect AI models, applications, data, and workflows in one practical ecosystem.",
        }}
        stat={{
          value: "AI-Powered",
          text: "Smarter workflows and connected digital experiences for your business.",
        }}
        feature={{
          value: "AI",
          caption: "Intelligent integration",
          tag: "BUSINESS AUTOMATION",
          title: "Make Your Systems More Intelligent",
          text: "Combine AI models, APIs, business data, and automation to create solutions that address real operational challenges.",
          linkLabel: "Explore Our Services",
          href: "#services",
        }}
        journey={{
          title: "From AI Possibility to Practical Implementation",
          text: "Build an AI ecosystem that connects technology with everyday business needs.",
          points: [
            {
              title: "Connect",
              text: "Integrate AI models with your applications, databases, APIs, and business tools.",
            },
            {
              title: "Automate",
              text: "Use intelligent workflows and agents to support defined tasks and business processes.",
            },
          ],
        }}
        support={{
          value: "Ongoing",
          text: "Integration support, workflow improvements, monitoring, and AI solution optimisation.",
        }}
      />

      {/* PROCESS */}
      <ProcessTimeline
        title="Our AI Integration Process"
        description="A structured approach to identifying AI opportunities, selecting the right technologies, and integrating intelligent solutions into your business."
        buttonLabel="Discuss Your AI Project"
        buttonHref="/contact-us"
        steps={[
          {
            title: "Understand Business Requirements",
            text: "We study your existing systems, business challenges, workflows, and identify where AI can provide practical value.",
          },
          {
            title: "Plan AI Architecture",
            text: "We select suitable AI models, APIs, data sources, and integration methods based on your requirements.",
          },
          {
            title: "Develop & Integrate",
            text: "We build AI-powered features and connect them with your applications, databases, and third-party platforms.",
          },
          {
            title: "Test & Validate",
            text: "We evaluate response quality, workflow behaviour, integration reliability, security, and performance.",
          },
          {
            title: "Deploy & Optimise",
            text: "We deploy the solution, monitor its behaviour, and improve the integration as your business requirements evolve.",
          },
        ]}
      />

      {/* WHY CODEVIRA */}
      <WhyChooseUs2 />
    </div>
  );
}