import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Chef = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image scale animation
      gsap.fromTo(imageRef.current,
        { scale: 1.2, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Content reveal
      const contentElements = contentRef.current?.querySelectorAll('.reveal-content');
      if (contentElements) {
        gsap.fromTo(contentElements,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: contentRef.current,
              start: 'top 70%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Marquee fade in
      gsap.fromTo(marqueeRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const chefName = "主厨 健一 井上";
  const repeatedText = Array(10).fill(chefName).join(" · ");

  return (
    <section
      ref={sectionRef}
      id="chef"
      className="relative w-full min-h-screen py-24 sm:py-32 lg:py-40 bg-ink-black overflow-hidden"
    >
      {/* Background Marquee */}
      <div
        ref={marqueeRef}
        className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden"
      >
        <div
          className={`whitespace-nowrap ${isHovered ? 'animate-none' : 'animate-marquee'}`}
          style={{
            fontSize: 'clamp(80px, 15vw, 200px)',
            fontFamily: 'Noto Serif JP, serif',
            color: 'rgba(118, 118, 118, 0.08)',
            fontWeight: 300,
            letterSpacing: '0.1em',
          }}
        >
          {repeatedText}
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Chef Image - Left */}
          <div
            ref={imageRef}
            className="relative"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <div className="relative aspect-[3/4] overflow-hidden group">
              <img
                src="/chef-portrait.jpg"
                alt="Chef Kenichi Inoue"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-fluid"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-ink-black/80 via-transparent to-transparent" />
              
              {/* Corner Accents */}
              <div className="absolute top-4 left-4 w-12 h-12 border-t border-l border-gold/40" />
              <div className="absolute bottom-4 right-4 w-12 h-12 border-b border-r border-gold/40" />
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 bg-ink-charcoal border border-stone/20 px-6 py-4">
              <p className="font-body text-xs text-stone tracking-[0.2em] uppercase">
                30年经验
              </p>
              <p className="font-display text-lg text-rice-white mt-1">
                江户前寿司大师
              </p>
            </div>
          </div>

          {/* Content - Right */}
          <div ref={contentRef}>
            {/* Section Label */}
            <div className="reveal-content flex items-center gap-4 mb-8">
              <span className="font-body text-xs tracking-[0.3em] text-stone uppercase">
                02 — 主厨
              </span>
              <div className="flex-1 h-px bg-stone/20" />
            </div>

            {/* Title */}
            <h2 className="reveal-content font-display text-3xl sm:text-4xl lg:text-5xl font-light text-rice-white mb-8">
              行政总厨
              <span className="block text-gold mt-2">井上健一</span>
            </h2>

            {/* Bio */}
            <div className="space-y-6">
              <p className="reveal-content font-body text-sm sm:text-base text-stone leading-relaxed">
                井上健一出生于东京浅草，15岁起便在著名的寿司老店"大和寿司"开始修行。
                历经十五年的严格训练，他精通了从鱼类处理到米饭烹制的每一个细节。
              </p>
              <p className="reveal-content font-body text-sm sm:text-base text-stone leading-relaxed">
                2015年，他远赴纽约，在曼哈顿开设了第一家"雅 Omakase"，
                凭借其精湛的技艺和对食材的极致追求，于2018年荣获米其林二星殊荣。
              </p>
              <p className="reveal-content font-body text-sm sm:text-base text-stone leading-relaxed">
                "每一贯寿司，都应该是主厨与客人之间的一次心灵对话。"
                <span className="text-stone/60 block mt-2 text-xs">— 井上健一</span>
              </p>
            </div>

            {/* Signature */}
            <div className="reveal-content mt-12">
              <div className="font-brush text-gold text-3xl opacity-60">
                井上
              </div>
              <div className="mt-2 w-24 h-px bg-gradient-to-r from-gold/60 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Chef;
