import About from "@/component/About";
import FaqSection from "@/component/FAQSEction";
import IntegrationSection from "@/component/IntegrationSection";
import Testimonials from "@/component/Testimonials";
import CodeViraHero from "@/component/ui/AboutHero";
import WhyChooseUs2 from "@/component/ui/WhyChooseUss";


const AboutPage = () => {
  return (
    <>
    <CodeViraHero />
    <About />
    <IntegrationSection />
    <FaqSection />
    <Testimonials />
    <WhyChooseUs2 />
    </>
  );
};




export default AboutPage;