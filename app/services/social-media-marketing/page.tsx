import ServiceHero from "@/component/ServiceHero";
import BusinessImpact from "@/component/ui/BusinessImpact";
import ProcessTimeline from "@/component/ui/ProcessTimeline";
import ProductShowcase from "@/component/ui/ProductShowCase";
import ServicesSection from "@/component/ui/ServicesSection";
import WhyChooseUs from "@/component/ui/WhyChooseUs";
import WhyChooseUs2 from "@/component/ui/WhyChooseUss";

export const metadata = {
  title: "Social Media Marketing Services | Social Media Agency | CodeVira",
  description:
    "Grow your brand online with CodeVira's social media marketing services. We help businesses build brand awareness, create engaging content, manage social platforms and run strategic social media campaigns.",
  keywords: [
    "social media marketing services",
    "social media marketing agency",
    "social media management",
    "Instagram marketing",
    "Facebook marketing",
    "LinkedIn marketing",
    "social media advertising",
    "social media content creation",
    "social media strategy",
    "brand awareness campaigns",
    "social media management company",
  ],
  authors: [{ name: "CodeVira" }],
  creator: "CodeVira",
  publisher: "CodeVira",
  metadataBase: new URL("https://codevira.com"),
  alternates: {
    canonical: "https://codevira.com/services/social-media-marketing",
  },
  openGraph: {
    title: "Social Media Marketing Services | CodeVira",
    description:
      "Build your brand, engage your audience and grow your business with strategic social media marketing.",
    url: "https://codevira.com/services/social-media-marketing",
    siteName: "CodeVira",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "CodeVira Social Media Marketing Services",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Social Media Marketing Services | CodeVira",
    description:
      "Grow your online presence with creative content and strategic social media marketing.",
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

export default function SocialMediaMarketing() {
  return (
    <div className="min-h-screen items-center justify-center bg-[#f4f5f8] font-sans dark:bg-black">

      <ServiceHero
        title="Social Media Marketing Services"
        description="Build a stronger online presence and turn social media into a meaningful growth channel for your business. We help brands create engaging content, manage social platforms, connect with their target audience and run strategic campaigns that support brand awareness, engagement and business growth."
        image="/social.png"
        imageAlt="Social media marketing strategy, content creation and digital campaign management"
        tags={[
          "Social Media Management",
          "Content Creation",
          "Instagram Marketing",
          "Facebook Marketing",
          "Paid Social Campaigns",
        ]}
        primaryCta={{
          label: "Grow Your Brand",
          href: "/contact-us",
        }}
        secondaryCta={{
          label: "View Our Work",
          href: "/work",
        }}
        reviewText="Helping brands build meaningful connections on social media"
        clients={[]}
      />

      <WhyChooseUs
        title="Why Businesses Choose Our Social Media Marketing Services"
        description="Simply having social media accounts is not enough to build a recognisable brand. Without a consistent strategy, engaging content and the right audience targeting, your business can miss valuable opportunities to connect with potential customers."
        items={[
          {
            title: "Your Brand Is Not Getting Enough Visibility",
            description:
              "Your target audience may not be discovering your business online. We develop platform-specific strategies and content to improve your brand's social media presence.",
          },
          {
            title: "Your Social Media Engagement Is Low",
            description:
              "Posting without understanding your audience can lead to limited interactions. We create relevant content that encourages conversations, shares and meaningful engagement.",
          },
          {
            title: "You Struggle to Post Consistently",
            description:
              "Managing multiple social platforms takes time and planning. We organise content calendars and publishing schedules to maintain a consistent brand presence.",
          },
          {
            title: "Your Content Does Not Reflect Your Brand",
            description:
              "Inconsistent visuals and messaging can make your business difficult to recognise. We develop creative content that follows your brand identity and communication style.",
          },
          {
            title: "Your Campaigns Are Not Reaching the Right Audience",
            description:
              "Poor targeting can waste advertising budgets. We plan and manage social media campaigns around relevant audiences, campaign objectives and business requirements.",
          },
          {
            title: "Social Media Is Not Supporting Business Growth",
            description:
              "Likes and followers alone do not always translate into business opportunities. We focus on relevant audiences, strong messaging and campaign performance to support meaningful results.",
          },
        ]}
      />

      <ProductShowcase
        slides={[
          {
            name: "Social Media Management",
            text: "Build a consistent brand presence through content planning, platform management, publishing schedules and audience engagement.",
            image:
              "https://images.pexels.com/photos/5052877/pexels-photo-5052877.jpeg?auto=compress&cs=tinysrgb&w=1200",
          },
          {
            name: "Creative Content & Reels",
            text: "Create engaging social media posts, reels, stories and videos that communicate your brand message and connect with your audience.",
            image:
              "https://images.pexels.com/photos/6954220/pexels-photo-6954220.jpeg?auto=compress&cs=tinysrgb&w=1200",
          },
          {
            name: "Paid Social Media Advertising",
            text: "Plan and manage targeted advertising campaigns across social platforms to increase awareness, generate leads and support conversions.",
            image:
              "https://images.pexels.com/photos/6476254/pexels-photo-6476254.jpeg?auto=compress&cs=tinysrgb&w=1200",
          },
          {
            name: "Social Media Analytics",
            text: "Measure content engagement, audience growth and campaign performance to understand what works and improve future strategies.",
            image:
              "https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=1200",
          },
        ]}
      />

      <ServicesSection
        title="Social Media Marketing Services We Offer"
        description="From content creation and account management to paid campaigns and performance analysis, we provide social media solutions that help businesses build their brand and connect with the right audience."
        services={[
          {
            label: "Social Media Strategy",
            text: "Develop a clear social media strategy aligned with your brand identity, target audience and business objectives.",
            points: [
              "Social media audit",
              "Audience research",
              "Competitor analysis",
              "Platform-specific strategy",
            ],
          },
          {
            label: "Social Media Account Management",
            text: "Manage your social media presence with consistent publishing, profile optimisation and audience engagement.",
            points: [
              "Instagram management",
              "Facebook management",
              "LinkedIn management",
              "Profile optimisation",
            ],
          },
          {
            label: "Content Creation & Design",
            text: "Create visually engaging and brand-aligned content that communicates your message across social media platforms.",
            points: [
              "Social media post designs",
              "Carousel designs",
              "Stories and creatives",
              "Content calendars",
            ],
          },
          {
            label: "Reels & Video Marketing",
            text: "Use short-form videos and creative storytelling to communicate your brand message and capture audience attention.",
            points: [
              "Instagram Reels",
              "Short-form video editing",
              "Video content planning",
              "Social media video creatives",
            ],
          },
          {
            label: "Paid Social Media Advertising",
            text: "Reach relevant audiences through targeted social media advertising campaigns designed around your marketing objectives.",
            points: [
              "Meta Ads campaigns",
              "Facebook and Instagram ads",
              "Lead generation campaigns",
              "Retargeting campaigns",
            ],
          },
          {
            label: "Community Management",
            text: "Build stronger relationships with your audience through regular interactions, responses and community engagement.",
            points: [
              "Comment management",
              "Direct message coordination",
              "Audience engagement",
              "Brand reputation monitoring",
            ],
          },
          {
            label: "Influencer & Creator Marketing",
            text: "Connect your brand with relevant creators and influencers to expand reach and communicate your offerings through authentic content.",
            points: [
              "Influencer research",
              "Creator collaborations",
              "Campaign coordination",
              "Influencer performance tracking",
            ],
          },
          {
            label: "Social Media Analytics & Reporting",
            text: "Understand your social media performance through regular reporting, audience insights and campaign analysis.",
            points: [
              "Engagement tracking",
              "Audience growth analysis",
              "Campaign performance reports",
              "Content performance insights",
            ],
          },
        ]}
      />

      <BusinessImpact
        title="The Business Impact of Social Media Marketing"
        description="A consistent social media presence helps your brand stay visible, communicate with potential customers and build lasting relationships with your audience. The right strategy turns social platforms into valuable business channels."
        photo={{
          src: "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=1200",
          title: "Build a Brand People Remember",
          text: "Creative storytelling and consistent communication help your business create stronger connections with its audience.",
        }}
        stat={{
          value: "Social",
          text: "Create meaningful interactions and build a recognisable brand presence across relevant social platforms.",
        }}
        feature={{
          value: "SMM",
          caption: "Brand awareness and engagement",
          tag: "Social Media / Brand Growth",
          title: "Turn Your Social Presence Into Opportunities",
          text: "Connect creative content, audience targeting and campaign strategy to make social media an active part of your marketing efforts.",
          linkLabel: "Explore our services",
          href: "#services",
        }}
        journey={{
          title: "From Brand Awareness to Engagement",
          text: "Build a consistent social media presence that helps your audience discover your brand, understand your offerings and connect with your business.",
          points: [
            {
              title: "Understand Your Audience",
              text: "Identify your target audience, preferred platforms and content interests.",
            },
            {
              title: "Create & Optimise Content",
              text: "Publish relevant content and improve your strategy using performance insights.",
            },
          ],
        }}
        support={{
          value: "Engaging",
          text: "Strengthen your online presence through consistent content, community interaction and ongoing campaign optimisation.",
        }}
      />

      <ProcessTimeline
        title="Our Social Media Marketing Process"
        description="We follow a structured approach to understand your brand, plan your social media strategy, create engaging content, manage campaigns and measure performance."
        buttonLabel="Discuss Your Marketing Strategy"
        buttonHref="/contact-us"
        steps={[
          {
            title: "Understand Your Brand & Audience",
            text: "Learn about your business, brand identity, target audience, competitors and marketing objectives to establish a clear social media direction.",
          },
          {
            title: "Develop Your Social Media Strategy",
            text: "Select the right platforms, define content themes, plan communication and create a publishing calendar aligned with your business goals.",
          },
          {
            title: "Create Engaging Content",
            text: "Design social media posts, carousels, stories and short-form videos that communicate your brand message and connect with your audience.",
          },
          {
            title: "Publish & Manage Campaigns",
            text: "Manage content publishing, coordinate audience engagement and execute paid social media campaigns based on your marketing objectives.",
          },
          {
            title: "Analyse & Optimise Performance",
            text: "Review reach, engagement, audience growth and campaign results to identify opportunities and continuously improve your social media strategy.",
          },
        ]}
      />

      <WhyChooseUs2 />
    </div>
  );
}