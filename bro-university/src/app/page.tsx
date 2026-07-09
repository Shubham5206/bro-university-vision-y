import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import WhyBro from "@/components/WhyBro";
import Programs from "@/components/Programs";
import Research from "@/components/Research";
import HeyBro from "@/components/HeyBro";
import FutureSchools from "@/components/FutureSchools";
import InterestForm from "@/components/InterestForm";
import InvestorCTA from "@/components/InvestorCTA";
import Footer from "@/components/Footer";
import PageWrapper from "@/components/PageWrapper";

export default function Home() {
  return (
    <PageWrapper>
      <Navbar />
      <Hero />
      <About />
      <WhyBro />
      <Programs />
      <Research />
      <HeyBro />
      <FutureSchools />
      <InterestForm />
      <InvestorCTA />
      <Footer />
    </PageWrapper>
  );
}
