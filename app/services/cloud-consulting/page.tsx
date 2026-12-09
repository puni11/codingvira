import ServiceHero from "@/component/ServiceHero";
import CloudBeforeAfter from "@/component/ui/BefoAft";
import BeforeAfter from "@/component/ui/BeforAfter";
import BusinessImpact from "@/component/ui/BusinessImpact";
import ProcessTimeline from "@/component/ui/ProcessTimeline";
import ProductShowcase from "@/component/ui/ProductShowCase";
import ServicesSection from "@/component/ui/ServicesSection";
import TrustedWorldwide from "@/component/ui/TrustedWorldwide";
import WhyChooseUs from "@/component/ui/WhyChooseUs";
import WhyChooseUs2 from "@/component/ui/WhyChooseUss";

export const metadata = {
  title: "CodeVira - cloud solutions, DevOps services, and website development",
  description:
    "CodeVira is a leading provider of managed DevOps services, website development, and cloud solutions. We help businesses streamline their operations, enhance their online presence, and leverage the power of the cloud to achieve their goals.",

  keywords: [
    "DevOps services",
    "website development",
    "cloud solutions",
    "managed services",
    "cloud migration",
    "infrastructure as code",
    "CI/CD pipelines",
    "cloud security",
    "cloud consulting",
  ],

  authors: [{ name: "CodeVira" }],
  creator: "CodeVira",
  publisher: "CodeVira",

  metadataBase: new URL("https://codevira.com"),

  alternates: {
    canonical: "https://codevira.com",
  },

  openGraph: {
    title: "CodeVira - Cloud Solutions, DevOps Services, and Website Development",
    description:
      "CodeVira is a leading provider of managed DevOps services, website development, and cloud solutions. We help businesses streamline their operations, enhance their online presence, and leverage the power of the cloud to achieve their goals.",
    url: "https://codevira.com",
    siteName: "CodeVira",
    images: [
      {
        url: "/og-image.jpg", // put inside public folder
        width: 1200,
        height: 630,
        alt: "CodeVira - Cloud Solutions, DevOps Services, and Website Development",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "CodeVira - Cloud Solutions, DevOps Services, and Website Development",
    description:
      "CodeVira is a leading provider of managed DevOps services, website development, and cloud solutions. We help businesses streamline their operations, enhance their online presence, and leverage the power of the cloud to achieve their goals.",
    images: ["/og-image.jpg"],
  },

  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },

  themeColor: "#2563eb",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  category: "technology",
};

export default function Home() {
  
  return (
    <div className="min-h-screen items-center justify-center bg-[#f4f5f8] font-sans dark:bg-black">
   <ServiceHero
        title="Cloud Consulting & Infrastructure Services"
        description="Build a secure, scalable and reliable cloud infrastructure for your business. We help businesses modernise their IT environments, optimise cloud performance, reduce infrastructure costs and accelerate digital transformation."
        image="/clo.png"
        imageAlt="Cloud computing infrastructure with connected servers and digital cloud technology"
        tags={[
          "Cloud Consulting",
          "Cloud Migration",
          "Cloud Infrastructure Management",
          "DevOps & Automation",
          "Cloud Security & Optimisation",
        ]}
        primaryCta={{
          label: "Book a Call",
          href: "/contact-us",
        }}
        secondaryCta={{
          label: "View Our Work",
          href: "/work",
        }}
        reviewText="Trusted by businesses to build scalable cloud solutions"
        clients={[]}
      />
   <CloudBeforeAfter/>
  <WhyChooseUs
  title="Why Businesses Choose Our Cloud Consulting Services"
  description="Unreliable infrastructure, rising cloud costs and security risks can slow your business down. We help you build, manage and optimise a cloud environment that supports long-term growth."
  items={[
    {
      title: "Your Infrastructure Cannot Scale",
      description:
        "Growing workloads can put pressure on traditional infrastructure. We design scalable cloud environments that adapt to your business needs without compromising performance.",
    },
    {
      title: "Cloud Costs Keep Increasing",
      description:
        "Unused resources and inefficient configurations can inflate your cloud bills. We analyse your infrastructure, optimise resource usage and help control ongoing cloud costs.",
    },
    {
      title: "Your Cloud Migration Feels Risky",
      description:
        "Moving applications and data can cause downtime or disruption. We plan and execute cloud migrations carefully to protect business continuity and data integrity.",
    },
    {
      title: "Security And Compliance Are Concerns",
      description:
        "Misconfigured cloud resources can expose sensitive business data. We implement security best practices, access controls, monitoring and infrastructure protection.",
    },
    {
      title: "Applications Experience Downtime",
      description:
        "Infrastructure failures and performance bottlenecks affect customer experience. We improve reliability through monitoring, backups, high availability and disaster recovery planning.",
    },
    {
      title: "Your IT Team Needs Expert Support",
      description:
        "Managing cloud infrastructure requires ongoing technical expertise. We provide cloud management, DevOps automation and infrastructure support to keep your systems running smoothly.",
    },
  ]}
/>
   <ProductShowcase slides={[
  {
    name: "Cloud Infrastructure",
    text: "Build reliable, scalable and high-performance cloud environments with AWS, Microsoft Azure and Google Cloud to support your business growth.",
    image:
      "https://images.pexels.com/photos/37605910/pexels-photo-37605910.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    name: "Cloud Migration",
    text: "Move your applications, databases and business workloads to the cloud with a carefully planned migration that minimises downtime and disruption.",
    image:
      "https://images.pexels.com/photos/4508751/pexels-photo-4508751.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    name: "DevOps & Automation",
    text: "Streamline development and deployment with Docker, Kubernetes, CI/CD pipelines and infrastructure automation for faster, more reliable releases.",
    image:
      "https://images.pexels.com/photos/5480781/pexels-photo-5480781.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    name: "Cloud Security & Management",
    text: "Protect your cloud infrastructure with security monitoring, access management, backups and ongoing optimisation to keep your systems secure and efficient.",
    image:
      "https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
]} />
  <ServicesSection
  title="Cloud Consulting Services We Offer"
  description="From cloud migration and infrastructure setup to security, DevOps and ongoing management, we help businesses build reliable, scalable and cost-efficient cloud environments."
  services={[
    {
      label: "Cloud Infrastructure Setup",
      text: "Build secure, scalable and high-performance cloud infrastructure tailored to your business requirements.",
      points: [
        "AWS infrastructure",
        "Microsoft Azure",
        "Google Cloud Platform",
        "Server configuration",
      ],
    },
    {
      label: "Cloud Migration",
      text: "Move your applications, databases and business workloads to the cloud with minimal downtime and disruption.",
      points: [
        "Application migration",
        "Database migration",
        "Cloud-to-cloud migration",
        "Data transfer",
      ],
    },
    {
      label: "Cloud Architecture & Consulting",
      text: "Design the right cloud architecture to improve performance, reliability, scalability and infrastructure efficiency.",
      points: [
        "Cloud architecture design",
        "Infrastructure planning",
        "Scalability planning",
        "Technology consulting",
      ],
    },
    {
      label: "DevOps & Automation",
      text: "Accelerate software delivery through automated development, testing and deployment workflows.",
      points: [
        "CI/CD pipelines",
        "Docker & Kubernetes",
        "GitHub Actions",
        "Infrastructure as Code",
      ],
    },
    {
      label: "Cloud Security & Compliance",
      text: "Protect your cloud environment with security controls, access management and continuous monitoring.",
      points: [
        "Identity & access management",
        "Firewall configuration",
        "Security monitoring",
        "Backup & recovery",
      ],
    },
    {
      label: "Cloud Cost Optimisation",
      text: "Reduce unnecessary cloud spending by analysing resource usage and improving infrastructure efficiency.",
      points: [
        "Resource optimisation",
        "Cost monitoring",
        "Usage analysis",
        "Performance optimisation",
      ],
    },
    {
      label: "Managed Cloud Services",
      text: "Keep your cloud infrastructure reliable with proactive monitoring, maintenance and ongoing technical support.",
      points: [
        "24/7 monitoring options",
        "Server maintenance",
        "Performance management",
        "Technical support",
      ],
    },
    {
      label: "Backup & Disaster Recovery",
      text: "Prepare your business for unexpected failures with reliable backup strategies and disaster recovery planning.",
      points: [
        "Automated backups",
        "Disaster recovery planning",
        "Data restoration",
        "Business continuity",
      ],
    },
  ]}
/>
   <BusinessImpact
  title="The Business Impact of Cloud Consulting"
  description="The right cloud strategy helps your business scale faster, improve system reliability, strengthen security and control infrastructure costs."
  photo={{
    src: "https://images.pexels.com/photos/7316743/pexels-photo-7316743.jpeg",
    title: "Infrastructure Built for Growth",
    text: "Scalable cloud infrastructure keeps your applications, data and business operations connected and accessible.",
  }}
  stat={{
    value: "24/7",
    text: "Cloud infrastructure monitoring helps keep your critical business systems available around the clock.",
  }}
  feature={{
    value: "Cloud",
    caption: "Infrastructure optimisation",
    tag: "Cloud / Cost Efficiency",
    title: "Optimise Your Cloud Infrastructure",
    text: "Identify unused resources, improve infrastructure utilisation and manage cloud expenses efficiently.",
    linkLabel: "Explore our services",
    href: "#services",
  }}
  journey={{
    title: "Simplify Your Cloud Migration",
    text: "Move from traditional infrastructure to modern cloud environments with a structured migration strategy.",
    points: [
      {
        title: "Infrastructure Assessment",
        text: "Evaluate existing systems and workloads.",
      },
      {
        title: "Cloud Migration",
        text: "Move applications and data with minimal disruption.",
      },
    ],
  }}
  support={{
    value: "Secure",
    text: "Strengthen your cloud environment with access controls, monitoring, backups and security best practices.",
  }}
/>
   <ProcessTimeline
  title="Our Cloud Consulting Process"
  description="We follow a structured approach to understand your infrastructure, plan the right cloud strategy, migrate your workloads and optimise your cloud environment for performance, security and scalability."
  buttonLabel="Discuss Your Cloud Project"
  buttonHref="#contact"
  steps={[
    {
      title: "Assess Your Infrastructure",
      text: "Understand your existing IT infrastructure, applications, workloads and business requirements to identify opportunities for cloud adoption and improvement.",
    },
    {
      title: "Plan Your Cloud Strategy",
      text: "Choose the right cloud platform and architecture based on your goals, security requirements, scalability needs and budget.",
    },
    {
      title: "Design the Cloud Architecture",
      text: "Create a detailed infrastructure plan covering networking, storage, databases, access management, security and disaster recovery.",
    },
    {
      title: "Migrate and Implement",
      text: "Move applications, databases and workloads to the cloud with a planned migration strategy that minimises downtime and business disruption.",
    },
    {
      title: "Monitor and Optimise",
      text: "Continuously monitor infrastructure performance, strengthen security, optimise cloud costs and provide ongoing technical support.",
    },
  ]}
/>
   <WhyChooseUs2 />
    </div>
  );
}
