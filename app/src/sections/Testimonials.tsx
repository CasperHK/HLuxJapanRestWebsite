import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    id: 1,
    quote: '这是一场关于味觉、视觉与心灵的完美对话。每一贯寿司都像是艺术品，让人不忍下箸。',
    author: '陈明远',
    title: '美食评论家',
    source: '米其林指南',
  },
  {
    id: 2,
    quote: '井上主厨的技艺令人叹为观止。他对食材的理解和尊重，体现在每一个细节之中。',
    author: '山田优子',
    title: '料理研究家',
    source: '日本食文化协会',
  },
  {
    id: 3,
    quote: '在雅 Omakase 的用餐体验，让我重新定义了什么是极致的餐饮。这不仅仅是一顿饭，更是一场仪式。',
    author: '张薇',
    title: '生活方式编辑',
    source: 'Vogue',
  },
  {
    id: 4,
    quote: '从第一口到最后一口，都是惊喜。主厨对温度和时机的掌控，展现了真正的大师风范。',
    author: 'Michael Chen',
    title: '餐饮投资人',
    source: 'Forbes',
  },
  {
    id: 5,
    quote: '在这里，时间仿佛静止。只有食物、技艺和心灵的交流。这是真正的侘寂之美。',
    author: '李雅琳',
    title: '艺术策展人',
    source: '艺术新闻',
  },
  {
    id: 6,
    quote: '每一道料理都讲述着季节的故事。这种对时令的尊重，是最高级的料理哲学。',
    author: '王建国',
    title: '美食作家',
    source: '食界',
  },
];

const Testimonials = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const track1Ref = useRef<HTMLDivElement>(null);
  const track2Ref = useRef<HTMLDivElement>(null);
  const [isPaused1, setIsPaused1] = useState(false);
  const [isPaused2, setIsPaused2] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title reveal
      gsap.fromTo('.testimonials-title',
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const TestimonialCard = ({ testimonial, isPaused }: { testimonial: typeof testimonials[0], isPaused: boolean }) => (
    <div
      className={`flex-shrink-0 w-[350px] sm:w-[400px] p-6 sm:p-8 glass-light transition-transform duration-500 ${
        isPaused ? 'scale-105' : 'scale-100'
      }`}
    >
      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-3 h-3 fill-gold text-gold" />
        ))}
      </div>
      
      {/* Quote */}
      <p className="font-body text-sm text-rice-white/90 leading-relaxed mb-6">
        "{testimonial.quote}"
      </p>
      
      {/* Author */}
      <div className="flex items-center justify-between">
        <div>
          <p className="font-display text-rice-white">{testimonial.author}</p>
          <p className="font-body text-xs text-stone">{testimonial.title}</p>
        </div>
        <span className="font-body text-xs text-stone/50">
          {testimonial.source}
        </span>
      </div>
    </div>
  );

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="relative w-full py-24 sm:py-32 bg-ink-black overflow-hidden"
    >
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-10">
        <img
          src="/texture-charred-wood.jpg"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      {/* Section Header */}
      <div className="testimonials-title text-center mb-16 px-4">
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="w-12 h-px bg-stone/30" />
          <span className="font-body text-xs tracking-[0.3em] text-stone uppercase">
            宾客心声
          </span>
          <div className="w-12 h-px bg-stone/30" />
        </div>
        <h2 className="font-display text-3xl sm:text-4xl font-light text-rice-white">
          他们如是说
        </h2>
      </div>

      {/* Track 1 - Left */}
      <div
        className="mb-6 overflow-hidden"
        onMouseEnter={() => setIsPaused1(true)}
        onMouseLeave={() => setIsPaused1(false)}
      >
        <div
          ref={track1Ref}
          className={`flex gap-6 ${isPaused1 ? '' : 'animate-marquee'}`}
          style={{ width: 'fit-content' }}
        >
          {[...testimonials, ...testimonials].map((testimonial, index) => (
            <TestimonialCard key={`t1-${index}`} testimonial={testimonial} isPaused={isPaused1} />
          ))}
        </div>
      </div>

      {/* Track 2 - Right */}
      <div
        className="overflow-hidden"
        onMouseEnter={() => setIsPaused2(true)}
        onMouseLeave={() => setIsPaused2(false)}
      >
        <div
          ref={track2Ref}
          className={`flex gap-6 ${isPaused2 ? '' : 'animate-marquee-reverse'}`}
          style={{ width: 'fit-content', marginLeft: '-200px' }}
        >
          {[...testimonials.slice(3), ...testimonials.slice(0, 3), ...testimonials.slice(3), ...testimonials.slice(0, 3)].map((testimonial, index) => (
            <TestimonialCard key={`t2-${index}`} testimonial={testimonial} isPaused={isPaused2} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
