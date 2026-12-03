import Navbar from "@/components/home/Navbar";
import Hero from "@/components/home/Hero";

export default function HomeView() {
  return (
    <main className="relative z-0 min-h-dvh bg-[#f7f7f7]">
      <Navbar />
      <Hero />
    </main>
  );
}
