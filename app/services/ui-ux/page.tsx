import ServiceHero from "@/component/ServiceHero";
import BusinessImpact from "@/component/ui/BusinessImpact";
import ProcessTimeline from "@/component/ui/ProcessTimeline";
import ProductShowcase from "@/component/ui/ProductShowCase";
import ServicesSection from "@/component/ui/ServicesSection";
import WhyChooseUs from "@/component/ui/WhyChooseUs";
import WhyChooseUs2 from "@/component/ui/WhyChooseUss";

export const metadata = {
  title: "UI/UX Design Services | Website & App Design | CodeVira",
  description:
    "Create intuitive, engaging and user-friendly digital experiences with CodeVira's UI/UX design services. We design websites, mobile apps, dashboards and digital products around your users and business goals.",
  keywords: [
    "UI UX design services",
    "UI design agency",
    "UX design services",
    "website UI UX design",
    "mobile app design",
    "user experience design",
    "user interface design",
    "wireframing and prototyping",
    "product design services",
    "responsive web design",
  ],
  authors: [{ name: "CodeVira" }],
  creator: "CodeVira",
  publisher: "CodeVira",
  metadataBase: new URL("https://codevira.com"),
  alternates: {
    canonical: "https://codevira.com/services/ui-ux-design",
  },
  openGraph: {
    title: "UI/UX Design Services | CodeVira",
    description:
      "Design intuitive websites, mobile apps and digital products with user-focused UI/UX design.",
    url: "https://codevira.com/services/ui-ux-design",
    siteName: "CodeVira",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "CodeVira UI/UX Design Services",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "UI/UX Design Services | CodeVira",
    description:
      "Create engaging digital experiences with user-focused UI/UX design.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  robots: {
    index: true,
    follow: true,
  },
  category: "technology",
};

export default function UIUXDesign() {
  return (
    <div className="min-h-screen items-center justify-center bg-[#f4f5f8] font-sans dark:bg-black">

      <ServiceHero
        title="UI/UX Design Services"
        description="Create meaningful digital experiences that look beautiful and work effortlessly. We design intuitive websites, mobile applications and digital products through user research, thoughtful interfaces, interactive prototypes and user-focused design strategies."
        image="/ui.png"
        imageAlt="Modern user interface and user experience design workspace"
        tags={[
          "UI Design",
          "UX Research",
          "Website Design",
          "Mobile App Design",
          "Wireframing & Prototyping",
        ]}
        primaryCta={{
          label: "Start Your Design Project",
          href: "/contact-us",
        }}
        secondaryCta={{
          label: "View Our Work",
          href: "/work",
        }}
        reviewText="Creating intuitive digital experiences for growing businesses"
        clients={[]}
      />

      <WhyChooseUs
        title="Why Businesses Choose Our UI/UX Design Services"
        description="A confusing interface, inconsistent design and poor user experience can make it difficult for customers to connect with your product. We create user-focused designs that make digital experiences simpler, clearer and more engaging."
        items={[
          {
            title: "Users Find Your Website Difficult to Navigate",
            description:
              "Complicated navigation and unclear layouts can frustrate visitors. We design intuitive user journeys that help people find information and complete actions easily.",
          },
          {
            title: "Your Design Does Not Reflect Your Brand",
            description:
              "Inconsistent colours, typography and visual elements can weaken your brand identity. We create cohesive interfaces that communicate your brand clearly.",
          },
          {
            title: "Your Website Is Not Mobile Friendly",
            description:
              "Users expect seamless experiences across devices. We design responsive interfaces that adapt to mobile phones, tablets and desktop screens.",
          },
          {
            title: "Customers Struggle to Complete Actions",
            description:
              "Unclear forms, confusing layouts and unnecessary steps can affect conversions. We simplify interactions and design clear paths towards important actions.",
          },
          {
            title: "Your Product Needs a Better User Experience",
            description:
              "Complex applications can overwhelm users. We focus on usability, information architecture and interaction design to make products easier to understand and use.",
          },
          {
            title: "Your Design Process Lacks Direction",
            description:
              "Starting development without a clear design plan can lead to costly changes. We use wireframes, prototypes and design systems to align teams before implementation.",
          },
        ]}
      />

      <ProductShowcase
        slides={[
          {
            name: "Website UI/UX Design",
            text: "Design modern, responsive websites with clear layouts, intuitive navigation and engaging visual experiences that reflect your brand.",
            image:
              "https://i.pinimg.com/1200x/68/fb/7f/68fb7fcdd92f1567d27477e672733c22.jpg",
          },
          {
            name: "Mobile App Design",
            text: "Create user-friendly mobile experiences with intuitive screens, smooth navigation and consistent interface patterns.",
            image:
              "https://i.pinimg.com/1200x/10/05/df/1005dfae989f2758630aefcc32e6a77d.jpg",
          },
          {
            name: "Wireframing & Prototyping",
            text: "Visualise your product before development with structured wireframes and interactive prototypes that help validate user journeys.",
            image:
              "https://i.pinimg.com/1200x/6e/43/ec/6e43ecc14556a987d3878accbc8fbf9b.jpg",
          },
          {
            name: "Dashboard & SaaS Design",
            text: "Design organised dashboards and SaaS interfaces that make complex information easier to understand and business tasks easier to complete.",
            image:
              "https://i.pinimg.com/736x/fe/7f/30/fe7f30d7a9e1bad91fa33311458ed5ff.jpg",
          },
        ]}
      />

      <ServicesSection
        title="UI/UX Design Services We Offer"
        description="From user research and wireframes to polished interfaces and interactive prototypes, we help businesses transform ideas into intuitive digital products."
        services={[
          {
            label: "Website UI/UX Design",
            text: "Create visually appealing and user-friendly websites that communicate your brand and make it easy for visitors to explore your business.",
            points: [
              "Website layout design",
              "Responsive interface design",
              "Landing page design",
              "Website navigation and structure",
            ],
          },
          {
            label: "Mobile App UI/UX Design",
            text: "Design intuitive mobile applications that provide smooth experiences across different screen sizes and platforms.",
            points: [
              "Android app design",
              "iOS app design",
              "Mobile user journeys",
              "App interface design",
            ],
          },
          {
            label: "UX Research & Strategy",
            text: "Understand your users, their needs and their challenges to create digital experiences based on real user requirements.",
            points: [
              "User research",
              "User personas",
              "User journey mapping",
              "Information architecture",
            ],
          },
          {
            label: "Wireframing & Prototyping",
            text: "Plan and visualise product layouts before development using structured wireframes and interactive prototypes.",
            points: [
              "Low-fidelity wireframes",
              "High-fidelity wireframes",
              "Interactive prototypes",
              "User flow design",
            ],
          },
          {
            label: "Dashboard & SaaS Design",
            text: "Build clear and organised interfaces for complex platforms, business dashboards and software products.",
            points: [
              "Admin dashboard design",
              "SaaS product interfaces",
              "Data visualisation layouts",
              "User management interfaces",
            ],
          },
          {
            label: "Design Systems",
            text: "Create consistent design foundations that make your product easier to maintain and expand as your business grows.",
            points: [
              "Reusable UI components",
              "Typography and colour systems",
              "Design guidelines",
              "Component libraries",
            ],
          },
          {
            label: "Website & App Redesign",
            text: "Improve existing digital products with modern interfaces, better usability and more consistent visual experiences.",
            points: [
              "UI design audits",
              "UX improvement recommendations",
              "Visual redesign",
              "Responsive improvements",
            ],
          },
          {
            label: "Usability Testing",
            text: "Evaluate how users interact with your product and identify opportunities to improve navigation, clarity and overall usability.",
            points: [
              "Usability evaluation",
              "User feedback analysis",
              "Interaction testing",
              "Design improvements",
            ],
          },
        ]}
      />

      <BusinessImpact
        title="The Business Impact of Great UI/UX Design"
        description="A thoughtful user experience helps customers understand your product, navigate with confidence and interact with your business more easily. Good design brings clarity to every digital touchpoint."
        photo={{
          src: "https://i.pinimg.com/1200x/cd/6b/89/cd6b89ab0a50905251aed3a40a983223.jpg",
          title: "Design That Connects With Users",
          text: "Consistent visual design and intuitive interactions create digital experiences that feel natural and easy to use.",
        }}
        stat={{
          value: "User",
          text: "Focused design puts customer needs, usability and accessibility at the centre of your digital product.",
        }}
        feature={{
          value: "UX",
          caption: "User experience optimisation",
          tag: "UI/UX / Product Design",
          title: "Turn Complex Ideas Into Simple Experiences",
          text: "Create clear user journeys, consistent interfaces and meaningful interactions that make your digital products easier to use.",
          linkLabel: "Explore our services",
          href: "#services",
        }}
        journey={{
          title: "From Idea to Interactive Experience",
          text: "Transform your product vision into a structured design with a clear visual direction and user-friendly interactions.",
          points: [
            {
              title: "Understand Your Users",
              text: "Research user needs, business goals and product requirements.",
            },
            {
              title: "Design & Prototype",
              text: "Create polished interfaces and interactive prototypes ready for development.",
            },
          ],
        }}
        support={{
          value: "Intuitive",
          text: "Build consistent digital experiences with thoughtful layouts, accessible design patterns and easy-to-understand interactions.",
        }}
      />

      <ProcessTimeline
        title="Our UI/UX Design Process"
        description="We follow a user-centred design process to understand your audience, structure the experience, create engaging interfaces and validate designs before development begins."
        buttonLabel="Discuss Your Design Project"
        buttonHref="/contact-us"
        steps={[
          {
            title: "Understand Your Business & Users",
            text: "Learn about your business goals, target audience, product requirements and user challenges to establish a clear design direction.",
          },
          {
            title: "Research & Plan the Experience",
            text: "Study user needs, define user journeys, organise information architecture and plan the structure of your digital product.",
          },
          {
            title: "Create Wireframes & Visual Designs",
            text: "Develop wireframes and polished interface designs covering layouts, typography, colours, components and responsive behaviour.",
          },
          {
            title: "Build Interactive Prototypes",
            text: "Connect screens into interactive prototypes to demonstrate user flows, test interactions and gather feedback before development.",
          },
          {
            title: "Test, Refine & Handoff",
            text: "Review usability, refine the interface based on feedback and prepare design files, components and specifications for development.",
          },
        ]}
      />

      <WhyChooseUs2 />
    </div>
  );
}