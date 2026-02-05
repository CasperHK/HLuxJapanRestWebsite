import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, Clock, Users, Check, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';

gsap.registerPlugin(ScrollTrigger);

const timeSlots = [
  '17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30'
];

const partySizes = [1, 2, 3, 4, 5, 6];

const Reservation = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const [date, setDate] = useState<Date>();
  const [time, setTime] = useState<string>('');
  const [partySize, setPartySize] = useState<number>(2);
  const [name, setName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Form reveal animation
      gsap.fromTo(formRef.current,
        { opacity: 0, y: 50, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!date || !time || !name || !phone) return;

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const isFormValid = date && time && name && phone;

  return (
    <section
      ref={sectionRef}
      id="reservation"
      className="relative w-full min-h-screen py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/reservation-bg.jpg"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-ink-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-12 h-px bg-stone/30" />
            <span className="font-body text-xs tracking-[0.3em] text-stone uppercase">
              05 — 预订
            </span>
            <div className="w-12 h-px bg-stone/30" />
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-light text-rice-white mb-4">
            预订餐位
          </h2>
          <p className="font-body text-stone text-sm">
            请提前至少三天预订，我们期待与您相见
          </p>
        </div>

        {/* Glass Form */}
        <div
          ref={formRef}
          className="glass p-8 sm:p-12"
        >
          {isSubmitted ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-wasabi/20 flex items-center justify-center">
                <Check className="w-8 h-8 text-wasabi" />
              </div>
              <h3 className="font-display text-2xl text-rice-white mb-4">
                预订已确认
              </h3>
              <p className="font-body text-stone text-sm mb-6">
                我们已发送确认短信至您的手机，期待与您相见
              </p>
              <Button
                variant="outline"
                className="border-stone/30 text-rice-white hover:bg-stone/10"
                onClick={() => {
                  setIsSubmitted(false);
                  setDate(undefined);
                  setTime('');
                  setName('');
                  setPhone('');
                }}
              >
                再次预订
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Name Input */}
              <div className="relative">
                <label className="block font-body text-xs text-stone/60 tracking-wider uppercase mb-2">
                  姓名
                </label>
                <div className={`relative border-b transition-colors duration-300 ${
                  focusedField === 'name' ? 'border-gold' : 'border-stone/30'
                }`}>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField(null)}
                    className="w-full bg-transparent py-3 font-body text-rice-white placeholder:text-stone/40 focus:outline-none"
                    placeholder="请输入您的姓名"
                    required
                  />
                </div>
              </div>

              {/* Phone Input */}
              <div className="relative">
                <label className="block font-body text-xs text-stone/60 tracking-wider uppercase mb-2">
                  电话
                </label>
                <div className={`relative border-b transition-colors duration-300 ${
                  focusedField === 'phone' ? 'border-gold' : 'border-stone/30'
                }`}>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    onFocus={() => setFocusedField('phone')}
                    onBlur={() => setFocusedField(null)}
                    className="w-full bg-transparent py-3 font-body text-rice-white placeholder:text-stone/40 focus:outline-none"
                    placeholder="请输入您的手机号码"
                    required
                  />
                </div>
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Date Picker */}
                <div className="relative">
                  <label className="block font-body text-xs text-stone/60 tracking-wider uppercase mb-2">
                    日期
                  </label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <button
                        type="button"
                        className={`w-full flex items-center justify-between py-3 border-b transition-colors duration-300 ${
                          date ? 'border-gold' : 'border-stone/30 hover:border-stone/50'
                        }`}
                      >
                        <span className={`font-body ${
                          date ? 'text-rice-white' : 'text-stone/40'
                        }`}>
                          {date ? format(date, 'yyyy年MM月dd日', { locale: zhCN }) : '选择日期'}
                        </span>
                        <Calendar className="w-4 h-4 text-stone" />
                      </button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0 bg-ink-charcoal border-stone/20" align="start">
                      <CalendarComponent
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        disabled={(date) => date < new Date() || date.getDay() === 1}
                        className="bg-ink-charcoal"
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                {/* Time Selection */}
                <div className="relative">
                  <label className="block font-body text-xs text-stone/60 tracking-wider uppercase mb-2">
                    时间
                  </label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <button
                        type="button"
                        className={`w-full flex items-center justify-between py-3 border-b transition-colors duration-300 ${
                          time ? 'border-gold' : 'border-stone/30 hover:border-stone/50'
                        }`}
                      >
                        <span className={`font-body ${
                          time ? 'text-rice-white' : 'text-stone/40'
                        }`}>
                          {time || '选择时间'}
                        </span>
                        <Clock className="w-4 h-4 text-stone" />
                      </button>
                    </PopoverTrigger>
                    <PopoverContent className="w-48 bg-ink-charcoal border-stone/20" align="end">
                      <div className="grid grid-cols-2 gap-2">
                        {timeSlots.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setTime(slot)}
                            className={`py-2 px-3 text-sm font-body transition-colors duration-200 ${
                              time === slot
                                ? 'bg-gold/20 text-gold'
                                : 'text-stone hover:bg-stone/10'
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </PopoverContent>
                  </Popover>
                </div>
              </div>

              {/* Party Size */}
              <div className="relative">
                <label className="block font-body text-xs text-stone/60 tracking-wider uppercase mb-2">
                  人数
                </label>
                <div className="flex items-center gap-4">
                  <Users className="w-4 h-4 text-stone" />
                  <div className="flex gap-2">
                    {partySizes.map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setPartySize(size)}
                        className={`w-10 h-10 rounded-full font-body text-sm transition-all duration-300 ${
                          partySize === size
                            ? 'bg-gold text-ink-black'
                            : 'bg-stone/10 text-stone hover:bg-stone/20'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={!isFormValid || isSubmitting}
                className={`w-full py-6 font-body text-sm tracking-[0.2em] uppercase transition-all duration-500 ${
                  isFormValid
                    ? 'bg-gold text-ink-black hover:bg-gold-light'
                    : 'bg-stone/10 text-stone/50 cursor-not-allowed'
                }`}
              >
                {isSubmitting ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  '确认预订'
                )}
              </Button>
            </form>
          )}
        </div>

        {/* Contact Info */}
        <div className="mt-12 text-center">
          <p className="font-body text-xs text-stone/50 mb-2">
            预订咨询
          </p>
          <div className="flex items-center justify-center gap-6 text-sm">
            <a href="tel:+8621-1234-5678" className="font-body text-stone hover:text-gold transition-colors">
              +86 21-1234-5678
            </a>
            <span className="text-stone/30">|</span>
            <span className="font-body text-stone">
              上海市静安区南京西路1266号
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reservation;
