import ServiceHero from "@/component/ServiceHero";
import BusinessImpact from "@/component/ui/BusinessImpact";
import ProcessTimeline from "@/component/ui/ProcessTimeline";
import ProductShowcase from "@/component/ui/ProductShowCase";
import ServicesSection from "@/component/ui/ServicesSection";
import WhyChooseUs from "@/component/ui/WhyChooseUs";
import WhyChooseUs2 from "@/component/ui/WhyChooseUss";

export const metadata = {
  title: "Content Marketing Services | CodeVira Labs",
  description:
    "Build brand authority and attract the right audience with content marketing services from CodeVira Labs. We create strategic content that informs, engages, and converts.",
  keywords: [
    "Content Marketing Services",
    "Content Strategy",
    "SEO Content Writing",
    "Blog Writing",
    "Website Content",
    "Content Creation",
    "B2B Content Marketing",
    "CodeVira Labs",
  ],
  alternates: {
    canonical: "https://codevira.com/services/content-marketing",
  },
  openGraph: {
    title: "Content Marketing Services | CodeVira Labs",
    description:
      "Create meaningful content that builds trust, strengthens your brand, and supports business growth.",
    url: "https://codevira.com/services/content-marketing",
    siteName: "CodeVira Labs",
    type: "website",
    images: [
      {
        url: "https://codevira.com/content-marketing.png",
        width: 1200,
        height: 630,
        alt: "Content Marketing Services by CodeVira Labs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Content Marketing Services | CodeVira Labs",
    description:
      "Strategic content marketing to grow your brand, engage audiences, and generate leads.",
    images: ["https://codevira.com/content-marketing.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ContentMarketingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* HERO */}
      <ServiceHero
        title="Content Marketing That Builds Brands"
        description="Create content that connects with your audience, communicates your expertise, and turns attention into meaningful business opportunities."
        image="/cons.png"
        tags={[
          "Content Strategy",
          "SEO Content Writing",
          "Blog & Article Writing",
          "Website Content",
          "B2B Content Marketing",
        ]}
      />

      {/* WHY CONTENT MARKETING */}
      <WhyChooseUs
        title="Content That Works Beyond Visibility"
        description="Effective content marketing is more than publishing articles or social media posts. It is about delivering useful information at every stage of the customer journey and building lasting relationships with your audience."
        items={[
          {
            title: "Build Brand Authority",
            description:
              "Share valuable insights and expertise that position your business as a credible voice in your industry.",
          },
          {
            title: "Attract the Right Audience",
            description:
              "Create relevant content that aligns with what your potential customers are searching for and interested in.",
          },
          {
            title: "Support SEO Performance",
            description:
              "Publish search-focused content that improves topical relevance and helps your website reach relevant audiences.",
          },
          {
            title: "Generate Quality Leads",
            description:
              "Use educational content, case studies, and clear calls to action to support your lead generation efforts.",
          },
        ]}
      />

      {/* CONTENT SHOWCASE */}
      {/* <ProductShowcase
        title="Content Designed Around Your Business"
        description="From the first brand interaction to the final buying decision, we create consistent content experiences that communicate your value and help your audience take action."
      /> */}

      {/* SERVICES */}
      <div id="services">
        <ServicesSection
          title="Our Content Marketing Services"
          description="A complete range of content solutions to help your business communicate clearly, reach the right audience, and build a stronger digital presence."
          services={[
            {
              label: "Content Strategy & Planning",
              text: "Build a structured content roadmap aligned with your business goals, audience needs, and marketing priorities.",
              points: [
                "Audience and competitor research",
                "Content calendars",
                "Topic and keyword planning",
              ],
            },
            {
              label: "SEO Content Writing",
              text: "Create search-focused content that answers user questions while maintaining natural language and brand relevance.",
              points: [
                "Search intent research",
                "SEO-focused content briefs",
                "Content optimisation",
              ],
            },
            {
              label: "Blog & Article Writing",
              text: "Publish informative articles that educate your audience, demonstrate expertise, and support organic visibility.",
              points: [
                "Industry blogs",
                "Long-form articles",
                "Thought leadership content",
              ],
            },
            {
              label: "Website Content Writing",
              text: "Communicate your products, services, and brand value through clear and conversion-focused website copy.",
              points: [
                "Landing page content",
                "Service page copy",
                "Website content refresh",
              ],
            },
            {
              label: "Social Media Content",
              text: "Develop platform-specific content that strengthens brand communication and encourages audience engagement.",
              points: [
                "Social media captions",
                "Carousel content",
                "Campaign messaging",
              ],
            },
            {
              label: "B2B Content Marketing",
              text: "Create professional content that helps businesses explain complex solutions and build trust with decision-makers.",
              points: [
                "Whitepapers and reports",
                "Case studies",
                "Industry insights",
              ],
            },
            {
              label: "Email & Newsletter Content",
              text: "Deliver useful updates and marketing messages that keep your audience informed and connected with your brand.",
              points: [
                "Email campaigns",
                "Newsletter writing",
                "Lead nurturing content",
              ],
            },
            {
              label: "Content Audit & Optimisation",
              text: "Evaluate existing content and improve its structure, relevance, clarity, and search performance.",
              points: [
                "Content gap analysis",
                "Existing page optimisation",
                "Content performance reviews",
              ],
            },
          ]}
        />
      </div>

      {/* BUSINESS IMPACT */}
      <BusinessImpact
        title="Turn Valuable Content Into Business Growth"
        description="A consistent content strategy helps your business become easier to discover, more valuable to its audience, and more memorable throughout the buying journey."
        photo={{
          src: "https://i.pinimg.com/1200x/c8/7e/19/c87e1994bed58e3756c2d7b480301e4d.jpg",
          title: "A Stronger Content Presence",
          text: "Connect your brand message with the information your audience actually needs.",
        }}
        stat={{
          value: "Content",
          text: "Built around your audience, business goals, and brand positioning.",
        }}
        feature={{
          value: "SEO",
          caption: "Search-focused content",
          tag: "CONTENT STRATEGY",
          title: "Create Content With Purpose",
          text: "Bring together audience research, search intent, storytelling, and conversion-focused messaging.",
          linkLabel: "Explore Our Services",
          href: "#services",
        }}
        journey={{
          title: "From Audience Interest to Customer Action",
          text: "Build a connected content experience that supports every stage of the customer journey.",
          points: [
            {
              title: "Discover",
              text: "Help potential customers find your brand through relevant and useful content.",
            },
            {
              title: "Engage",
              text: "Build interest and trust with informative, consistent brand communication.",
            },
          ],
        }}
        support={{
          value: "Ongoing",
          text: "Content planning, publishing, optimisation, and performance insights.",
        }}
      />

      {/* PROCESS */}
      <ProcessTimeline
        title="Our Content Marketing Process"
        description="A structured approach to planning, creating, publishing, and improving content that supports your business objectives."
        buttonLabel="Discuss Your Content Strategy"
        buttonHref="/contact-us"
        steps={[
          {
            title: "Understand Your Business",
            text: "We learn about your brand, products, audience, competitors, and marketing objectives.",
          },
          {
            title: "Research & Build Strategy",
            text: "We identify audience interests, content opportunities, relevant topics, and search intent.",
          },
          {
            title: "Plan & Create Content",
            text: "We develop content briefs and create articles, website copy, and other marketing assets.",
          },
          {
            title: "Publish & Distribute",
            text: "We organise content publishing and distribution across relevant digital channels.",
          },
          {
            title: "Measure & Optimise",
            text: "We review content performance and refine the strategy based on engagement, visibility, and business goals.",
          },
        ]}
      />

      {/* WHY CODEVIRA */}
      <WhyChooseUs2 />
    </div>
  );
}