import ServiceHero from "@/component/ServiceHero";
import BusinessImpact from "@/component/ui/BusinessImpact";
import ProcessTimeline from "@/component/ui/ProcessTimeline";
import ProductShowcase from "@/component/ui/ProductShowCase";
import ServicesSection from "@/component/ui/ServicesSection";
import WhyChooseUs from "@/component/ui/WhyChooseUs";
import WhyChooseUs2 from "@/component/ui/WhyChooseUss";

export const metadata = {
  title: "SEO Services | Search Engine Optimization Agency | CodeVira",
  description:
    "Grow your online visibility with CodeVira's SEO services. We help businesses improve search rankings, attract relevant organic traffic and generate quality leads through technical SEO, on-page SEO, off-page SEO and content optimisation.",
  keywords: [
    "SEO services",
    "SEO agency",
    "search engine optimization",
    "technical SEO services",
    "on-page SEO",
    "off-page SEO",
    "local SEO services",
    "ecommerce SEO",
    "SEO content strategy",
    "website ranking services",
    "organic traffic growth",
  ],
  authors: [{ name: "CodeVira" }],
  creator: "CodeVira",
  publisher: "CodeVira",
  metadataBase: new URL("https://codevira.com"),
  alternates: {
    canonical: "https://codevira.com/services/seo",
  },
  openGraph: {
    title: "SEO Services | CodeVira",
    description:
      "Improve search visibility, attract relevant organic traffic and grow your business with strategic SEO services.",
    url: "https://codevira.com/services/seo",
    siteName: "CodeVira",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "CodeVira SEO Services",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SEO Services | CodeVira",
    description:
      "Build organic visibility and attract relevant customers with professional SEO services.",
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

export default function SEO() {
  return (
    <div className="min-h-screen items-center justify-center bg-[#f4f5f8] font-sans dark:bg-black">

      <ServiceHero
        title="SEO Services That Grow Your Business"
        description="Improve your search engine visibility and connect with customers actively looking for your products or services. Our SEO strategies combine technical optimisation, keyword research, quality content and authority building to help your website attract relevant organic traffic and business opportunities."
        image="/seo.png"
        imageAlt="Search engine optimization analytics and organic search growth"
        tags={[
          "Technical SEO",
          "On-Page SEO",
          "Off-Page SEO",
          "Local SEO",
          "SEO Content Strategy",
        ]}
        primaryCta={{
          label: "Get an SEO Consultation",
          href: "/contact-us",
        }}
        secondaryCta={{
          label: "View Our Work",
          href: "/work",
        }}
        reviewText="Helping businesses build stronger organic search visibility"
        clients={[]}
      />

      <WhyChooseUs
        title="Why Businesses Choose Our SEO Services"
        description="A website alone is not enough to attract customers. Without a clear SEO strategy, your business can miss valuable search opportunities. We identify search opportunities and improve your website's visibility, usability and relevance."
        items={[
          {
            title: "Your Website Is Not Ranking on Google",
            description:
              "Your potential customers may be searching for services you offer but finding your competitors instead. We identify ranking opportunities and optimise your website to improve search visibility.",
          },
          {
            title: "You Are Not Getting Enough Organic Traffic",
            description:
              "Poor keyword targeting, technical issues and weak content can limit organic traffic. We develop SEO strategies that attract relevant visitors with genuine interest in your offerings.",
          },
          {
            title: "Your Website Has Technical SEO Issues",
            description:
              "Slow pages, indexing problems and poor site structure can affect search performance. We identify technical issues and improve the foundations of your website.",
          },
          {
            title: "Your Content Is Not Reaching the Right Audience",
            description:
              "Content without proper keyword and search intent planning may struggle to attract relevant visitors. We create content strategies aligned with what your audience is searching for.",
          },
          {
            title: "Your Competitors Are Getting More Visibility",
            description:
              "Competitors may be capturing valuable search traffic through stronger content and authority. We analyse the competitive landscape and identify opportunities to strengthen your presence.",
          },
          {
            title: "Your SEO Efforts Are Not Generating Leads",
            description:
              "Traffic is only valuable when it reaches the right audience and supports business goals. We focus on relevant keywords, useful landing pages and conversion-focused optimisation.",
          },
        ]}
      />

      <ProductShowcase
        slides={[
          {
            name: "Technical SEO",
            text: "Improve your website's technical foundation with better crawlability, indexing, site structure and performance optimisation.",
            image:
              "https://images.pexels.com/photos/270637/pexels-photo-270637.jpeg?auto=compress&cs=tinysrgb&w=1200",
          },
          {
            name: "Keyword Research & Content SEO",
            text: "Discover relevant search opportunities and create content that matches user intent and addresses your audience's needs.",
            image:
              "https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=1200",
          },
          {
            name: "On-Page SEO",
            text: "Optimise website pages, headings, metadata, internal links and content structure to improve relevance and usability.",
            image:
              "https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=1200",
          },
          {
            name: "SEO Analytics & Reporting",
            text: "Track keyword visibility, organic traffic, technical performance and conversions to understand SEO progress and opportunities.",
            image:
              "https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=1200",
          },
        ]}
      />

      <ServicesSection
        title="SEO Services We Offer"
        description="From technical audits and keyword research to content optimisation and link building, we provide end-to-end SEO services designed to improve your website's search performance."
        services={[
          {
            label: "Technical SEO",
            text: "Improve the technical foundation of your website so search engines can efficiently discover, crawl and understand your pages.",
            points: [
              "Technical SEO audits",
              "Website crawlability and indexing",
              "Core Web Vitals optimisation",
              "XML sitemap and robots.txt",
            ],
          },
          {
            label: "On-Page SEO",
            text: "Optimise individual website pages to improve their relevance, structure and experience for both search engines and users.",
            points: [
              "Title and meta description optimisation",
              "Heading structure optimisation",
              "Internal linking",
              "Image and content optimisation",
            ],
          },
          {
            label: "Off-Page SEO & Link Building",
            text: "Strengthen your website's authority and online presence through relevant, quality-focused off-page SEO activities.",
            points: [
              "Link building strategy",
              "Backlink profile analysis",
              "Digital PR opportunities",
              "Brand mention monitoring",
            ],
          },
          {
            label: "Keyword Research & Strategy",
            text: "Identify search terms that align with your business offerings, audience interests and search intent.",
            points: [
              "Keyword research",
              "Search intent analysis",
              "Competitor keyword analysis",
              "Keyword mapping",
            ],
          },
          {
            label: "Local SEO",
            text: "Improve your visibility in location-based searches and help nearby customers discover your business.",
            points: [
              "Google Business Profile optimisation",
              "Local keyword targeting",
              "Local citations",
              "Location page optimisation",
            ],
          },
          {
            label: "E-commerce SEO",
            text: "Optimise online stores to improve product discoverability, category visibility and organic search opportunities.",
            points: [
              "Product page optimisation",
              "Category page SEO",
              "Product schema implementation",
              "E-commerce technical SEO",
            ],
          },
          {
            label: "SEO Content Optimisation",
            text: "Create and improve website content around relevant topics, useful information and search intent.",
            points: [
              "SEO content strategy",
              "Blog and article optimisation",
              "Content gap analysis",
              "Existing content improvement",
            ],
          },
          {
            label: "SEO Analytics & Reporting",
            text: "Measure SEO performance and identify opportunities through regular analysis of search visibility and website data.",
            points: [
              "Google Analytics 4",
              "Google Search Console",
              "Keyword ranking tracking",
              "Organic traffic and performance reports",
            ],
          },
        ]}
      />

      <BusinessImpact
        title="The Business Impact of SEO"
        description="A well-planned SEO strategy helps your business become easier to discover, reach relevant audiences and build a sustainable source of organic traffic that supports long-term growth."
        photo={{
          src: "https://images.pexels.com/photos/905163/pexels-photo-905163.jpeg?auto=compress&cs=tinysrgb&w=1200",
          title: "Turn Search Visibility Into Opportunities",
          text: "Relevant content and a well-optimised website help potential customers discover your business through search.",
        }}
        stat={{
          value: "Organic",
          text: "Build a long-term source of relevant website visitors through search visibility and useful content.",
        }}
        feature={{
          value: "SEO",
          caption: "Search visibility optimisation",
          tag: "SEO / Organic Growth",
          title: "Get Discovered by the Right Audience",
          text: "Improve keyword targeting, page relevance and website performance to connect your business with people actively searching for your services.",
          linkLabel: "Explore our services",
          href: "#services",
        }}
        journey={{
          title: "Turn Search Intent Into Business Growth",
          text: "Build a clear SEO strategy that connects what your audience searches for with the products and services your business offers.",
          points: [
            {
              title: "Identify Search Opportunities",
              text: "Research keywords, competitors and audience search intent.",
            },
            {
              title: "Optimise & Measure",
              text: "Improve website pages and track organic search performance.",
            },
          ],
        }}
        support={{
          value: "Visible",
          text: "Strengthen your online presence through technical improvements, relevant content and ongoing SEO optimisation.",
        }}
      />

      <ProcessTimeline
        title="Our SEO Process"
        description="We follow a structured SEO process to understand your website, identify growth opportunities, implement meaningful improvements and continuously measure search performance."
        buttonLabel="Discuss Your SEO Strategy"
        buttonHref="/contact-us"
        steps={[
          {
            title: "Audit Your Website",
            text: "Analyse your website's technical health, existing search visibility, content quality, indexing and overall SEO performance to identify areas for improvement.",
          },
          {
            title: "Research Keywords & Competitors",
            text: "Identify relevant keywords, understand search intent and analyse competitor strategies to discover opportunities for your business.",
          },
          {
            title: "Build Your SEO Strategy",
            text: "Create a focused roadmap covering technical SEO, on-page optimisation, content improvements and off-page activities based on your business goals.",
          },
          {
            title: "Implement SEO Improvements",
            text: "Optimise website structure, metadata, content, internal links and technical elements to improve search engine accessibility and user experience.",
          },
          {
            title: "Monitor, Analyse & Improve",
            text: "Track organic traffic, search visibility, keyword performance and conversions to measure progress and continuously refine your SEO strategy.",
          },
        ]}
      />

      <WhyChooseUs2 />
    </div>
  );
}