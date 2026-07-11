'use client';

import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useMotionTemplate, useSpring } from 'framer-motion';
import gsap from 'gsap';
import FireEmbers from './FireEmbers';

export default function Hero() {
  const marqueeRef1 = useRef<HTMLDivElement>(null);
  const marqueeRef2 = useRef<HTMLDivElement>(null);
  const heroContainerRef = useRef<HTMLDivElement>(null);

  // Parallax Scroll Effects
  const { scrollYProgress } = useScroll({
    target: heroContainerRef,
    offset: ["start start", "end start"]
  });

  const yBg = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const yFloatingLeft = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const yFloatingRight = useTransform(scrollYProgress, [0, 1], [0, -220]);
  const scaleHero = useTransform(scrollYProgress, [0, 0.5], [1, 0.96]);

  // Magnetic Button Effect
  const mouseX = useSpring(0, { stiffness: 150, damping: 15 });
  const mouseY = useSpring(0, { stiffness: 150, damping: 15 });
  const transformCTA = useMotionTemplate`translate3d(${mouseX}px, ${mouseY}px, 0)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const x = e.clientX - rect.left - width / 2;
    const y = e.clientY - rect.top - height / 2;
    mouseX.set(x * 0.35);
    mouseY.set(y * 0.35);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // GSAP Entrance Animations & Marquee Loop
  useEffect(() => {
    gsap.fromTo('.hero-title-line', 
      { y: 100, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 1.2, ease: 'power4.out', stagger: 0.2 }
    );
    gsap.fromTo('.hero-fade-in',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, delay: 0.6, ease: 'power3.out' }
    );

    // Marquee loops
    const setupMarquee = (el: HTMLDivElement | null, direction: number) => {
      if (!el) return;
      const w = el.offsetWidth / 2;
      gsap.to(el, {
        x: direction > 0 ? `+=${w}` : `-=${w}`,
        ease: 'none',
        duration: 20,
        repeat: -1,
        modifiers: {
          x: (x) => {
            const parsedX = parseFloat(x);
            return `${parsedX % w}px`;
          }
        }
      });
    };

    setupMarquee(marqueeRef1.current, -1);
    setupMarquee(marqueeRef2.current, 1);
  }, []);

  return (
    <section 
      id="hero-container"
      ref={heroContainerRef}
      className="relative min-h-screen bg-[#141210] flex flex-col justify-center items-center overflow-hidden pt-24 pb-16 z-10"
    >
      {/* Canvas com partículas de fogo/brasa subindo */}
      <FireEmbers />

      {/* Background Marquees */}
      <div className="absolute inset-0 flex flex-col justify-center gap-16 select-none pointer-events-none opacity-[0.03] z-0">
        <div ref={marqueeRef1} className="whitespace-nowrap flex text-9xl font-black text-[#F4EDE4]">
          <span>FEITO NA BRASA &nbsp;•&nbsp; FEITO NA BRASA &nbsp;•&nbsp; FEITO NA BRASA &nbsp;•&nbsp; FEITO NA BRASA &nbsp;•&nbsp;</span>
          <span>FEITO NA BRASA &nbsp;•&nbsp; FEITO NA BRASA &nbsp;•&nbsp; FEITO NA BRASA &nbsp;•&nbsp; FEITO NA BRASA &nbsp;•&nbsp;</span>
        </div>
        <div ref={marqueeRef2} className="whitespace-nowrap flex text-9xl font-black text-[#F4EDE4]">
          <span>SABOR DEFUMADO &nbsp;•&nbsp; SABOR DEFUMADO &nbsp;•&nbsp; SABOR DEFUMADO &nbsp;•&nbsp; SABOR DEFUMADO &nbsp;•&nbsp;</span>
          <span>SABOR DEFUMADO &nbsp;•&nbsp; SABOR DEFUMADO &nbsp;•&nbsp; SABOR DEFUMADO &nbsp;•&nbsp; SABOR DEFUMADO &nbsp;•&nbsp;</span>
        </div>
      </div>

      {/* Floating Parallax Images */}
      <motion.div 
        style={{ y: yFloatingLeft }}
        className="absolute left-6 md:left-20 top-1/4 w-20 md:w-36 h-auto aspect-square rounded-2xl overflow-hidden border border-[#F4EDE4]/10 shadow-2xl z-20 pointer-events-none"
      >
        <img 
          src="https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=500&q=80" 
          alt="Hambúrguer F&B" 
          className="w-full h-full object-cover grayscale brightness-90 contrast-125"
        />
      </motion.div>

      <motion.div 
        style={{ y: yFloatingRight }}
        className="absolute right-6 md:right-24 bottom-1/4 w-24 md:w-44 h-auto aspect-video rounded-2xl overflow-hidden border border-[#F4EDE4]/10 shadow-2xl z-20 pointer-events-none"
      >
        <img 
          src="https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=600&q=80" 
          alt="Ingredientes Frescos" 
          className="w-full h-full object-cover contrast-125 brightness-75"
        />
      </motion.div>

      {/* Hero Content */}
      <motion.div 
        style={{ y: yBg, scale: scaleHero }}
        className="max-w-5xl px-6 text-center flex flex-col items-center relative z-30 animate-[fadeIn_1s_ease-out]"
      >
        {/* Badge */}
        <div className="hero-fade-in inline-flex items-center gap-2 bg-[#FF5A1F]/10 border border-[#FF5A1F]/30 px-4 py-1.5 rounded-full mb-6">
          <span className="w-1.5 h-1.5 bg-[#FF5A1F] rounded-full animate-ping" />
          <span className="text-[#FF5A1F] text-xs font-semibold uppercase tracking-wider">
            Sabor de Verdade
          </span>
        </div>

        {/* Title */}
        <h1 className="text-5xl md:text-8xl font-black text-[#F4EDE4] uppercase tracking-tighter leading-none mb-6">
          <div className="overflow-hidden h-fit">
            <span className="hero-title-line inline-block">HAMBÚRGUER QUE</span>
          </div>
          <div className="overflow-hidden h-fit">
            <span className="hero-title-line inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#FF5A1F] to-[#f97316]">
              PEGA FOGO
            </span>
          </div>
        </h1>

        {/* Subtitle */}
        <p className="hero-fade-in text-[#F4EDE4]/70 text-lg md:text-xl font-light max-w-2xl mb-8">
          Blend de carne Angus certificado grelhado em brasa vulcânica viva. 
          Defumação artesanal e ingredientes selecionados que transformam cada mordida em arte.
        </p>


        {/* CTA Button Magnético */}
        <motion.a
          href="#cardapio"
          style={{ transform: transformCTA }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="hero-fade-in inline-flex px-8 py-5 bg-[#FF5A1F] text-[#F4EDE4] font-bold uppercase tracking-wider rounded-xl hover:bg-white hover:text-black transition-colors duration-300 shadow-lg shadow-[#FF5A1F]/20 relative z-30"
        >
          Ver Cardápio
        </motion.a>
      </motion.div>
    </section>
  );
}
