import { motion } from 'framer-motion';
import SectionHead from './SectionHead';
import LogoLargeSVG from './LogoLargeSVG';

const tags = ['Non-Profit', 'Educational', 'Tech-Oriented', 'Rangpur, BD', 'Est. 2025'];

const infoItems = [
  { icon: '📍', label: 'প্রতিষ্ঠান:', value: 'Rangpur Polytechnic Institute' },
  { icon: '🏛️', label: 'বিভাগ:', value: 'Computer Science & Technology' },
  { icon: '📅', label: 'প্রতিষ্ঠা:', value: '২০২৫ (১৪৪৭ হিজরি)' },
  { icon: '🌐', label: 'ধরন:', value: 'Non-Profit, Educational' },
  { icon: '📌', label: 'স্লোগান:', value: 'Learn, Share, Create' },
];

const AboutSection = () => {
  return (
    <section id="about" className="w-full py-24 bg-bg2">
      <div className="max-w-[1200px] w-full mx-auto px-5 md:px-8">
        <SectionHead
          tag="পরিচয়"
          title="আমরা কারা?"
          description="একটি অলাভজনক, শিক্ষামূলক ও প্রযুক্তিনির্ভর ক্লাব — Rangpur Polytechnic Institute থেকে।"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Side */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="w-full"
          >
            <h2 className="font-teko text-[clamp(2rem,4vw,2.8rem)] font-bold leading-[1.2] mb-5">
              Programming Club — <span className="text-accent">RPI</span>
            </h2>
            <p className="text-muted leading-[1.9] mb-3.5 text-[0.95rem]">
              PC-RPI হলো Rangpur Polytechnic Institute (RPI)-এর কম্পিউটার সায়েন্স অ্যান্ড টেকনোলজি বিভাগের শিক্ষার্থীদের উদ্যোগে ২০২৫ সালে প্রতিষ্ঠিত একটি ক্লাব।
            </p>
            <p className="text-muted leading-[1.9] mb-3.5 text-[0.95rem]">
              এই ক্লাবের মূল উদ্দেশ্য হলো শিক্ষার্থীদের প্রোগ্রামিংয়ের ভয় দূর করা এবং তাদের দক্ষ প্রোগ্রামার হিসেবে গড়ে তোলা। <strong className="text-text">"শেখো, শেয়ার করো, সৃষ্টি করো"</strong> — এই মূলনীতিতে আমরা বিশ্বাস করি।
            </p>
            <p className="text-muted leading-[1.9] mb-3.5 text-[0.95rem]">
              ইনস্টিটিউটের যেকোনো শিক্ষার্থী এই ক্লাবে যোগ দিতে পারবেন। দুর্বল হলেও কোনো সমস্যা নেই — শেখার ইচ্ছাই যথেষ্ট।
            </p>
            <div className="flex flex-wrap gap-2 mt-5">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-[rgba(0,212,255,0.07)] border border-border rounded-md px-3 py-1.5 text-xs text-accent font-mono"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right Side */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full bg-card border border-border2 rounded-2xl p-6 sm:p-10 relative overflow-hidden about-glow"
          >
            {/* Logo */}
            <div className="flex flex-col items-center mb-8">
              <LogoLargeSVG />
              <div className="font-teko text-4xl font-bold text-accent tracking-[4px] leading-none mt-4">
                PC-RPI
              </div>
              <div className="text-xs text-muted tracking-[2px] text-center mt-1">
                PROGRAMMING CLUB — RPI
              </div>
            </div>

            {/* Info List */}
            <ul className="list-none w-full">
              {infoItems.map((item, i) => (
                <li
                  key={i}
                  className={`flex items-start sm:items-center gap-3 py-3 text-sm text-muted ${
                    i < infoItems.length - 1 ? 'border-b border-[rgba(255,255,255,0.05)]' : ''
                  }`}
                >
                  <div className="w-8 h-8 bg-[rgba(0,212,255,0.1)] rounded-md flex items-center justify-center text-sm shrink-0">
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    <strong className="text-text">{item.label}</strong> {item.value}
                  </div>
                </li>
              ))}
            </ul>

            {/* Slogan Card */}
            <div className="w-full bg-gradient-to-br from-[rgba(0,212,255,0.08)] to-[rgba(108,99,255,0.08)] border border-border rounded-xl p-5 text-center mt-6 text-sm text-text italic leading-loose">
              "একসাথে শিখি, শেখাই, গড়ি একসাথে —<br />
              ভয় নয়, প্রোগ্রামিং মানেই জয়ের পরিচয়।"
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;