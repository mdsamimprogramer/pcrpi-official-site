import { useState, useEffect, useCallback } from 'react';
import ShinyButton from './ShinyButton';

const slides = [
  {
    id: 0,
    bg: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1600&q=80',
    badge: 'প্রতিষ্ঠা ২০২৫',
    title: (
      <>
        ক্যারিয়ার <span className="text-accent">গাইড</span><br />
        &amp; <span className="text-accent2">স্কিল বিল্ড</span>
      </>
    ),
    desc: 'সফল হোক লক্ষ্য, স্বপ্ন হোক সত্যি — PC-RPI এর সাথে। Rangpur Polytechnic Institute-এর কম্পিউটার সায়েন্স বিভাগের শিক্ষার্থীদের জন্য একটি অলাভজনক প্রযুক্তি ক্লাব।',
    buttons: [
      { label: 'যোগ দিন', target: 'about', type: 'main' },
    ],
  },
  {
    id: 1,
    bg: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1600&q=80',
    badge: 'শেখো। শেয়ার করো। সৃষ্টি করো।',
    title: (
      <>
        ভয় নয়, <span className="text-accent">প্রোগ্রামিং</span><br />
        মানেই <span className="text-accent2">জয়ের</span> পরিচয়
      </>
    ),
    desc: 'আমরা শিখি একসাথে, শিখাই একে অপরকে এবং তৈরি করি নতুন কিছু। PC-RPI তে আপনাকে স্বাগতম।',
    buttons: [
      { label: 'যোগ দিন', target: 'about', type: 'main' },
    ],
  },
];

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);
  const total = slides.length;

  const goTo = useCallback((n) => {
    setCurrent(((n % total) + total) % total);
  }, [total]);

  useEffect(() => {
    const timer = setInterval(() => goTo(current + 1), 5000);
    return () => clearInterval(timer);
  }, [current, goTo]);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="h-screen relative overflow-hidden pt-16 bg-bg">
      <div className="relative w-full h-full">
        {slides.map((slide, i) => (
          <div
            key={slide.id}
            className={`absolute inset-0 flex items-center justify-center transition-opacity duration-900 ${
              i === current ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
            }`}
          >
            {/* Background Image */}
            <div
              className={`absolute inset-0 bg-cover bg-center brightness-[0.3] saturate-[1.2] transition-transform duration-[8000ms] ease-out ${
                i === current ? 'scale-105' : 'scale-100'
              }`}
              style={{ backgroundImage: `url('${slide.bg}')` }}
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-[rgba(3,7,18,0.8)] to-[rgba(8,12,29,0.6)]" />

            {/* Content */}
            <div className={`relative z-10 text-center px-5 max-w-[860px] ${i === current ? 'animate-fade-up' : ''}`}>
              <div className="inline-flex items-center gap-2 bg-[rgba(0,229,255,0.1)] border border-[rgba(0,229,255,0.35)] rounded-full px-5 py-1.5 mb-6 font-mono text-[11px] text-accent tracking-[2px]">
                <span className="w-[7px] h-[7px] bg-accent rounded-full animate-pulse" />
                {slide.badge}
              </div>

              <h1 className="font-teko text-[clamp(3.5rem,10vw,7rem)] font-bold leading-[1.1] tracking-[2px] mb-4 text-white uppercase">
                {slide.title}
              </h1>

              <p className="text-[clamp(1rem,2.5vw,1.3rem)] text-[rgba(241,245,249,0.8)] max-w-[680px] mx-auto mb-9 leading-[1.8]">
                {slide.desc}
              </p>

              <div className="flex gap-4 justify-center flex-wrap">
                {slide.buttons.map((btn, idx) => (
                  <ShinyButton
                    key={idx}
                    variant={btn.type === 'main' ? 'primary' : 'secondary'}
                    size="lg"
                    onClick={() => scrollTo(btn.target)}
                  >
                    {btn.label}
                  </ShinyButton>
                ))}
              </div>
            </div>
          </div>
        ))}

        {/* Arrow Buttons */}
        <div className="absolute top-1/2 w-full flex justify-between px-5 z-10 -translate-y-1/2">
          <button
            onClick={() => goTo(current - 1)}
            className="w-12 h-12 bg-[rgba(0,229,255,0.1)] border border-white/10 rounded-full text-accent text-xl cursor-pointer flex items-center justify-center transition-all duration-200 hover:bg-[rgba(0,229,255,0.25)]"
          >
            ←
          </button>
          <button
            onClick={() => goTo(current + 1)}
            className="w-12 h-12 bg-[rgba(0,229,255,0.1)] border border-white/10 rounded-full text-accent text-xl cursor-pointer flex items-center justify-center transition-all duration-200 hover:bg-[rgba(0,229,255,0.25)]"
          >
            →
          </button>
        </div>

        {/* Dots */}
        <div className="absolute bottom-9 left-1/2 -translate-x-1/2 flex items-center gap-3 z-10">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`w-2 h-2 rounded-full cursor-pointer transition-all duration-300 border-none ${
                i === current ? 'bg-accent scale-[1.4] shadow-[0_0_12px_rgba(0,229,255,0.6)]' : 'bg-white/20'
              }`}
            />
          ))}
        </div>

        {/* Counter */}
        <div className="absolute bottom-9 right-10 z-10 font-mono text-xs text-muted">
          {String(current + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </div>
      </div>
    </section>
  );
};

export default HeroSlider;
