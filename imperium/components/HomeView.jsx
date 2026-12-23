// import Hero from "@/components/Hero"; // previous marketing hero (commented out)
import ConnectedHero from "@/components/ConnectedHero";
import ScrollHero from "@/components/ScrollHero";
import TrustStrip from "@/components/TrustStrip";
import SelfCheck from "@/components/SelfCheck";
import HrmsModules from "@/components/HrmsModules";
import DevicesCatalog from "@/components/DevicesCatalog";
import BothSides from "@/components/BothSides";
// import Testimonials from "@/components/Testimonials";
import OwnersFaq from "@/components/OwnersFaq";
import DemoBooking from "@/components/DemoBooking";

// Old-design sections, superseded by the new homepage above:
// import TrustBar from "@/components/TrustBar";
// import IntroShowcase from "@/components/IntroShowcase";
// import Clients from "@/components/Clients";
// import Solutions from "@/components/Solutions";
// import Products from "@/components/Products";
// import Hardware from "@/components/Hardware";
// import Process from "@/components/Process";
// import About from "@/components/About";
// import Booking from "@/components/Booking";
// import Faq from "@/components/Faq";

export default function HomeView() {
  return (
    <>
      {/* <Hero /> */}
      <ScrollHero />
      <ConnectedHero />
      <TrustStrip />
      <SelfCheck />
      <HrmsModules />
      <DevicesCatalog />
      <BothSides />
      {/* <Testimonials /> removed from the page */}
      <OwnersFaq />
      <DemoBooking />

      {/* Old-design sections:
      <TrustBar />
      <IntroShowcase />
      <Clients />      superseded by TrustStrip
      <Solutions />
      <Products />
      <Hardware />     superseded by DevicesCatalog
      <Process />
      <About />
      <Booking />      superseded by DemoBooking
      <Faq />          superseded by OwnersFaq
      */}
    </>
  );
}
