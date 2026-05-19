import Cursor        from "@/app/components/ui/Cursor";
import Navbar        from "@/app/components/layout/Navbar";
import HeroSequence  from "@/app/components/sections/HeroSequence";
import TrustBar      from "@/app/components/sections/TrustBar";
import About         from "@/app/components/sections/About";
import Rooms         from "@/app/components/sections/Rooms";
import Experiences   from "@/app/components/sections/Experiences";
import Booking       from "@/app/components/sections/Booking";
import Owner         from "@/app/components/sections/Owner";
import Testimonials  from "@/app/components/sections/Testimonials";
import InstagramGrid from "@/app/components/sections/InstagramGrid";
import Footer        from "@/app/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Cursor />
      <Navbar />
      <main>
        <HeroSequence />
        <TrustBar />
        <About />
        <Rooms />
        <Experiences />
        <Booking />
        <Owner />
        <Testimonials />
        <InstagramGrid />
      </main>
      <Footer />
    </>
  );
}
