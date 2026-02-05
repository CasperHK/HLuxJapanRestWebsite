import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ArrowDown } from 'lucide-react';

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial state
      gsap.set(logoRef.current, { opacity: 0, y: 50 });
      gsap.set(subtitleRef.current, { opacity: 0, y: 30 });
      gsap.set(ctaRef.current, { opacity: 0, y: 20 });
      gsap.set(imageRef.current, { scale: 1.1, opacity: 0 });

      // Entry animation timeline
      const tl = gsap.timeline({ delay: 0.3 });
      
      tl.to(imageRef.current, {
        opacity: 1,
        scale: 1,
        duration: 1.8,
        ease: 'power3.out',
      })
      .to(logoRef.current, {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: 'power3.out',
      }, '-=1.2')
      .to(subtitleRef.current, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
      }, '-=0.8')
      .to(ctaRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
      }, '-=0.6');
    }, heroRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
      const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
      setMousePos({ x: x * 20, y: y * 20 });
    };

    const hero = heroRef.current;
    if (hero) {
      hero.addEventListener('mousemove', handleMouseMove, { passive: true });
    }

    return () => {
      if (hero) {
        hero.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={heroRef}
      className="relative w-full h-screen overflow-hidden bg-ink-black"
    >
      {/* Background Image with Parallax */}
      <div
        ref={imageRef}
        className="absolute inset-0 w-full h-full"
        style={{
          transform: `translate(${-mousePos.x}px, ${-mousePos.y}px) scale(1.05)`,
          transition: 'transform 0.3s ease-out',
        }}
      >
        <img
          src="/hero-sushi.jpg"
          alt="Omakase Experience"
          className="w-full h-full object-cover"
        />
        {/* Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/50" />
      </div>

      {/* Grain Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay">
        <svg className="w-full h-full">
          <filter id="noise">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noise)" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 sm:px-6 lg:px-8">
        {/* Main Logo */}
        <div ref={logoRef} className="text-center mb-6">
          <h1 className="font-display text-[80px] sm:text-[120px] md:text-[160px] lg:text-[200px] font-light text-rice-white tracking-[0.2em] leading-none">
            雞媽媽
          </h1>
        </div>

        {/* Subtitle */}
        <div ref={subtitleRef} className="text-center mb-12">
          <p className="font-body text-sm sm:text-base md:text-lg tracking-[0.4em] uppercase text-stone-light">
            Tori Mama
          </p>
          <div className="mt-4 flex items-center justify-center gap-4">
            <div className="w-12 h-px bg-stone/50" />
            <span className="font-body text-xs tracking-[0.3em] text-stone">
              日本菜拉麵居酒屋
            </span>
            <div className="w-12 h-px bg-stone/50" />
          </div>
        </div>

        {/* CTA Button */}
        <div ref={ctaRef}>
          <button
            onClick={() => scrollToSection('reservation')}
            className="group relative px-8 py-4 border border-stone/30 hover:border-gold transition-all duration-500 ease-fluid"
          >
            <span className="absolute inset-0 bg-gold/10 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-fluid origin-left" />
            <span className="relative font-body text-sm tracking-[0.2em] uppercase text-rice-white flex items-center gap-3">
              预订餐位
              <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform duration-300" />
            </span>
          </button>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-ink-black to-transparent" />
    </section>
  );
};

export default Hero;
