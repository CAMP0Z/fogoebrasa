'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function BurgerAssembly() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    // Import dinâmico do ScrollTrigger para evitar problemas de SSR
    import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
      gsap.registerPlugin(ScrollTrigger);

      const layers = gsap.utils.toArray('.burger-layer');
      const sauces = gsap.utils.toArray('.sauce-layer');

      // Timeline do GSAP vinculada ao scroll da seção de montagem
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '#assembly-section',
          start: isMobile ? 'top 80%' : 'top top',
          end: isMobile ? 'bottom 20%' : '+=200%', // Rola o equivalente a 200% da viewport para dar espaço à animação
          scrub: 1, // Suaviza a animação
          pin: !isMobile, // Fixa a seção durante a animação apenas no desktop
          anticipatePin: 1,
        }
      });

      // Configuração de distâncias e rotações para o estado EXPLODIDO
      // A ordem no HTML de cima para baixo: pao-cima, carne-1, queijo, alface, tomate, picles, carne-2, pao-baixo
      const explodedState = [
        { y: isMobile ? -180 : -320, rot: -15, scale: 1.15, x: isMobile ? -10 : -20 }, // pao-cima
        { y: isMobile ? -120 : -220, rot: 12, scale: 1.05, x: isMobile ? 15 : 30 },   // carne-1
        { y: isMobile ? -70 : -140, rot: -8, scale: 1.1, x: isMobile ? -15 : -30 },   // queijo
        { y: isMobile ? -30 : -60, rot: 6, scale: 1.0, x: isMobile ? 10 : 20 },      // alface
        { y: isMobile ? 10 : 20, rot: -12, scale: 1.0, x: isMobile ? -10 : -20 },     // tomate
        { y: isMobile ? 50 : 95, rot: 15, scale: 1.0, x: isMobile ? 20 : 40 },       // picles
        { y: isMobile ? 100 : 180, rot: -5, scale: 1.05, x: isMobile ? -15 : -30 },   // carne-2
        { y: isMobile ? 150 : 280, rot: 5, scale: 1.0, x: isMobile ? 5 : 10 }        // pao-baixo
      ];

      // Estado MONTADO (posição empilhada final no centro da tela)
      // Ajustamos os offsets para criar um hambúrguer realista e compacto
      const assembledState = [
        { y: isMobile ? -50 : -85, rot: 0, scale: 1.0, x: 0 },  // pao-cima (topo)
        { y: isMobile ? -30 : -50, rot: 0, scale: 1.0, x: 0 },  // carne-1
        { y: isMobile ? -20 : -35, rot: 0, scale: 1.0, x: 0 },  // queijo
        { y: isMobile ? -10 : -15, rot: 0, scale: 1.0, x: 0 },  // alface
        { y: isMobile ? 5 : 10, rot: 0, scale: 1.0, x: 0 },     // tomate
        { y: isMobile ? 15 : 25, rot: 0, scale: 1.0, x: 0 },    // picles
        { y: isMobile ? 25 : 40, rot: 0, scale: 1.0, x: 0 },    // carne-2
        { y: isMobile ? 50 : 80, rot: 0, scale: 1.0, x: 0 }     // pao-baixo (base)
      ];

      // Iniciar elementos no estado explodido
      layers.forEach((layer: any, idx: number) => {
        gsap.set(layer, {
          xPercent: -50,
          yPercent: -50,
          y: explodedState[idx].y,
          x: explodedState[idx].x,
          rotation: explodedState[idx].rot,
          scale: explodedState[idx].scale,
          opacity: 1
        });
      });

      // Molhos espalhados no início
      gsap.set('.sauce-left', { xPercent: -50, yPercent: -50, x: isMobile ? -80 : -180, y: isMobile ? -100 : -180, rotation: 35, opacity: 0.8 });
      gsap.set('.sauce-right', { xPercent: -50, yPercent: -50, x: isMobile ? 80 : 180, y: isMobile ? 80 : 140, rotation: -25, opacity: 0.8 });

      // Animar para o estado montado no Scroll
      layers.forEach((layer: any, idx: number) => {
        tl.to(layer, {
          y: assembledState[idx].y,
          x: assembledState[idx].x,
          rotation: assembledState[idx].rot,
          scale: assembledState[idx].scale,
          ease: 'power1.inOut'
        }, 0); // Começa junto na timeline
      });

      // Sumir com os respingos de molho quando estiver montado
      sauces.forEach((sauce: any) => {
        tl.to(sauce, {
          opacity: 0,
          scale: 0.5,
          y: '+=50',
          ease: 'power1.inOut'
        }, 0);
      });
    });
  }, [isMobile]);

  return (
    <div 
      ref={containerRef}
      className="relative w-full max-w-[500px] h-[350px] md:h-[500px] flex items-center justify-center pointer-events-none"
    >
      {/* 1. Molho Respingo Esquerdo */}
      <img 
        src="/images/burger/molho-1.png" 
        alt="Molho Respingo" 
        className="sauce-layer sauce-left absolute left-1/2 top-1/2 w-24 h-24 object-contain z-[15]"
      />

      {/* 2. Molho Respingo Direito */}
      <img 
        src="/images/burger/molho-2.png" 
        alt="Molho Respingo" 
        className="sauce-layer sauce-right absolute left-1/2 top-1/2 w-24 h-24 object-contain z-[15]"
      />

      {/* Camadas do Hambúrguer na ordem de empilhamento absoluto */}
      {/* 1. Pão de Cima (z-index maior) */}
      <img 
        src="/images/burger/pao-cima.png" 
        alt="Pão de Cima" 
        className="burger-layer absolute left-1/2 top-1/2 w-[240px] md:w-[350px] object-contain z-40"
      />

      {/* 2. Carne 1 */}
      <img 
        src="/images/burger/carne-1.png" 
        alt="Carne Angus" 
        className="burger-layer absolute left-1/2 top-1/2 w-[240px] md:w-[350px] object-contain z-[35]"
      />

      {/* 3. Queijo */}
      <img 
        src="/images/burger/queijo.png" 
        alt="Queijo Derretido" 
        className="burger-layer absolute left-1/2 top-1/2 w-[220px] md:w-[320px] object-contain z-30"
      />

      {/* 4. Alface */}
      <img 
        src="/images/burger/alface.png" 
        alt="Alface Fresca" 
        className="burger-layer absolute left-1/2 top-1/2 w-[240px] md:w-[350px] object-contain z-[25]"
      />

      {/* 5. Tomate */}
      <img 
        src="/images/burger/tomate.png" 
        alt="Tomate" 
        className="burger-layer absolute left-1/2 top-1/2 w-[240px] md:w-[350px] object-contain z-20"
      />

      {/* 6. Picles */}
      <img 
        src="/images/burger/picles.png" 
        alt="Picles Artesanal" 
        className="burger-layer absolute left-1/2 top-1/2 w-[220px] md:w-[320px] object-contain z-[18]"
      />

      {/* 7. Carne 2 */}
      <img 
        src="/images/burger/carne-2.png" 
        alt="Carne Angus" 
        className="burger-layer absolute left-1/2 top-1/2 w-[240px] md:w-[350px] object-contain z-[15]"
      />

      {/* 8. Pão de Baixo (base) */}
      <img 
        src="/images/burger/pao-baixo.png" 
        alt="Pão de Baixo" 
        className="burger-layer absolute left-1/2 top-1/2 w-[240px] md:w-[350px] object-contain z-10"
      />
    </div>
  );
}
