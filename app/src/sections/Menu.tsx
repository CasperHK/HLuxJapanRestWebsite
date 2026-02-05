import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const menuItems = [
  { id: 1, name: '鮪', nameEn: 'Maguro', price: '时令', image: '/ingredient-tuna.jpg' },
  { id: 2, name: '鰤', nameEn: 'Buri', price: '时令', image: '/ingredient-yellowtail.jpg' },
  { id: 3, name: '鮭', nameEn: 'Sake', price: '时令', image: '/ingredient-salmon.jpg' },
  { id: 4, name: '甘蝦', nameEn: 'Ama Ebi', price: '时令', image: '/ingredient-shrimp.jpg' },
  { id: 5, name: '雲丹', nameEn: 'Uni', price: '时令', image: '/ingredient-urchin.jpg' },
  { id: 6, name: '鮃', nameEn: 'Hirame', price: '时令', image: '/ingredient-halibut.jpg' },
];

const Menu = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cursorImageRef = useRef<HTMLDivElement>(null);
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isInSection, setIsInSection] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section title reveal
      gsap.fromTo('.menu-title',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Menu items stagger reveal
      gsap.fromTo('.menu-item',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.menu-list',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isInSection || !sectionRef.current) return;
      
      const rect = sectionRef.current.getBoundingClientRect();
      setMousePos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    };

    const section = sectionRef.current;
    if (section) {
      section.addEventListener('mousemove', handleMouseMove, { passive: true });
    }

    return () => {
      if (section) {
        section.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, [isInSection]);

  // Animate cursor image
  useEffect(() => {
    if (!cursorImageRef.current) return;

    if (hoveredItem !== null) {
      gsap.to(cursorImageRef.current, {
        x: mousePos.x - 150,
        y: mousePos.y - 150,
        scale: 1,
        opacity: 1,
        duration: 0.4,
        ease: 'power3.out',
      });
    } else {
      gsap.to(cursorImageRef.current, {
        scale: 0.8,
        opacity: 0,
        duration: 0.3,
        ease: 'power3.in',
      });
    }
  }, [mousePos, hoveredItem]);

  return (
    <section
      ref={sectionRef}
      id="menu"
      className="relative w-full min-h-screen py-24 sm:py-32 lg:py-40 bg-ink-black overflow-hidden"
      onMouseEnter={() => setIsInSection(true)}
      onMouseLeave={() => setIsInSection(false)}
    >
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-20">
        <img
          src="/texture-stone.jpg"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      {/* Cursor Following Image */}
      <div
        ref={cursorImageRef}
        className="absolute w-[300px] h-[300px] pointer-events-none z-50 opacity-0"
        style={{ transform: `translate(${mousePos.x - 150}px, ${mousePos.y - 150}px)` }}
      >
        {hoveredItem !== null && (
          <div className="relative w-full h-full overflow-hidden rounded-lg">
            <img
              src={menuItems[hoveredItem].image}
              alt={menuItems[hoveredItem].name}
              className="w-full h-full object-cover"
              style={{
                transform: `rotate(${(mousePos.x - 150) * 0.01}deg)`,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-black/60 to-transparent" />
            <div className="absolute bottom-4 left-4">
              <p className="font-display text-rice-white text-xl">{menuItems[hoveredItem].name}</p>
              <p className="font-body text-stone text-xs tracking-wider">{menuItems[hoveredItem].nameEn}</p>
            </div>
          </div>
        )}
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="menu-title text-center mb-16 sm:mb-20">
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-12 h-px bg-stone/30" />
            <span className="font-body text-xs tracking-[0.3em] text-stone uppercase">
              04 — 菜单
            </span>
            <div className="w-12 h-px bg-stone/30" />
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-rice-white mb-4">
            主厨发办
          </h2>
          <p className="font-body text-stone text-sm tracking-[0.2em] uppercase">
            Omakase Course
          </p>
        </div>

        {/* Menu List */}
        <div className="menu-list space-y-0">
          {menuItems.map((item, index) => (
            <div
              key={item.id}
              className="menu-item group"
              onMouseEnter={() => setHoveredItem(index)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <div
                className={`flex items-center justify-between py-6 sm:py-8 border-b border-stone/10 transition-all duration-500 ${
                  hoveredItem === index ? 'border-gold/30' : ''
                }`}
              >
                <div className="flex items-center gap-4 sm:gap-8">
                  <span
                    className={`font-display text-3xl sm:text-4xl lg:text-5xl font-light transition-colors duration-500 ${
                      hoveredItem === index ? 'text-gold' : 'text-rice-white'
                    }`}
                  >
                    {item.name}
                  </span>
                  <span className="font-body text-xs sm:text-sm text-stone/50 tracking-wider">
                    {item.nameEn}
                  </span>
                </div>
                <span
                  className={`font-body text-sm tracking-[0.2em] transition-colors duration-500 ${
                    hoveredItem === index ? 'text-gold' : 'text-stone/50'
                  }`}
                >
                  {item.price}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Course Info */}
        <div className="mt-16 text-center">
          <div className="inline-block glass px-8 py-6">
            <p className="font-display text-2xl text-rice-white mb-2">
              主厨发办套餐
            </p>
            <p className="font-body text-stone text-sm mb-4">
              八至十道精致料理 · 约两小时用餐时间
            </p>
            <p className="font-display text-3xl text-gold">
              ¥2,888 / 位
            </p>
            <p className="font-body text-xs text-stone/50 mt-2">
              * 价格需另加10%服务费
            </p>
          </div>
        </div>

        {/* Note */}
        <p className="mt-12 text-center font-body text-xs text-stone/40 max-w-2xl mx-auto">
          菜单根据时令每日更换，图片仅供参考。如有过敏或饮食禁忌，请提前告知。
        </p>
      </div>
    </section>
  );
};

export default Menu;
