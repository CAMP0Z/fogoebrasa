'use client';

import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  fadeSpeed: number;
  wobbleSpeed: number;
  wobbleDistance: number;
  angle: number;
}

export default function FireEmbers() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    const maxParticles = 60; // Mantém o efeito sutil e limpo

    const resizeCanvas = () => {
      canvas.width = canvas.parentElement?.offsetWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.offsetHeight || window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const createParticle = (initBottom = false): Particle => {
      const size = Math.random() * 3 + 1; // Partículas pequenas para sutileza
      return {
        x: Math.random() * canvas.width,
        y: initBottom ? canvas.height + Math.random() * 20 : Math.random() * canvas.height,
        size,
        speedY: -(Math.random() * 1.5 + 0.5), // Sobe devagar
        speedX: Math.random() * 0.4 - 0.2,
        opacity: Math.random() * 0.5 + 0.2,
        fadeSpeed: Math.random() * 0.002 + 0.001,
        wobbleSpeed: Math.random() * 0.02 + 0.01,
        wobbleDistance: Math.random() * 0.5 + 0.2,
        angle: Math.random() * Math.PI * 2
      };
    };

    // Preencher a tela inicialmente
    for (let i = 0; i < maxParticles; i++) {
      particles.push(createParticle(false));
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, index) => {
        // Atualizar posição
        p.y += p.speedY;
        p.angle += p.wobbleSpeed;
        p.x += p.speedX + Math.sin(p.angle) * p.wobbleDistance;
        
        // Diminuir opacidade gradualmente conforme sobe
        p.opacity -= p.fadeSpeed;

        // Se a partícula subir tudo, sumir ou ficar invisível, cria uma nova no rodapé
        if (p.y < 0 || p.opacity <= 0 || p.x < 0 || p.x > canvas.width) {
          particles[index] = createParticle(true);
          return;
        }

        // Desenhar partícula
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        
        // Brilho alaranjado/vermelho
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
        grad.addColorStop(0, `rgba(255, 90, 31, ${p.opacity})`); // Laranja fogo
        grad.addColorStop(0.8, `rgba(220, 38, 38, ${p.opacity * 0.5})`); // Vermelho brasa
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        
        ctx.fillStyle = grad;
        ctx.shadowBlur = p.size * 2;
        ctx.shadowColor = '#FF5A1F';
        
        ctx.fill();
        ctx.shadowBlur = 0; // Reseta shadow para performance
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0 mix-blend-screen"
    />
  );
}
