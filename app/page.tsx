import { BookBar } from "@/components/BookBar";
import { Booking } from "@/components/Booking";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Photos } from "@/components/Photos";
import { Questions } from "@/components/Questions";
import { SantaClip } from "@/components/SantaClip";
import { Story } from "@/components/Story";
import { Visits } from "@/components/Visits";

export default function Home() {
  return (
    <>
      <Hero />
      <main>
        <Visits />
        <Story />
        <SantaClip />
        <Photos />
        <Questions />
        <Booking />
      </main>
      <Footer />
      <BookBar />
    </>
  );
}
