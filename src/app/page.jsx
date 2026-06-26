import Hero from "@/components/Hero";
import LoveLetter from "@/components/LoveLetter";
import FeatureCards from "@/components/FeatureCards";
import QuestionSection from "@/components/QuestionSection";
import Footer from "@/components/Footer";
import FloatingHearts from "@/components/FloatingHearts";
import MusicPlayer from "@/components/MusicPlayer";
import FloatingPetals from "@/components/FloatingPetals";
import CelebrationPetals from "@/components/CelebrationPetals";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-pink-100 overflow-hidden">

      <CelebrationPetals />

      <FloatingHearts />  

      <FloatingPetals />

      <Hero />

      <LoveLetter />

      <FeatureCards />

      <QuestionSection />

      <Footer />

      <MusicPlayer />

    </main>
  );
}