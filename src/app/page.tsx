import Navbar from "@/components/Navbar";
import Hero from "@/components/hero/Hero";
import Marquee from "@/components/marquee/Marquee";
import Manifesto from "@/components/manifesto/Manifesto";
import Collection from "@/components/collection/Collection";
import SignatureStack from "@/components/signature/SignatureStack";
import About from "@/components/about/About";
import Process from "@/components/process/Process";
import Testimonials from "@/components/testimonials/Testimonials";
import Contact from "@/components/contact/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Manifesto />
        <Collection />
        <SignatureStack />
        <About />
        <Process />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
