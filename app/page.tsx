import "./page.css";
import Header from "./components/Header";
import Hero from "./components/Hero";
import PhoneShowcase from "./components/PhoneShowcase";
import Testimonials from "./components/Testimonials";
import DirectContact from "./components/DirectContact";
import GuidingPrinciples from "./components/GuidingPrinciples";
import Credentials from "./components/Credentials";
import About from "./components/About";
import Why from "./components/Why";
import Services from "./components/Services";
import OperationsTeaser from "./components/OperationsTeaser";
import Work from "./components/Work";
import DesignerDeveloper from "./components/DesignerDeveloper";
import Stack from "./components/Stack";
import Speed from "./components/Speed";
import Process from "./components/Process";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollReveal from "./components/ScrollReveal";

export default function Home() {
  return (
    <div
      id="site"
      style={{
        fontFamily: "Plus Jakarta Sans, system-ui, sans-serif",
        color: "#1d2520",
        background: "#f4f1eb",
        lineHeight: "1.55",
      }}
    >
      <ScrollReveal>
        <section
          id="top"
          style={{ padding: "20px 20px 0", background: "#f4f1eb" }}
        >
          <Header />
          <Hero />
          <PhoneShowcase />
          <Testimonials />
          <DirectContact />
          <GuidingPrinciples />
        </section>
        <Credentials />
        <About />
        <Why />
        <Services />
        <Work />
        <DesignerDeveloper />
        <Stack />
        <Speed />
        <Process />
        <Contact />
      </ScrollReveal>
      <Footer />
    </div>
  );
}
