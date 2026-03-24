import HeroSection from "./components/HeroSection";
import SobreSection from "./components/SobreSection";
import DiferenciaisSection from "./components/DiferenciaisSection";
import EmpreendimentoSection from "./components/EmpreendimentoSection";
import GaleriaSection from "./components/GaleriaSection";
import DepoimentosSection from "./components/DepoimentosSection";
import CtaSection from "./components/CtaSection";
import LocalizacaoSection from "./components/LocalizacaoSection";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <SobreSection />
      <DiferenciaisSection />
      <EmpreendimentoSection />
      <GaleriaSection />
      <DepoimentosSection />
      <CtaSection />
      <LocalizacaoSection />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
