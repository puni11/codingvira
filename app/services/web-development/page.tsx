import ServiceHero from "@/component/ServiceHero";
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
  const slides2 = [
  { name: "Sales CRM", text: "Track every lead, follow-up and deal in one place, so your sales team always knows what to do next.", image: "https://i.pinimg.com/1200x/58/b7/e5/58b7e5cfaa64e1ac05efc564d54f345e.jpg" },
  { name: "Website design", text: "Clean, on-brand websites that explain what you do and make it easy for visitors to get in touch.", image: "https://i.pinimg.com/736x/89/4d/32/894d32b3342a0638dc022aa606496d5a.jpg" },
  { name: "Web development", text: "Fast, secure and responsive web applications, built to grow along with your business.", image: "https://i.pinimg.com/736x/b5/80/79/b580798cf2e0ad5de939cd0ab833952b.jpg" },
  { name: "App development", text: "Android and iOS apps that feel simple to use, from the first screen to checkout.", image: "https://i.pinimg.com/1200x/a2/fa/43/a2fa439788caefc3a5daeab7e68e0a2d.jpg" },
];
  return (
    <div className="min-h-screen items-center justify-center bg-[#f4f5f8] font-sans dark:bg-black">
   <ServiceHero />
   <BeforeAfter />
   <WhyChooseUs />
   <ProductShowcase slides={slides2} />
   <ServicesSection />
   <BusinessImpact />
   <ProcessTimeline />
   <WhyChooseUs2 />
    </div>
  );
}
