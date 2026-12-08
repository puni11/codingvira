import ServiceHero from "@/component/ServiceHero";
import BusinessImpact from "@/component/ui/BusinessImpact";
import ProcessTimeline from "@/component/ui/ProcessTimeline";
import ProductShowcase from "@/component/ui/ProductShowCase";
import ServicesSection from "@/component/ui/ServicesSection";
import WhyChooseUs from "@/component/ui/WhyChooseUs";
import WhyChooseUs2 from "@/component/ui/WhyChooseUss";

export const metadata = {
  title: "Paid Advertising Services | Google Ads & Meta Ads Agency | CodeVira",
  description:
    "Reach the right audience and generate more business opportunities with CodeVira's paid advertising services. We manage Google Ads, Meta Ads, LinkedIn Ads, search campaigns, display advertising and performance marketing.",
  keywords: [
    "paid advertising services",
    "PPC management services",
    "Google Ads agency",
    "Meta Ads management",
    "Facebook advertising",
    "Instagram advertising",
    "LinkedIn Ads",
    "pay per click advertising",
    "performance marketing agency",
    "lead generation campaigns",
    "Google search ads",
    "paid media management",
  ],
  authors: [{ name: "CodeVira" }],
  creator: "CodeVira",
  publisher: "CodeVira",
  metadataBase: new URL("https://codevira.com"),
  alternates: {
    canonical: "https://codevira.com/services/paid-advertising",
  },
  openGraph: {
    title: "Paid Advertising Services | CodeVira",
    description:
      "Drive targeted traffic, generate leads and grow your business with strategic paid advertising campaigns.",
    url: "https://codevira.com/services/paid-advertising",
    siteName: "CodeVira",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "CodeVira Paid Advertising Services",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Paid Advertising Services | CodeVira",
    description:
      "Reach potential customers with strategic Google Ads, Meta Ads and performance marketing campaigns.",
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

export default function PaidAdvertising() {
  return (
    <div className="min-h-screen items-center justify-center bg-[#f4f5f8] font-sans dark:bg-black">

      <ServiceHero
        title="Paid Advertising & Performance Marketing"
        description="Reach your ideal customers with data-driven paid advertising campaigns. We plan, launch and optimise campaigns across Google, Facebook, Instagram and LinkedIn to increase brand visibility, attract qualified prospects and support measurable business growth."
        image="/ad.png"
        imageAlt="Paid advertising and digital performance marketing campaign analytics"
        tags={[
          "Google Ads",
          "Meta Ads",
          "PPC Campaign Management",
          "Lead Generation",
          "Performance Marketing",
        ]}
        primaryCta={{
          label: "Launch Your Campaign",
          href: "/contact-us",
        }}
        secondaryCta={{
          label: "View Our Work",
          href: "/work",
        }}
        reviewText="Helping businesses reach the right audience through paid campaigns"
        clients={[]}
      />

      <WhyChooseUs
        title="Why Businesses Choose Our Paid Advertising Services"
        description="Running ads without a clear strategy can waste your marketing budget. We combine audience research, compelling creatives, campaign optimisation and performance tracking to make your advertising efforts more effective."
        items={[
          {
            title: "Your Ads Are Not Generating Quality Leads",
            description:
              "Campaigns may attract clicks without reaching people genuinely interested in your offerings. We refine audience targeting, keywords and messaging to attract more relevant prospects.",
          },
          {
            title: "Your Advertising Budget Is Being Wasted",
            description:
              "Poor targeting, irrelevant placements and ineffective campaigns can increase advertising costs. We monitor campaign performance and identify opportunities to improve budget utilisation.",
          },
          {
            title: "Your Campaigns Are Not Converting",
            description:
              "Getting traffic is only part of the process. We align ad messaging, landing pages and conversion journeys to make it easier for potential customers to take action.",
          },
          {
            title: "You Are Not Reaching the Right Audience",
            description:
              "Broad targeting can limit campaign relevance. We use audience research, search intent and platform targeting options to reach people who are more likely to engage with your business.",
          },
          {
            title: "You Cannot Clearly Measure Ad Performance",
            description:
              "Without proper tracking, it is difficult to understand what your campaigns are delivering. We help configure conversion tracking, analytics and campaign reporting.",
          },
          {
            title: "Your Competitors Are Capturing Paid Traffic",
            description:
              "Competitors may be reaching potential customers through search and social advertising. We identify campaign opportunities and develop strategies to strengthen your market presence.",
          },
        ]}
      />

      <ProductShowcase
        slides={[
          {
            name: "Google Search Advertising",
            text: "Reach customers actively searching for your products and services through targeted search campaigns and relevant ad messaging.",
            image:
              "https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=1200",
          },
          {
            name: "Meta Advertising",
            text: "Connect with audiences across Facebook and Instagram using engaging creatives, audience targeting and conversion-focused campaigns.",
            image:
              "https://images.pexels.com/photos/5052877/pexels-photo-5052877.jpeg?auto=compress&cs=tinysrgb&w=1200",
          },
          {
            name: "Lead Generation Campaigns",
            text: "Create campaigns designed to attract potential customers, capture enquiries and support your sales pipeline.",
            image:
              "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1200",
          },
          {
            name: "Campaign Analytics & Optimisation",
            text: "Understand campaign performance through conversion tracking, audience insights and ongoing optimisation.",
            image:
              "https://images.pexels.com/photos/669610/pexels-photo-669610.jpeg?auto=compress&cs=tinysrgb&w=1200",
          },
        ]}
      />

      <ServicesSection
        title="Paid Advertising Services We Offer"
        description="From campaign strategy and ad creation to conversion tracking and ongoing optimisation, we manage paid advertising campaigns across platforms to help businesses reach relevant audiences and achieve their marketing objectives."
        services={[
          {
            label: "Google Search Ads",
            text: "Connect with potential customers when they actively search for products or services related to your business.",
            points: [
              "Search campaign setup",
              "Keyword research",
              "Ad copywriting",
              "Search campaign optimisation",
            ],
          },
          {
            label: "Google Display & YouTube Ads",
            text: "Increase brand awareness and reach relevant audiences through visual advertising across Google's display and video networks.",
            points: [
              "Google Display campaigns",
              "YouTube video advertising",
              "Remarketing campaigns",
              "Creative and audience targeting",
            ],
          },
          {
            label: "Meta Ads Management",
            text: "Run targeted advertising campaigns across Facebook and Instagram to build awareness, generate leads and support conversions.",
            points: [
              "Facebook advertising",
              "Instagram advertising",
              "Meta lead generation ads",
              "Custom and retargeting audiences",
            ],
          },
          {
            label: "LinkedIn Advertising",
            text: "Reach professional audiences, decision-makers and businesses through targeted LinkedIn advertising campaigns.",
            points: [
              "LinkedIn sponsored content",
              "Lead generation campaigns",
              "B2B audience targeting",
              "Campaign performance optimisation",
            ],
          },
          {
            label: "PPC Campaign Management",
            text: "Manage pay-per-click advertising campaigns with structured targeting, keyword strategies and continuous performance improvements.",
            points: [
              "PPC strategy and planning",
              "Bid management",
              "Negative keyword management",
              "Campaign optimisation",
            ],
          },
          {
            label: "Lead Generation Advertising",
            text: "Build advertising campaigns that attract relevant prospects and encourage them to enquire about your products or services.",
            points: [
              "Lead form campaigns",
              "Landing page optimisation",
              "Audience segmentation",
              "Lead tracking and reporting",
            ],
          },
          {
            label: "Remarketing & Retargeting",
            text: "Reconnect with people who have previously visited your website or interacted with your brand through relevant advertising campaigns.",
            points: [
              "Website visitor retargeting",
              "Custom audience campaigns",
              "Dynamic remarketing",
              "Conversion-focused creatives",
            ],
          },
          {
            label: "Conversion Tracking & Analytics",
            text: "Measure how users interact with your campaigns and understand which advertising activities contribute to your business objectives.",
            points: [
              "Google Analytics 4",
              "Google Tag Manager",
              "Meta Pixel and Conversions API",
              "Conversion tracking and reporting",
            ],
          },
        ]}
      />

      <BusinessImpact
        title="The Business Impact of Paid Advertising"
        description="Strategic paid advertising helps your business reach relevant audiences, increase brand visibility and generate measurable opportunities. With continuous campaign analysis, you can make more informed decisions about your marketing investments."
        photo={{
          src: "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1200",
          title: "Turn Advertising Into Opportunities",
          text: "Connect campaign strategy, creative messaging and audience targeting to reach potential customers across digital platforms.",
        }}
        stat={{
          value: "ROI",
          text: "Measure campaign performance and use advertising insights to make informed marketing investment decisions.",
        }}
        feature={{
          value: "PPC",
          caption: "Performance-driven advertising",
          tag: "Paid Ads / Campaign Growth",
          title: "Make Every Campaign More Meaningful",
          text: "Improve targeting, messaging, landing pages and conversion tracking to make your paid advertising efforts more effective.",
          linkLabel: "Explore our services",
          href: "#services",
        }}
        journey={{
          title: "From Audience Targeting to Conversions",
          text: "Build a structured advertising journey that connects the right audience with relevant campaigns and clear calls to action.",
          points: [
            {
              title: "Reach the Right Audience",
              text: "Identify potential customers through audience research and campaign targeting.",
            },
            {
              title: "Track & Optimise Campaigns",
              text: "Measure campaign performance and refine advertising based on meaningful data.",
            },
          ],
        }}
        support={{
          value: "Targeted",
          text: "Improve campaign relevance through audience segmentation, creative testing, conversion tracking and ongoing optimisation.",
        }}
      />

      <ProcessTimeline
        title="Our Paid Advertising Process"
        description="We follow a structured performance marketing process to understand your business goals, plan campaigns, reach the right audience, track conversions and continuously improve advertising performance."
        buttonLabel="Discuss Your Ad Campaign"
        buttonHref="/contact-us"
        steps={[
          {
            title: "Understand Your Business Goals",
            text: "Learn about your products, services, target audience, competitors and marketing objectives to identify the right advertising opportunities.",
          },
          {
            title: "Research & Plan Your Campaigns",
            text: "Select suitable advertising platforms, research keywords and audiences, define campaign budgets and prepare a strategy aligned with your goals.",
          },
          {
            title: "Create Ads & Landing Experiences",
            text: "Develop compelling ad copy, creative assets and relevant landing page journeys designed to communicate your offering clearly.",
          },
          {
            title: "Launch & Monitor Campaigns",
            text: "Set up advertising campaigns, configure tracking and monitor delivery, audience engagement and conversion activity.",
          },
          {
            title: "Analyse & Optimise Performance",
            text: "Review campaign data, test creative variations, refine targeting and adjust budgets to improve campaign effectiveness over time.",
          },
        ]}
      />

      <WhyChooseUs2 />
    </div>
  );
}