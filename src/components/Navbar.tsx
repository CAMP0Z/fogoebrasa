'use client';

import { useEffect, useState } from 'react';
import { Flame } from 'lucide-react';

export default function Navbar() {
  const [time, setTime] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const updateTimeAndStatus = () => {
      const now = new Date();
      
      // Formatar horário local
      const formattedTime = now.toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
      setTime(formattedTime);

      // Regra de abertura: Aberto de Terça a Domingo das 18:00 às 23:30
      const day = now.getDay(); // 0: Domingo, 1: Segunda, ..., 6: Sábado
      const hour = now.getHours();
      const minutes = now.getMinutes();
      const decimalTime = hour + minutes / 60;

      const isWorkingDay = day !== 1; // Segunda-feira fechado
      const isWorkingHour = decimalTime >= 18 && decimalTime <= 23.5;

      setIsOpen(isWorkingDay && isWorkingHour);
    };

    updateTimeAndStatus();
    const interval = setInterval(updateTimeAndStatus, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#141210]/80 backdrop-blur-md border-b border-[#F4EDE4]/10 py-4 px-6 md:px-12 flex justify-between items-center">
      {/* Logo */}
      <a href="#" className="flex items-center gap-2 text-[#F4EDE4] font-bold text-xl tracking-tight">
        <Flame className="w-6 h-6 text-[#FF5A1F] animate-pulse" />
        FOGO <span className="text-[#FF5A1F]">&</span> BRASA
      </a>

      {/* Links de navegação */}
      <div className="hidden md:flex gap-8 text-[#F4EDE4]/80 text-sm font-medium">
        <a href="#cardapio" className="hover:text-[#FF5A1F] transition-colors relative group py-2">
          Cardápio
          <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#FF5A1F] transition-all group-hover:w-full" />
        </a>
        <a href="#sobre" className="hover:text-[#FF5A1F] transition-colors relative group py-2">
          Sobre
          <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#FF5A1F] transition-all group-hover:w-full" />
        </a>
        <a href="#como-funciona" className="hover:text-[#FF5A1F] transition-colors relative group py-2">
          Delivery
          <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#FF5A1F] transition-all group-hover:w-full" />
        </a>
        <a href="#contato" className="hover:text-[#FF5A1F] transition-colors relative group py-2">
          Contato
          <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#FF5A1F] transition-all group-hover:w-full" />
        </a>
      </div>

      {/* Horário & Status */}
      <div className="flex items-center gap-3 bg-[#F4EDE4]/5 border border-[#F4EDE4]/10 px-4 py-2 rounded-full">
        <span className={`w-2.5 h-2.5 rounded-full ${isOpen ? 'bg-green-500' : 'bg-red-500'} animate-pulse`} />
        <span className="text-[#F4EDE4] text-xs font-semibold uppercase tracking-wider">
          {isOpen ? 'Aberto Agora' : 'Fechado'}
        </span>
        <span className="text-[#F4EDE4]/40 text-xs">|</span>
        <span className="text-[#F4EDE4]/80 text-xs font-mono">{time || '00:00:00'}</span>
      </div>
    </nav>
  );
}
