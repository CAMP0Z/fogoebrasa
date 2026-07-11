'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Flame, Instagram, Facebook, Send } from 'lucide-react';
import gsap from 'gsap';

export default function Footer() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  useEffect(() => {
    import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
      gsap.registerPlugin(ScrollTrigger);

      gsap.fromTo('.footer-anim',
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 1, ease: 'power3.out', stagger: 0.15,
          scrollTrigger: {
            trigger: '.footer-trigger',
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );
    });
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', phone: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  return (
    <footer 
      id="contato"
      className="footer-trigger bg-[#141210] text-[#F4EDE4] pt-24 pb-12 px-6 md:px-12 relative z-10 border-t border-[#F4EDE4]/10 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        
        {/* Top Section: CTA & Form */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          
          {/* CTA Fome */}
          <div className="footer-anim opacity-0 flex flex-col justify-between">
            <div>
              <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tight leading-none mb-6">
                BATEU A FOME?<br />
                <span className="text-[#FF5A1F]">BORA PEDIR.</span>
              </h2>
              <p className="text-[#F4EDE4]/60 font-light text-lg max-w-md mb-8">
                Clique abaixo e peça agora pelo WhatsApp ou iFood. Entregamos na sua casa com embalagem térmica especial para manter a suculência e crocância.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-8 lg:mb-0">
              <motion.a 
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.05 }}
                className="px-8 py-5 bg-[#FF5A1F] text-[#F4EDE4] text-center font-bold uppercase tracking-wider rounded-xl shadow-lg shadow-[#FF5A1F]/20 hover:bg-white hover:text-black transition-colors duration-300"
              >
                Pedir no WhatsApp
              </motion.a>
              <motion.a 
                href="https://ifood.com.br"
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.05 }}
                className="px-8 py-5 bg-white text-black text-center font-bold uppercase tracking-wider rounded-xl hover:bg-[#FF5A1F] hover:text-white transition-colors duration-300"
              >
                Buscar no iFood
              </motion.a>
            </div>
          </div>

          {/* Formulário de Contato integrado com n8n */}
          <div className="footer-anim opacity-0 bg-[#F4EDE4]/5 border border-[#F4EDE4]/10 p-8 rounded-3xl">
            <h3 className="text-xl font-bold uppercase tracking-wide mb-6">Envie uma mensagem</h3>
            
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <input 
                type="text" 
                name="name" 
                value={formData.name}
                onChange={handleChange}
                placeholder="Seu Nome completo" 
                required
                className="bg-transparent border border-[#F4EDE4]/20 focus:border-[#FF5A1F] rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors"
              />
              <input 
                type="email" 
                name="email" 
                value={formData.email}
                onChange={handleChange}
                placeholder="Seu E-mail principal" 
                required
                className="bg-transparent border border-[#F4EDE4]/20 focus:border-[#FF5A1F] rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors"
              />
              <input 
                type="text" 
                name="phone" 
                value={formData.phone}
                onChange={handleChange}
                placeholder="Seu Celular / WhatsApp (Opcional)" 
                className="bg-transparent border border-[#F4EDE4]/20 focus:border-[#FF5A1F] rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors"
              />
              <textarea 
                name="message" 
                value={formData.message}
                onChange={handleChange}
                rows={4}
                placeholder="Sua Mensagem..." 
                required
                className="bg-transparent border border-[#F4EDE4]/20 focus:border-[#FF5A1F] rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors resize-none"
              />

              <button 
                type="submit" 
                disabled={status === 'loading'}
                className="w-full bg-[#FF5A1F] text-[#F4EDE4] font-bold uppercase py-3 rounded-xl hover:bg-white hover:text-black transition-colors duration-300 flex items-center justify-center gap-2 text-sm disabled:opacity-50"
              >
                {status === 'loading' ? 'Enviando...' : (
                  <>
                    <Send className="w-4 h-4" />
                    Enviar Mensagem
                  </>
                )}
              </button>

              {status === 'success' && (
                <p className="text-green-400 text-xs font-semibold text-center mt-2">
                  Mensagem enviada com sucesso! Logo entraremos em contato.
                </p>
              )}
              {status === 'error' && (
                <p className="text-red-400 text-xs font-semibold text-center mt-2">
                  Falha ao enviar. Tente novamente mais tarde.
                </p>
              )}
            </form>
          </div>

        </div>

        {/* Middle Section: Links & Info */}
        <div className="footer-anim opacity-0 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-[#F4EDE4]/10 pt-16 pb-12 text-sm text-[#F4EDE4]/60">
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-4">Funcionamento</h4>
            <p className="font-light mb-1">Terça a Quinta: 18h às 23h</p>
            <p className="font-light mb-1">Sexta e Sábado: 18h às 23h30</p>
            <p className="font-light">Domingo: 18h às 23h</p>
          </div>
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-4">Endereço</h4>
            <p className="font-light mb-1">Rua da Brasa, 345 - Vila Madalena</p>
            <p className="font-light">São Paulo / SP - CEP: 05400-000</p>
          </div>
          <div className="flex flex-col md:items-end">
            <h4 className="text-white font-bold uppercase tracking-wider mb-4">Social</h4>
            <div className="flex gap-4">
              <a href="#" className="p-3 bg-[#F4EDE4]/5 border border-[#F4EDE4]/10 rounded-full hover:bg-[#FF5A1F] hover:text-white transition-colors duration-300">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="p-3 bg-[#F4EDE4]/5 border border-[#F4EDE4]/10 rounded-full hover:bg-[#FF5A1F] hover:text-white transition-colors duration-300">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Giant Wordmark */}
        <div className="footer-anim opacity-0 border-t border-[#F4EDE4]/10 pt-12 flex flex-col items-center select-none pointer-events-none">
          <div className="flex items-center gap-4 text-[#F4EDE4]/10 mb-4 animate-pulse">
            <Flame className="w-12 h-12" />
          </div>
          <h1 className="text-[12vw] font-black leading-none tracking-tighter text-[#F4EDE4]/5 uppercase text-center w-full">
            FOGO & BRASA
          </h1>
        </div>

      </div>
    </footer>
  );
}
