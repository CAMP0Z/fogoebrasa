'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
      gsap.registerPlugin(ScrollTrigger);

      // Animar revelação de texto e imagem no scroll
      gsap.fromTo('.about-anim-text', 
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 1, ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-trigger',
            start: 'top 80%',
            toggleActions: 'play none none none'
          }
        }
      );

      gsap.fromTo('.about-anim-img',
        { scale: 0.9, opacity: 0 },
        {
          scale: 1, opacity: 1, duration: 1.2, ease: 'power4.out',
          scrollTrigger: {
            trigger: '.about-trigger',
            start: 'top 70%',
            toggleActions: 'play none none none'
          }
        }
      );
    });
  }, []);

  return (
    <section 
      id="sobre"
      ref={containerRef}
      className="about-trigger min-h-screen bg-[#141210] text-[#F4EDE4] flex items-center py-24 px-6 md:px-12 relative z-10 border-t border-[#F4EDE4]/10"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
        
        {/* Lado Esquerdo: Imagem + Selo */}
        <div className="relative about-anim-img opacity-0">
          <div className="aspect-[4/5] rounded-3xl overflow-hidden border border-[#F4EDE4]/10 shadow-2xl relative">
            <img 
              src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=800&q=80" 
              alt="Chef Bruno F&B" 
              className="w-full h-full object-cover grayscale brightness-90 contrast-125"
            />
            {/* Overlay sutil */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#141210]/60 to-transparent" />
          </div>

          {/* Selos Estilo Emblema */}
          <div className="absolute -bottom-6 -right-6 md:-right-10 bg-[#FF5A1F] text-[#F4EDE4] p-6 rounded-2xl flex flex-col justify-center items-center shadow-xl border border-[#FF5A1F]/30 transform rotate-3">
            <span className="text-xs uppercase tracking-widest font-semibold opacity-80">Fundado em</span>
            <span className="text-3xl font-black font-mono">2021</span>
            <span className="text-[10px] uppercase tracking-wider font-semibold opacity-70 mt-1">São Paulo / SP</span>
          </div>
        </div>

        {/* Lado Direito: História */}
        <div className="about-anim-text opacity-0 flex flex-col justify-center">
          <div className="inline-flex items-center gap-2 border border-[#F4EDE4]/20 px-3 py-1 rounded-full mb-6 w-fit">
            <span className="text-xs uppercase tracking-wider font-semibold text-[#F4EDE4]/60">A Origem</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight mb-8">
            Nascido da fumaça, <br/>
            <span className="text-[#FF5A1F]">forjado no fogo.</span>
          </h2>

          <p className="text-lg md:text-xl font-light text-[#F4EDE4]/80 leading-relaxed mb-6">
            A Fogo & Brasa nasceu da obsessão por recriar o verdadeiro sabor do churrasco em forma de hambúrguer. 
            Não usamos grelhas convencionais ou chapa. Nosso templo é a brasa viva, onde o calor vulcânico sela a carne instantaneamente, mantendo todo o suco e acrescentando aquela defumação inigualável da lenha de macieira.
          </p>

          <p className="text-[#F4EDE4]/65 font-light leading-relaxed mb-8">
            Fundada pelo Chef Bruno Silva, nossa missão é simples: resgatar a rusticidade do preparo manual. 
            Nenhum disco de carne é igual ao outro. Nossas maioneses são batidas diariamente e cada pão é pincelado e selado individualmente. Sem atalhos, sem frescura, apenas fogo, brasa e sabor extremo.
          </p>

          {/* Assinatura */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-0.5 bg-[#FF5A1F]" />
            <div>
              <p className="text-md font-bold text-[#F4EDE4]">Bruno Silva</p>
              <p className="text-xs text-[#F4EDE4]/60 uppercase tracking-widest">Fundador & Mestre Churrasqueiro</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
