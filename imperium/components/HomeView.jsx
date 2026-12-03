// import Hero from "@/components/Hero"; // previous marketing hero (commented out)
import ScrollHero from "@/components/ScrollHero";
import TrustBar from "@/components/TrustBar";
import IntroShowcase from "@/components/IntroShowcase";
import Solutions from "@/components/Solutions";
import Products from "@/components/Products";
import Hardware from "@/components/Hardware";
import Process from "@/components/Process";
import About from "@/components/About";
import Booking from "@/components/Booking";
import Faq from "@/components/Faq";
import Clients from "@/components/Clients";

export default function HomeView() {
  return (
    <>
      {/* <Hero /> */}
      <ScrollHero />
      <TrustBar />
      <IntroShowcase />
      <Clients />
      <Solutions />
      <Products />
      <Hardware />
      <Process />
      <About />
      <Booking />
      <Faq />
    </>
  );
}
