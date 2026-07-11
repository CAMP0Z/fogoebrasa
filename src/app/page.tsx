import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BurgerAssembly from "@/components/BurgerAssembly";
import About from "@/components/About";
import MenuHighlights from "@/components/MenuHighlights";
import SocialProof from "@/components/SocialProof";
import HowItWorks from "@/components/HowItWorks";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#141210]">
      {/* Textura sutil de fumaça/grão de fundo no Hero e seções */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-[0.02] bg-[url('https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1920&q=80')] mix-blend-overlay z-50"
      />
      
      <Navbar />
      <Hero />
      
      {/* Seção dedicada para a montagem interativa do hambúrguer via ScrollTrigger */}
      <section 
        id="assembly-section" 
        className="relative w-full min-h-screen bg-[#141210] flex flex-col items-center justify-center overflow-hidden py-16 z-20"
      >
        <div className="text-center mb-8 relative z-10">
          <span className="text-[#FF5A1F] text-xs font-semibold uppercase tracking-wider block mb-2">
            Ingredientes Selecionados
          </span>
          <h2 className="text-4xl md:text-6xl font-black text-[#F4EDE4] uppercase tracking-tight">
            Monte Seu Hambúrguer
          </h2>
        </div>
        <div className="w-full flex justify-center relative z-10">
          <BurgerAssembly />
        </div>
      </section>

      <About />
      <MenuHighlights />
      <SocialProof />
      <HowItWorks />
      <Footer />
    </main>
  );
}
