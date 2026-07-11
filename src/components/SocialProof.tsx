'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Star, ShieldAlert, Award, Coffee } from 'lucide-react';

export default function SocialProof() {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = marqueeRef.current;
    if (!el) return;

    const w = el.offsetWidth / 2;

    // Scroll infinito contínuo usando GSAP
    gsap.to(el, {
      x: `-=${w}`,
      ease: 'none',
      duration: 15,
      repeat: -1,
      modifiers: {
        x: (x) => {
          const parsedX = parseFloat(x);
          return `${parsedX % w}px`;
        }
      }
    });
  }, []);

  const items = [
    { text: 'Avaliado com 4.9 no Google', icon: <Star className="w-5 h-5 text-[#FF5A1F] fill-[#FF5A1F]" /> },
    { text: 'Destaque iFood 2025', icon: <Award className="w-5 h-5 text-[#FF5A1F]" /> },
    { text: 'Melhor Hambúrguer do Bairro', icon: <Coffee className="w-5 h-5 text-[#FF5A1F]" /> },
    { text: '100% Angus Certificado', icon: <Star className="w-5 h-5 text-[#FF5A1F] fill-[#FF5A1F]" /> },
  ];

  // Duplicar a lista de itens para criar efeito contínuo
  const marqueeItems = [...items, ...items, ...items, ...items];

  return (
    <section className="bg-[#FF5A1F]/5 border-y border-[#F4EDE4]/10 py-10 overflow-hidden relative z-10 select-none">
      <div ref={marqueeRef} className="whitespace-nowrap flex gap-12 w-fit">
        {marqueeItems.map((item, index) => (
          <div key={index} className="flex items-center gap-4 text-[#F4EDE4] text-lg md:text-2xl font-bold uppercase tracking-wider">
            {item.icon}
            <span>{item.text}</span>
            <span className="text-[#FF5A1F]/30 ml-8">•</span>
          </div>
        ))}
      </div>
    </section>
  );
}
