import Header from "../components/Header";
import Hero from "../components/Hero";
import BranchFinder from "../components/BranchFinder";
import ServiceCardGrid from "../components/ServiceCardGrid";
import TestimonialCarousel from "../components/TestimonialCarousel";
import ContactForm from "../components/ContactForm";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <div className="container" style={{ position: "relative", zIndex: 10 }}>
          <BranchFinder />
        </div>
        <ServiceCardGrid />
        <TestimonialCarousel />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}

