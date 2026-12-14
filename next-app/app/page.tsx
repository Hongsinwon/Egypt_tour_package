import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Highlights from "@/components/Highlights";
import Hotels from "@/components/Hotels";
import Included from "@/components/Included";
import Itinerary from "@/components/Itinerary";
import MobileBar from "@/components/MobileBar";
import Notes from "@/components/Notes";
import Price from "@/components/Price";
import RevealObserver from "@/components/RevealObserver";
import ToTop from "@/components/ToTop";

export default function Page() {
  return (
    <>
      <Header />
      <Hero />
      <About />
      <Highlights />
      <Itinerary />
      <Hotels />
      <Included />
      <Price />
      <Notes />
      <Contact />
      <Footer />
      <ToTop />
      <MobileBar />
      <RevealObserver />
    </>
  );
}
