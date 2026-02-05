import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Phone, Clock, Instagram } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Footer reveal animation
      gsap.fromTo('.footer-content',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 90%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative w-full bg-ink-black pt-24 pb-8 overflow-hidden"
    >
      {/* Background Watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <span
          className="font-display text-[300px] sm:text-[400px] lg:text-[500px] font-light text-stone/[0.02] select-none whitespace-nowrap"
          style={{ transform: 'translateY(20%)' }}
        >
          雞媽媽
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          {/* Brand */}
          <div className="footer-content lg:col-span-2">
            <h3 className="font-display text-4xl text-rice-white mb-4">雞媽媽</h3>
            <p className="font-body text-stone text-sm leading-relaxed max-w-md mb-6">
              雞媽媽 Omakase 致力于传承江户前寿司的精髓，以当季最优质的食材，
              呈现极致的用餐体验。每一贯寿司，都是时间与技艺的结晶。
            </p>
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-stone/30 flex items-center justify-center hover:border-gold hover:bg-gold/10 transition-all duration-300"
              >
                <Instagram className="w-4 h-4 text-stone" />
              </a>
            </div>
          </div>

          {/* Contact */}
          <div className="footer-content">
            <h4 className="font-body text-xs tracking-[0.2em] text-stone/50 uppercase mb-6">
              聯絡方式
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-stone/50 mt-0.5 flex-shrink-0" />
                <span className="font-body text-sm text-stone">
                  西環石塘咀屈地街20號地舖
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-stone/50 flex-shrink-0" />
                <a href="tel:+8621-1234-5678" className="font-body text-sm text-stone hover:text-gold transition-colors">
                  +86 21-1234-5678
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div className="footer-content">
            <h4 className="font-body text-xs tracking-[0.2em] text-stone/50 uppercase mb-6">
              營業時間
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-stone/50 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-body text-sm text-rice-white">周二至周日</p>
                  <p className="font-body text-sm text-stone">17:00 - 22:00</p>
                </div>
              </li>
              <li className="font-body text-xs text-stone/50 mt-4">
                周一休息
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-stone/20 to-transparent mb-8" />

        {/* Bottom Bar */}
        <div className="footer-content flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-stone/40">
            © 2025 雅 Omakase. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="font-body text-xs text-stone/40 hover:text-stone transition-colors">
              隐私政策
            </a>
            <a href="#" className="font-body text-xs text-stone/40 hover:text-stone transition-colors">
              使用条款
            </a>
          </div>
        </div>
      </div>

      {/* Decorative Top Line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
    </footer>
  );
};

export default Footer;
