import ServiceHero from "@/component/ServiceHero";
import CloudBeforeAfter from "@/component/ui/BefoAft";
import BusinessImpact from "@/component/ui/BusinessImpact";
import ProcessTimeline from "@/component/ui/ProcessTimeline";
import ProductShowcase from "@/component/ui/ProductShowCase";
import ServicesSection from "@/component/ui/ServicesSection";
import WhyChooseUs from "@/component/ui/WhyChooseUs";
import WhyChooseUs2 from "@/component/ui/WhyChooseUss";

export const metadata = {
  title: "Managed IT Services | IT Support & Infrastructure Management | CodeVira",
  description:
    "Keep your business technology reliable, secure and efficient with CodeVira's managed IT services. Get proactive IT support, infrastructure management, cybersecurity and ongoing maintenance.",
  keywords: [
    "managed IT services",
    "IT support services",
    "IT infrastructure management",
    "outsourced IT support",
    "IT maintenance",
    "network management",
    "server management",
    "IT helpdesk support",
    "cybersecurity services",
    "business IT solutions",
  ],
  authors: [{ name: "CodeVira" }],
  creator: "CodeVira",
  publisher: "CodeVira",
  metadataBase: new URL("https://codevira.com"),
  alternates: {
    canonical: "https://codevira.com/services/managed-it-services",
  },
  openGraph: {
    title: "Managed IT Services | CodeVira",
    description:
      "Proactive IT support, infrastructure management and security services to keep your business running smoothly.",
    url: "https://codevira.com/services/managed-it-services",
    siteName: "CodeVira",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "CodeVira Managed IT Services",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Managed IT Services | CodeVira",
    description:
      "Reliable IT support and infrastructure management for growing businesses.",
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

export default function ManagedITServices() {
  return (
    <div className="min-h-screen items-center justify-center bg-[#f4f5f8] font-sans dark:bg-black">

      <ServiceHero
        title="Managed IT Services & Support"
        description="Keep your business technology running smoothly with reliable managed IT services. We help businesses manage their IT infrastructure, resolve technical issues, strengthen security and maintain reliable systems through proactive monitoring and ongoing support."
        image="/maqn.png"
        imageAlt="Managed IT services and business technology infrastructure"
        tags={[
          "IT Support & Helpdesk",
          "Infrastructure Management",
          "Network & Server Management",
          "Cybersecurity",
          "IT Monitoring & Maintenance",
        ]}
        primaryCta={{
          label: "Book a Call",
          href: "/contact-us",
        }}
        secondaryCta={{
          label: "View Our Work",
          href: "/work",
        }}
        reviewText="Trusted IT support for reliable business operations"
        clients={[]}
      />

      <CloudBeforeAfter />

      <WhyChooseUs
        title="Why Businesses Choose Our Managed IT Services"
        description="Unresolved technical issues, security risks and unreliable infrastructure can interrupt business operations. We provide proactive IT management to keep your systems secure, stable and ready for growth."
        items={[
          {
            title: "Frequent IT Issues Disrupt Your Work",
            description:
              "Recurring technical problems can affect employee productivity and business operations. We provide troubleshooting, maintenance and ongoing support to minimise disruptions.",
          },
          {
            title: "Your IT Infrastructure Needs Better Management",
            description:
              "Managing servers, networks, devices and software can become complicated as your business grows. We help maintain your IT environment and keep systems running efficiently.",
          },
          {
            title: "Security Risks Are Increasing",
            description:
              "Unprotected systems and outdated software can expose your business to security threats. We help strengthen your IT security through updates, access controls and monitoring.",
          },
          {
            title: "You Need Reliable Technical Support",
            description:
              "Without dedicated IT support, employees can lose valuable time resolving technical issues. Our support services help your team get assistance when they need it.",
          },
          {
            title: "System Downtime Affects Productivity",
            description:
              "Unexpected server, network or application failures can interrupt important business activities. We focus on proactive monitoring and maintenance to improve system reliability.",
          },
          {
            title: "IT Costs Are Difficult to Manage",
            description:
              "Unplanned repairs and inefficient IT operations can increase expenses. We help businesses plan IT maintenance, manage resources and make informed technology decisions.",
          },
        ]}
      />

      <ProductShowcase
        slides={[
          {
            name: "IT Support & Helpdesk",
            text: "Give your employees dependable technical assistance with troubleshooting, software support and resolution of everyday IT issues.",
            image:
              "https://images.pexels.com/photos/1181354/pexels-photo-1181354.jpeg?auto=compress&cs=tinysrgb&w=1200",
          },
          {
            name: "IT Infrastructure Management",
            text: "Manage your servers, systems, devices and business infrastructure to maintain a stable and efficient technology environment.",
            image:
              "https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg?auto=compress&cs=tinysrgb&w=1200",
          },
          {
            name: "Network & Server Management",
            text: "Maintain network connectivity, server performance and infrastructure availability through regular monitoring and maintenance.",
            image:
              "https://images.pexels.com/photos/2881232/pexels-photo-2881232.jpeg?auto=compress&cs=tinysrgb&w=1200",
          },
          {
            name: "IT Security & Monitoring",
            text: "Protect business systems with security monitoring, software updates, access management and proactive maintenance.",
            image:
              "https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=1200",
          },
        ]}
      />

      <ServicesSection
        title="Managed IT Services We Offer"
        description="From everyday technical support to complete IT infrastructure management, we provide services that help businesses maintain secure, reliable and efficient technology operations."
        services={[
          {
            label: "IT Support & Helpdesk Services",
            text: "Get dependable technical support for your employees, systems and business applications to minimise interruptions and improve productivity.",
            points: [
              "Remote IT support",
              "Technical troubleshooting",
              "Software installation and support",
              "Employee IT assistance",
            ],
          },
          {
            label: "IT Infrastructure Management",
            text: "Keep your business IT environment organised, maintained and operating efficiently with ongoing infrastructure management.",
            points: [
              "IT infrastructure monitoring",
              "Hardware and software management",
              "System maintenance",
              "IT asset management",
            ],
          },
          {
            label: "Network Management",
            text: "Maintain reliable and secure business connectivity through network configuration, monitoring and troubleshooting.",
            points: [
              "Network configuration",
              "Router and firewall management",
              "Network performance monitoring",
              "Connectivity troubleshooting",
            ],
          },
          {
            label: "Server Management",
            text: "Maintain server performance, availability and security with regular administration, updates and proactive monitoring.",
            points: [
              "Server configuration",
              "Server monitoring",
              "Operating system updates",
              "Server performance optimisation",
            ],
          },
          {
            label: "IT Security Management",
            text: "Strengthen your business technology environment with security controls, regular updates and protection against common IT risks.",
            points: [
              "Endpoint security management",
              "Firewall configuration",
              "Access control management",
              "Security updates and monitoring",
            ],
          },
          {
            label: "Cloud & Email Management",
            text: "Manage cloud platforms and business email systems to support secure communication, collaboration and access to business resources.",
            points: [
              "Microsoft 365 management",
              "Google Workspace support",
              "Cloud account administration",
              "Business email configuration",
            ],
          },
          {
            label: "Backup & Disaster Recovery",
            text: "Protect important business information with backup planning, recovery procedures and data restoration support.",
            points: [
              "Automated backup configuration",
              "Data backup monitoring",
              "Disaster recovery planning",
              "Data restoration support",
            ],
          },
          {
            label: "IT Maintenance & Consulting",
            text: "Improve your IT operations with regular system maintenance, technology recommendations and ongoing infrastructure planning.",
            points: [
              "Preventive IT maintenance",
              "Software and system updates",
              "IT infrastructure assessment",
              "Technology planning and consulting",
            ],
          },
        ]}
      />

      <BusinessImpact
        title="The Business Impact of Managed IT Services"
        description="Reliable IT management helps your business reduce technical disruptions, improve employee productivity, strengthen security and maintain technology that supports long-term growth."
        photo={{
          src: "https://images.pexels.com/photos/3182773/pexels-photo-3182773.jpeg?auto=compress&cs=tinysrgb&w=1200",
          title: "Technology That Keeps Business Moving",
          text: "A well-managed IT environment helps employees stay productive and business operations remain connected.",
        }}
        stat={{
          value: "24/7",
          text: "Monitoring options help identify infrastructure issues and support timely responses to potential disruptions.",
        }}
        feature={{
          value: "IT",
          caption: "Proactive infrastructure management",
          tag: "Managed IT / Business Continuity",
          title: "Stay Ahead of IT Problems",
          text: "Monitor systems, maintain infrastructure and address technical issues before they become bigger operational challenges.",
          linkLabel: "Explore our services",
          href: "#services",
        }}
        journey={{
          title: "Build a More Reliable IT Environment",
          text: "Move from reactive troubleshooting to a structured IT management approach that supports your daily business operations.",
          points: [
            {
              title: "IT Assessment",
              text: "Review your existing infrastructure, systems and support requirements.",
            },
            {
              title: "Ongoing IT Management",
              text: "Monitor, maintain and improve your technology environment.",
            },
          ],
        }}
        support={{
          value: "Reliable",
          text: "Keep your business systems maintained with technical support, security updates, infrastructure monitoring and ongoing IT assistance.",
        }}
      />

      <ProcessTimeline
        title="Our Managed IT Services Process"
        description="We follow a proactive approach to understand your IT environment, identify potential issues, manage your infrastructure and provide continuous support to keep your business technology reliable."
        buttonLabel="Discuss Your IT Requirements"
        buttonHref="/contact-us"
        steps={[
          {
            title: "Assess Your IT Environment",
            text: "Understand your existing infrastructure, hardware, software, networks and business requirements to identify technology gaps and support needs.",
          },
          {
            title: "Plan Your IT Management Strategy",
            text: "Create an IT management plan covering infrastructure maintenance, support requirements, security priorities and monitoring procedures.",
          },
          {
            title: "Implement & Configure Systems",
            text: "Set up monitoring, security controls, backup processes and IT management tools to establish a reliable technology environment.",
          },
          {
            title: "Monitor & Maintain Infrastructure",
            text: "Monitor system performance, manage updates, troubleshoot technical issues and perform regular maintenance to reduce disruptions.",
          },
          {
            title: "Review & Improve",
            text: "Evaluate IT performance, identify improvement opportunities and adapt your IT management strategy as your business requirements evolve.",
          },
        ]}
      />

      <WhyChooseUs2 />
    </div>
  );
}