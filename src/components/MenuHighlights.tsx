'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ShoppingCart } from 'lucide-react';
import gsap from 'gsap';
import menuData from '../data/menu.json';

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  tags: string[];
  image: string;
}

export default function MenuHighlights() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  useEffect(() => {
    // Carregar dados estruturados
    setItems(menuData);

    // Animação de entrada dos cards
    import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
      gsap.registerPlugin(ScrollTrigger);

      gsap.fromTo('.menu-card-anim',
        { y: 60, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.2,
          scrollTrigger: {
            trigger: '.menu-trigger',
            start: 'top 75%',
            toggleActions: 'play none none none'
          }
        }
      );
    });
  }, []);

  return (
    <section 
      id="cardapio"
      className="menu-trigger min-h-screen bg-[#141210] text-[#F4EDE4] py-24 px-6 md:px-12 relative z-10 border-t border-[#F4EDE4]/10"
    >
      <div className="max-w-6xl mx-auto">
        
        {/* Header da seção */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 border border-[#F4EDE4]/20 px-3 py-1 rounded-full mb-4">
              <span className="text-xs uppercase tracking-wider font-semibold text-[#F4EDE4]/60">Destaques</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight">
              OBRAS DE ARTE <br />
              <span className="text-[#FF5A1F]">ENTRE DOIS PÃES.</span>
            </h2>
          </div>
          <p className="text-md md:text-lg font-light text-[#F4EDE4]/60 max-w-sm">
            Nossos hambúrgueres mais cobiçados. Grelhados no ponto perfeito, com ingredientes frescos e molhos caseiros.
          </p>
        </div>

        {/* Grid de Hambúrgueres */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {items.map((item) => (
            <motion.div
              key={item.id}
              className="menu-card-anim opacity-0 bg-[#F4EDE4]/5 border border-[#F4EDE4]/10 rounded-3xl overflow-hidden flex flex-col justify-between h-[450px] relative group"
              onMouseEnter={() => setHoveredCard(item.id)}
              onMouseLeave={() => setHoveredCard(null)}
              whileHover={{ y: -8 }}
              transition={{ type: 'tween', duration: 0.3 }}
            >
              {/* Imagem + Tags */}
              <div className="relative h-56 w-full overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover grayscale brightness-90 group-hover:scale-110 group-hover:grayscale-0 transition-all duration-500 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                
                {/* Tags */}
                <div className="absolute top-4 left-4 flex gap-2">
                  {item.tags.map((tag, idx) => (
                    <span 
                      key={idx} 
                      className="px-2.5 py-1 bg-[#141210]/80 border border-[#F4EDE4]/10 text-[#F4EDE4] text-[10px] font-bold uppercase tracking-wider rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Informações */}
              <div className="p-6 flex-1 flex flex-col justify-between relative">
                <div>
                  <h3 className="text-xl font-bold uppercase tracking-tight mb-2 group-hover:text-[#FF5A1F] transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-xs text-[#F4EDE4]/60 line-clamp-3 font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Hover Reveal: Preço + Botão de Pedir */}
                <div className="h-12 relative overflow-hidden mt-4">
                  <AnimatePresence initial={false}>
                    {hoveredCard === item.id ? (
                      <motion.button
                        key="btn"
                        initial={{ y: 50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 50, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="w-full h-full bg-[#FF5A1F] text-[#F4EDE4] font-bold uppercase text-xs tracking-wider rounded-xl flex items-center justify-center gap-2 hover:bg-white hover:text-black transition-colors"
                      >
                        <ShoppingCart className="w-4 h-4" />
                        Pedir Agora
                      </motion.button>
                    ) : (
                      <motion.div
                        key="price"
                        initial={{ y: -50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -50, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="w-full h-full flex items-center justify-between"
                      >
                        <span className="text-xs uppercase tracking-widest text-[#F4EDE4]/40 font-semibold">Preço</span>
                        <span className="text-xl font-mono font-bold text-[#FF5A1F]">
                          R$ {item.price.toFixed(2)}
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Ver Cardápio Completo */}
        <div className="flex justify-center">
          <a 
            href="#contato" 
            className="inline-flex items-center gap-3 border border-[#F4EDE4]/20 hover:border-[#FF5A1F] px-8 py-4 rounded-xl text-sm font-bold uppercase tracking-widest transition-colors hover:bg-[#FF5A1F] hover:text-[#F4EDE4]"
          >
            Ver Cardápio Completo
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
}
