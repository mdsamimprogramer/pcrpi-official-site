import { motion } from 'framer-motion';
import SectionHead from './SectionHead';
import LogoLargeSVG from './LogoLargeSVG';
import ShinyButton from './ShinyButton';

const tags = [
  'Non-Profit',
  'Educational',
  'Tech-Oriented',
  'Rangpur, BD',
];

const infoItems = [
  { icon: '🏛️', label: 'প্রতিষ্ঠান:', value: 'Rangpur Polytechnic Institute' },
  { icon: '💻', label: 'বিভাগ:', value: 'Computer Science & Technology' },
  { icon: '📅', label: 'প্রতিষ্ঠা:', value: '২০২৫ (১৪৪৭ হিজরি)' },
  { icon: '🌐', label: 'ধরন:', value: 'Non-Profit, Educational' },
];

const AboutSection = () => {
  return (
    <section id="about" className="section-padding bg-bg2 overflow-hidden">
      <div className="container-custom">
        <SectionHead
          tag="পরিচয়"
          title="আমরা কারা?"
          description="একটি অলাভজনক, শিক্ষামূলক ও প্রযুক্তিনির্ভর ক্লাব — Rangpur Polytechnic Institute থেকে।"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mt-8">
          {/* Left Side: Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <h3 className="font-teko text-[clamp(2.5rem,5vw,3.5rem)] font-bold text-white mb-6 uppercase tracking-tight">
              Programming Club — <span className="text-accent">RPI</span>
            </h3>
            
            <p className="text-muted text-[1.05rem] leading-relaxed mb-6">
              PC-RPI হলো Rangpur Polytechnic Institute (RPI)-এর কম্পিউটার সায়েন্স অ্যান্ড টেকনোলজি বিভাগের শিক্ষার্থীদের উদ্যোগে ২০২৫ সালে প্রতিষ্ঠিত একটি ক্লাব।
            </p>

            <p className="text-muted text-[1.05rem] leading-relaxed mb-8">
              এই ক্লাবের মূল উদ্দেশ্য হলো শিক্ষার্থীদের প্রোগ্রামিংয়ের ভয় দূর করা এবং তাদের দক্ষ প্রোগ্রামার হিসেবে গড়ে তোলা। <strong className="text-accent">"শেখো, শেয়ার করো, সৃষ্টি করো"</strong> — এই মূলনীতিতে আমরা বিশ্বাস করি।
            </p>

            <div className="flex flex-wrap gap-3 justify-center lg:justify-start mb-10">
              {tags.map((tag) => (
                <span key={tag} className="px-4 py-1.5 rounded-md bg-accent/10 border border-accent/20 text-accent font-mono text-xs uppercase tracking-wider">
                  {tag}
                </span>
              ))}
            </div>

            <ShinyButton variant="secondary" onClick={() => document.getElementById('activities').scrollIntoView({ behavior: 'smooth' })}>
              আমাদের কার্যক্রম দেখুন
            </ShinyButton>
          </motion.div>

          {/* Right Side: Identity Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="glass-morphism p-8 sm:p-12 rounded-[2rem] border border-white/10 relative z-10 overflow-hidden shadow-2xl">
              {/* Decorative background glow */}
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-accent/10 blur-[80px] rounded-full" />
              <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-accent2/10 blur-[80px] rounded-full" />

              <div className="flex flex-col items-center mb-10">
                <div className="w-24 h-24 bg-white/5 rounded-2xl flex items-center justify-center p-4 border border-white/10 shadow-inner mb-6">
                  <LogoLargeSVG />
                </div>
                <h4 className="font-teko text-4xl font-bold text-accent tracking-[4px] uppercase mb-1">
                  PC-RPI
                </h4>
                <p className="text-[10px] font-mono text-muted uppercase tracking-[3px]">
                  Programming Club — RPI
                </p>
              </div>

              <div className="space-y-4 mb-10">
                {infoItems.map((item, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-accent/30 transition-all duration-300">
                    <span className="text-xl opacity-80">{item.icon}</span>
                    <div className="flex flex-col">
                      <span className="text-[10px] font-mono text-muted uppercase tracking-wider mb-0.5">{item.label}</span>
                      <span className="text-sm font-medium text-text">{item.value}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-center p-5 rounded-2xl bg-accent/5 border border-accent/10">
                <p className="text-sm text-accent font-medium leading-relaxed italic">
                  "একসাথে শিখি, শেখাই, গড়ি একসাথে — ভয় নয়, প্রোগ্রামিং মানেই জয়ের পরিচয়।"
                </p>
              </div>
            </div>
            
            {/* Background elements for depth */}
            <div className="absolute -top-4 -right-4 w-full h-full border border-accent/20 rounded-[2.2rem] -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;