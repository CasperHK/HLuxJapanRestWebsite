import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Philosophy = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Text reveal animation
      const textElements = textRef.current?.querySelectorAll('.reveal-text');
      if (textElements) {
        gsap.fromTo(textElements,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: textRef.current,
              start: 'top 80%',
              end: 'top 30%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Image curtain reveal
      gsap.fromTo(imageRef.current,
        { clipPath: 'inset(0 100% 0 0)' },
        {
          clipPath: 'inset(0 0% 0 0)',
          duration: 1.4,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: imageRef.current,
            start: 'top 80%',
            end: 'top 30%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Parallax effect on image
      gsap.to(imageContainerRef.current, {
        y: -80,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="philosophy"
      className="relative w-full min-h-screen py-24 sm:py-32 lg:py-40 bg-ink-black overflow-hidden"
    >
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-30">
        <img
          src="/texture-charred-wood.jpg"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text Content - Left */}
          <div ref={textRef} className="order-2 lg:order-1">
            {/* Section Label */}
            <div className="reveal-text flex items-center gap-4 mb-8">
              <span className="font-body text-xs tracking-[0.3em] text-stone uppercase">
                01 — 理念
              </span>
              <div className="flex-1 h-px bg-stone/20" />
            </div>

            {/* Main Quote */}
            <h2 className="reveal-text font-display text-2xl sm:text-3xl lg:text-4xl font-light text-rice-white leading-relaxed mb-8">
              我们相信，料理不仅是食物，更是记忆的载体。
            </h2>

            {/* Description */}
            <div className="space-y-6">
              <p className="reveal-text font-body text-sm sm:text-base text-stone leading-relaxed">
                在雅 Omakase，每一贯寿司都承载着季节的故事。我们只选用当季最优质的食材，
                从丰洲市场直送的新鲜渔获，到精心挑选的北海道越光米。
              </p>
              <p className="reveal-text font-body text-sm sm:text-base text-stone leading-relaxed">
                主厨井上健一以三十年的精湛技艺，将传统江户前寿司的精髓与现代美学完美融合。
                每一次用餐，都是一场关于时间、技艺与自然的对话。
              </p>
            </div>

            {/* Decorative Element */}
            <div className="reveal-text mt-12 flex items-center gap-6">
              <div className="w-16 h-16 border border-stone/20 rounded-full flex items-center justify-center">
                <span className="font-brush text-gold text-2xl">雅</span>
              </div>
              <div className="text-vertical font-body text-xs tracking-[0.3em] text-stone/60">
                一期一会
              </div>
            </div>
          </div>

          {/* Image - Right */}
          <div className="order-1 lg:order-2 relative">
            <div
              ref={imageContainerRef}
              className="relative aspect-[4/5] lg:aspect-[3/4] overflow-hidden"
            >
              <div
                ref={imageRef}
                className="absolute inset-0"
              >
                <img
                  src="/restaurant-interior.jpg"
                  alt="Restaurant Interior"
                  className="w-full h-full object-cover"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-ink-black/60 via-transparent to-transparent" />
              </div>

              {/* Floating accent */}
              <div className="absolute -bottom-4 -left-4 w-24 h-24 border border-gold/30 rounded-full animate-float" />
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-wasabi/20 rounded-full blur-xl animate-pulse-glow" />
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-stone/20 to-transparent" />
    </section>
  );
};

export default Philosophy;
