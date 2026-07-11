'use client';

import { useEffect } from 'react';
import gsap from 'gsap';

export default function HowItWorks() {
  useEffect(() => {
    import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
      gsap.registerPlugin(ScrollTrigger);

      gsap.fromTo('.step-card-anim',
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.2,
          scrollTrigger: {
            trigger: '.how-trigger',
            start: 'top 80%',
            toggleActions: 'play none none none'
          }
        }
      );
    });
  }, []);

  const steps = [
    {
      num: '01',
      title: 'Monte seu pedido',
      desc: 'Navegue pelo nosso cardápio digital, selecione seus hambúrgueres preferidos, escolha o ponto da carne e adicione os acompanhamentos artesanais de sua preferência.',
    },
    {
      num: '02',
      title: 'Feito na hora, na brasa',
      desc: 'Assim que seu pedido entra no sistema, nosso churrasqueiro grelha o blend na brasa viva de carvão e lenha. Montagem rústica e embalagem térmica imediata.',
    },
    {
      num: '03',
      title: 'Receba ou Retire',
      desc: 'Nosso delivery próprio garante que o hambúrguer chegue quente e suculento na sua porta. Ou, se preferir, venha retirar direto no nosso balcão em 15 minutos.',
    },
  ];

  return (
    <section 
      id="como-funciona"
      className="how-trigger bg-[#141210] text-[#F4EDE4] py-24 px-6 md:px-12 relative z-10 border-t border-[#F4EDE4]/10"
    >
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="mb-20">
          <div className="inline-flex items-center gap-2 border border-[#F4EDE4]/20 px-3 py-1 rounded-full mb-4">
            <span className="text-xs uppercase tracking-wider font-semibold text-[#F4EDE4]/60">Fluxo</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight">
            DO FOGO À <br />
            <span className="text-[#FF5A1F]">SUA MESA.</span>
          </h2>
        </div>

        {/* 3 Colunas Minimalistas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {steps.map((step, idx) => (
            <div 
              key={idx}
              className="step-card-anim opacity-0 border-t border-[#F4EDE4]/20 pt-8 flex flex-col justify-between group hover:border-[#FF5A1F] transition-colors duration-500"
            >
              <div>
                <span className="text-sm font-mono font-bold text-[#FF5A1F] block mb-6">
                  {step.num} / PROCESS
                </span>
                <h3 className="text-2xl font-bold uppercase tracking-tight mb-4 group-hover:text-[#FF5A1F] transition-colors duration-500">
                  {step.title}
                </h3>
                <p className="text-[#F4EDE4]/60 font-light text-sm leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
