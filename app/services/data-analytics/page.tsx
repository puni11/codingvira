import ServiceHero from "@/component/ServiceHero";
import BusinessImpact from "@/component/ui/BusinessImpact";
import ProcessTimeline from "@/component/ui/ProcessTimeline";
import ProductShowcase from "@/component/ui/ProductShowCase";
import ServicesSection from "@/component/ui/ServicesSection";
import WhyChooseUs from "@/component/ui/WhyChooseUs";
import WhyChooseUs2 from "@/component/ui/WhyChooseUss";

export const metadata = {
  title: "Data Analytics Services | CodeVira Labs",
  description:
    "Turn business data into actionable insights with CodeVira Labs. Explore data analytics, business intelligence, dashboard development, data visualisation, and reporting solutions.",
  keywords: [
    "Data Analytics Services",
    "Business Intelligence",
    "Data Visualisation",
    "Dashboard Development",
    "Data Analytics Consulting",
    "Predictive Analytics",
    "Data Reporting",
    "Business Analytics",
    "CodeVira Labs",
  ],
  alternates: {
    canonical: "https://codevira.com/services/data-analytics",
  },
  openGraph: {
    title: "Data Analytics Services | CodeVira Labs",
    description:
      "Make smarter business decisions with data analytics, interactive dashboards, and actionable business intelligence.",
    url: "https://codevira.com/services/data-analytics",
    siteName: "CodeVira Labs",
    type: "website",
    images: [
      {
        url: "https://codevira.com/data-analytics.png",
        width: 1200,
        height: 630,
        alt: "Data Analytics Services by CodeVira Labs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Data Analytics Services | CodeVira Labs",
    description:
      "Transform raw business data into meaningful insights with CodeVira Labs.",
    images: ["https://codevira.com/data-analytics.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function DataAnalyticsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* HERO */}
      <ServiceHero
        title="Data Analytics That Drives Smarter Decisions"
        description="Turn complex business data into clear insights. We help you understand performance, identify opportunities, and make informed decisions through data analytics and business intelligence solutions."
        image="/data.png"
        tags={[
          "Data Analytics",
          "Business Intelligence",
          "Interactive Dashboards",
          "Data Visualisation",
          "Predictive Analytics",
        ]}
      />

      {/* WHY DATA ANALYTICS */}
      <WhyChooseUs
        title="Make Better Decisions With Your Data"
        description="Your business generates valuable data every day. We help organise, analyse, and visualise that information so your team can understand what is happening, identify patterns, and make decisions with greater confidence."
        items={[
          {
            title: "Understand Business Performance",
            description:
              "Bring important business metrics together to get a clearer picture of performance across departments and operations.",
          },
          {
            title: "Discover Hidden Opportunities",
            description:
              "Identify trends, patterns, and gaps in your data that can reveal opportunities for improvement and growth.",
          },
          {
            title: "Improve Decision Making",
            description:
              "Replace fragmented reports and guesswork with meaningful insights that support informed business decisions.",
          },
          {
            title: "Create Data Visibility",
            description:
              "Make complex information easier to understand through interactive dashboards, visual reports, and clear metrics.",
          },
        ]}
      />

      {/* DATA ANALYTICS SHOWCASE */}
      {/* <ProductShowcase
        title="Transform Raw Data Into Business Intelligence"
        description="Connect information from different sources, create meaningful visualisations, and give your team access to insights that help move your business forward."
      /> */}

      {/* SERVICES */}
      <div id="services">
        <ServicesSection
          title="Our Data Analytics Services"
          description="From data collection and processing to advanced analytics and interactive dashboards, we provide solutions that help businesses get more value from their data."
          services={[
            {
              label: "Business Intelligence Solutions",
              text: "Convert business information into meaningful insights that help teams monitor performance and make strategic decisions.",
              points: [
                "Business performance analysis",
                "KPI tracking and reporting",
                "Business intelligence implementation",
              ],
            },
            {
              label: "Dashboard Development",
              text: "Build interactive dashboards that bring essential business metrics and reports together in one place.",
              points: [
                "Real-time dashboard development",
                "Custom KPI dashboards",
                "Executive reporting dashboards",
              ],
            },
            {
              label: "Data Visualisation",
              text: "Present complex datasets through clear visual representations that make trends and patterns easier to understand.",
              points: [
                "Interactive charts and graphs",
                "Data storytelling",
                "Custom visual reports",
              ],
            },
            {
              label: "Data Engineering & Processing",
              text: "Organise and prepare business data so it can be analysed accurately and used across reporting systems.",
              points: [
                "Data cleaning and transformation",
                "Data integration",
                "ETL pipeline development",
              ],
            },
            {
              label: "Predictive Analytics",
              text: "Use historical data and analytical models to explore trends and support forward-looking business planning.",
              points: [
                "Trend and pattern analysis",
                "Forecasting models",
                "Predictive insights",
              ],
            },
            {
              label: "Customer & Marketing Analytics",
              text: "Understand customer behaviour and marketing performance through connected data and meaningful reporting.",
              points: [
                "Customer behaviour analysis",
                "Campaign performance tracking",
                "Customer segmentation",
              ],
            },
            {
              label: "Financial & Operational Analytics",
              text: "Analyse financial and operational data to understand efficiency, costs, performance, and business trends.",
              points: [
                "Revenue and cost analysis",
                "Operational performance reporting",
                "Process efficiency analysis",
              ],
            },
            {
              label: "Data Analytics Consulting",
              text: "Get guidance on analytics strategy, reporting architecture, data infrastructure, and the right tools for your business.",
              points: [
                "Analytics strategy planning",
                "Data architecture consulting",
                "Analytics tool selection",
              ],
            },
          ]}
        />
      </div>

      {/* BUSINESS IMPACT */}
      <BusinessImpact
        title="Turn Data Into Measurable Business Insights"
        description="A well-designed analytics system helps your business move beyond disconnected spreadsheets and reports. Bring your data together to understand performance and identify what needs attention."
        photo={{
          src: "https://i.pinimg.com/736x/65/78/56/6578569a678d72157ecd27efb56bd8a3.jpg",
          title: "See the Bigger Business Picture",
          text: "Connect business data and make important information easier to understand.",
        }}
        stat={{
          value: "Insights",
          text: "Clear, relevant information to support better business decisions.",
        }}
        feature={{
          value: "BI",
          caption: "Business intelligence",
          tag: "DATA-DRIVEN GROWTH",
          title: "Make Every Data Point More Valuable",
          text: "Combine data integration, analytics, reporting, and visualisation to create a connected view of your business.",
          linkLabel: "Explore Our Services",
          href: "#services",
        }}
        journey={{
          title: "From Raw Data to Informed Decisions",
          text: "Create a practical analytics journey that turns business information into useful insights.",
          points: [
            {
              title: "Collect & Connect",
              text: "Bring relevant information together from your business tools, platforms, and databases.",
            },
            {
              title: "Analyse & Act",
              text: "Understand trends, monitor performance, and use insights to guide business decisions.",
            },
          ],
        }}
        support={{
          value: "Ongoing",
          text: "Analytics support, dashboard improvements, reporting, and performance reviews.",
        }}
      />

      {/* PROCESS */}
      <ProcessTimeline
        title="Our Data Analytics Process"
        description="A structured approach to understanding your data, building the right analytics solution, and delivering insights that support your business goals."
        buttonLabel="Discuss Your Analytics Project"
        buttonHref="/contact-us"
        steps={[
          {
            title: "Understand Business Requirements",
            text: "We identify your business objectives, reporting requirements, key metrics, and the questions your data needs to answer.",
          },
          {
            title: "Collect & Prepare Data",
            text: "We identify relevant data sources, connect systems, and prepare datasets through cleaning and transformation.",
          },
          {
            title: "Analyse & Build Solutions",
            text: "We analyse datasets, identify meaningful patterns, and develop dashboards, reports, and analytical models.",
          },
          {
            title: "Visualise & Deliver Insights",
            text: "We present findings through interactive dashboards and reports designed around your team's needs.",
          },
          {
            title: "Monitor & Optimise",
            text: "We review reporting requirements, improve analytics solutions, and help your business continue getting value from its data.",
          },
        ]}
      />

      {/* WHY CODEVIRA */}
      <WhyChooseUs2 />
    </div>
  );
}