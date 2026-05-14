import { useState, useEffect, useCallback } from 'react';

const slides = [
  {
    id: 0,
    bg: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1600&q=80',
    badge: 'প্রতিষ্ঠা ২০২৫',
    title: (
      <>
        Programming<br />
        <span className="text-accent">Club RPI</span>
      </>
    ),
    desc: 'Rangpur Polytechnic Institute-এর কম্পিউটার সায়েন্স বিভাগের শিক্ষার্থীদের জন্য একটি অলাভজনক প্রযুক্তি ক্লাব।',
    buttons: [
      { label: 'ক্লাব সম্পর্কে জানুন', target: 'about', type: 'main' },
      { label: 'কার্যক্রম দেখুন', target: 'activities', type: 'ghost' },
    ],
  },
  {
    id: 1,
    bg: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1600&q=80',
    badge: 'আমাদের লক্ষ্য',
    title: (
      <>
        শেখো। <span className="text-[#a78bfa]">শেয়ার</span>
        <br />
        করো। <span className="text-accent">সৃষ্টি করো।</span>
      </>
    ),
    desc: (
      <>
        ভয় নয়, প্রোগ্রামিং মানেই জয়ের পরিচয়।<br />
        একসাথে শিখি, শেখাই, গড়ি একসাথে।
      </>
    ),
    buttons: [
      { label: 'উদ্দেশ্য পড়ুন', target: 'objectives', type: 'main' },
    ],
  },
  {
    id: 2,
    bg: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1600&q=80',
    badge: 'সপ্তাহে ৩ দিন',
    title: (
      <>
        কোডিং <span className="text-accent3">সেশন</span> &amp;
        <br />
        <span className="text-accent">প্রজেক্ট</span> বিল্ড
      </>
    ),
    desc: 'প্র্যাকটিক্যাল প্রজেক্ট, ওয়েব ডেভেলপমেন্ট, অ্যাপ মেকিং — হাতে-কলমে শেখার সুযোগ প্রতি সপ্তাহে।',
    buttons: [
      { label: 'কার্যক্রম দেখুন', target: 'activities', type: 'main' },
      { label: 'মিটিং শিডিউল', target: 'meetings', type: 'ghost' },
    ],
  },
  {
    id: 3,
    bg: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1600&q=80',
    badge: 'প্রতিযোগিতা',
    title: (
      <>
        <span className="text-accent">হ্যাকাথন</span> &amp;
        <br />
        <span className="text-[#a78bfa]">কনটেস্ট</span>
      </>
    ),
    desc: 'স্থানীয় ও জাতীয় প্রোগ্রামিং প্রতিযোগিতায় অংশগ্রহণের সুযোগ। নিজেকে প্রমাণ করুন, দলকে এগিয়ে নিন।',
    buttons: [
      { label: 'দলের পরিচয়', target: 'team', type: 'main' },
    ],
  },
  {
    id: 4,
    bg: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1600&q=80',
    badge: 'ভবিষ্যৎ',
    title: (
      <>
        ক্যারিয়ার <span className="text-accent">গাইড</span>
        <br />
        &amp; <span className="text-[#a78bfa]">স্কিল বিল্ড</span>
      </>
    ),
    desc: 'সফট স্কিল, টেক স্কিল, ক্যারিয়ার পরিকল্পনা — RPI থেকেই শুরু হোক স্বপ্নের যাত্রা।',
    buttons: [
      { label: 'আরো জানুন', target: 'about', type: 'main' },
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
            <div className="absolute inset-0 bg-gradient-to-br from-[rgba(6,11,24,0.7)] to-[rgba(11,18,40,0.5)]" />

            {/* Content */}
            <div className={`relative z-10 text-center px-5 max-w-[860px] ${i === current ? 'animate-fadeUp' : ''}`}>
              <div className="inline-flex items-center gap-2 bg-[rgba(0,212,255,0.1)] border border-[rgba(0,212,255,0.35)] rounded-full px-5 py-1.5 mb-6 font-mono text-[11px] text-accent tracking-[2px]">
                <span className="w-[7px] h-[7px] bg-accent rounded-full animate-pulse" />
                {slide.badge}
              </div>

              <h1 className="font-teko text-[clamp(3rem,8vw,6rem)] font-bold leading-[1.1] tracking-[2px] mb-4 text-white">
                {slide.title}
              </h1>

              <p className="text-[clamp(1rem,2.5vw,1.25rem)] text-[rgba(232,240,255,0.8)] max-w-[640px] mx-auto mb-7 leading-[1.8]">
                {slide.desc}
              </p>

              <div className="flex gap-3 justify-center flex-wrap">
                {slide.buttons.map((btn, idx) =>
                  btn.type === 'main' ? (
                    <button
                      key={idx}
                      onClick={() => scrollTo(btn.target)}
                      className="bg-gradient-to-br from-accent to-accent2 text-white border-none px-8 py-3.5 rounded-[10px] text-[15px] font-bold cursor-pointer font-bengali transition-all duration-200 shadow-[0_4px_20px_rgba(0,212,255,0.25)] hover:-translate-y-[3px] hover:shadow-[0_8px_30px_rgba(0,212,255,0.35)]"
                    >
                      {btn.label}
                    </button>
                  ) : (
                    <button
                      key={idx}
                      onClick={() => scrollTo(btn.target)}
                      className="bg-transparent text-text border border-[rgba(255,255,255,0.2)] px-8 py-3.5 rounded-[10px] text-[15px] font-medium cursor-pointer font-bengali transition-all duration-200 hover:border-accent hover:text-accent"
                    >
                      {btn.label}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>
        ))}

        {/* Arrow Buttons */}
        <div className="absolute top-1/2 w-full flex justify-between px-5 z-10 -translate-y-1/2">
          <button
            onClick={() => goTo(current - 1)}
            className="w-12 h-12 bg-[rgba(0,212,255,0.1)] border border-border rounded-full text-accent text-xl cursor-pointer flex items-center justify-center transition-all duration-200 hover:bg-[rgba(0,212,255,0.25)]"
          >
            ←
          </button>
          <button
            onClick={() => goTo(current + 1)}
            className="w-12 h-12 bg-[rgba(0,212,255,0.1)] border border-border rounded-full text-accent text-xl cursor-pointer flex items-center justify-center transition-all duration-200 hover:bg-[rgba(0,212,255,0.25)]"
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
                i === current ? 'bg-accent scale-[1.4] shadow-[0_0_8px_var(--color-accent)]' : 'bg-[rgba(255,255,255,0.3)]'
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
