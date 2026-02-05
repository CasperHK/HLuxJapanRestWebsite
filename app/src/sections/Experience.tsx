import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const experienceItems = [
  {
    id: '01',
    title: '抵达',
    subtitle: 'The Arrival',
    description: '推开沉重的木质门扉，喧嚣的世界被留在身后。幽暗的灯光下，桧木吧台散发着淡淡的香气。您将被引导至专属席位，一杯温热的煎茶，开启这场味觉之旅。',
  },
  {
    id: '02',
    title: '餐食',
    subtitle: 'The Meal',
    description: '每一道料理都是当日的惊喜。主厨根据清晨从市场精选的食材，设计独一无二的菜单。从先付到甘味，八至十道精致料理，如同四季流转的缩影。',
  },
  {
    id: '03',
    title: '余韵',
    subtitle: 'The Afterglow',
    description: '餐毕，您将被邀请至茶室稍作休息。一杯现磨抹茶，一块和菓子，回味方才的每一瞬间。这不仅是用餐，更是一场关于时间、技艺与自然的深度对话。',
  },
];

const Experience = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Pin the image while scrolling through text
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom bottom',
        pin: imageRef.current,
        pinSpacing: false,
      });

      // Animate each item as it comes into view
      experienceItems.forEach((_, index) => {
        ScrollTrigger.create({
          trigger: `#exp-item-${index}`,
          start: 'top center',
          end: 'bottom center',
          onEnter: () => setActiveIndex(index),
          onEnterBack: () => setActiveIndex(index),
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative w-full min-h-[300vh] bg-ink-black"
    >
      {/* Fixed Background Image */}
      <div
        ref={imageRef}
        className="absolute top-0 right-0 w-full lg:w-1/2 h-screen overflow-hidden"
      >
        <div className="relative w-full h-full">
          <img
            src="/restaurant-interior.jpg"
            alt="Restaurant Experience"
            className="w-full h-full object-cover"
            style={{
              transform: `scale(${1 + activeIndex * 0.05}) rotate(${activeIndex * 1 - 1}deg)`,
              transition: 'transform 1s cubic-bezier(0.19, 1, 0.22, 1)',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-ink-black/50 to-ink-black" />
          
          {/* Progress Indicator */}
          <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col gap-3">
            {experienceItems.map((_, index) => (
              <div
                key={index}
                className={`w-1 h-8 rounded-full transition-all duration-500 ${
                  index === activeIndex
                    ? 'bg-gold h-12'
                    : index < activeIndex
                    ? 'bg-gold/50'
                    : 'bg-stone/30'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Scrolling Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="h-screen flex flex-col justify-center">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-8">
              <span className="font-body text-xs tracking-[0.3em] text-stone uppercase">
                03 — 体验
              </span>
              <div className="flex-1 h-px bg-stone/20" />
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-rice-white mb-6">
              一瞬接着一瞬
            </h2>
            <p className="font-body text-stone text-base sm:text-lg leading-relaxed">
              在雅 Omakase，每一刻都是独一无二的。我们精心设计的用餐体验，
              将带您穿越味觉的四季，感受时间与技艺的完美交融。
            </p>
          </div>
        </div>

        {/* Experience Items */}
        {experienceItems.map((item, index) => (
          <div
            key={item.id}
            id={`exp-item-${index}`}
            className="h-screen flex items-center"
          >
            <div className="max-w-2xl">
              <div className="flex items-baseline gap-4 mb-6">
                <span
                  className={`font-display text-6xl sm:text-7xl font-light transition-colors duration-500 ${
                    index === activeIndex ? 'text-gold' : 'text-stone/30'
                  }`}
                >
                  {item.id}
                </span>
                <div>
                  <h3
                    className={`font-display text-2xl sm:text-3xl font-light transition-colors duration-500 ${
                      index === activeIndex ? 'text-rice-white' : 'text-stone/50'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p className="font-body text-xs tracking-[0.2em] text-stone/40 uppercase mt-1">
                    {item.subtitle}
                  </p>
                </div>
              </div>
              <p
                className={`font-body text-sm sm:text-base leading-relaxed transition-colors duration-500 ${
                  index === activeIndex ? 'text-stone' : 'text-stone/30'
                }`}
              >
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
