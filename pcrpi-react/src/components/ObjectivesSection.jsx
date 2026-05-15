import { motion } from 'framer-motion';
import SectionHead from './SectionHead';

const objectives = [
  {
    icon: '💡',
    bg: 'rgba(0,212,255,0.1)',
    title: 'ভয় দূর করা',
    desc: 'শিক্ষার্থীদের প্রোগ্রামিংয়ের ভয় দূর করে যুক্তি ও সমস্যা সমাধানের দক্ষতা বৃদ্ধি করা।',
  },
  {
    icon: '🏆',
    bg: 'rgba(108,99,255,0.1)',
    title: 'প্রতিযোগিতা',
    desc: 'প্রতিযোগিতামূলক প্রোগ্রামিং, ওয়েব, অ্যাপ ও সফটওয়্যার ডেভেলপমেন্টে আগ্রহ সৃষ্টি করা।',
  },
  {
    icon: '🤝',
    bg: 'rgba(255,107,53,0.1)',
    title: 'টিমওয়ার্ক',
    desc: 'সদস্যদের প্র্যাকটিক্যাল প্রজেক্টে যুক্ত করা ও দলগত কাজের দক্ষতা শেখানো।',
  },
  {
    icon: '🌐',
    bg: 'rgba(0,212,255,0.1)',
    title: 'জাতীয় প্রতিযোগিতা',
    desc: 'স্থানীয় ও জাতীয় প্রতিযোগিতায় অংশগ্রহণের সুযোগ তৈরি করা।',
  },
  {
    icon: '🔬',
    bg: 'rgba(108,99,255,0.1)',
    title: 'টেক কালচার',
    desc: 'ইনস্টিটিউটের শিক্ষার্থীদের মধ্যে প্রযুক্তি সংস্কৃতি (Tech Culture) গড়ে তোলা।',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const ObjectivesSection = () => {
  return (
    <section id="objectives" className="w-full py-24 bg-bg">
      <div className="max-w-[1200px] w-full mx-auto px-5 md:px-8">
        <SectionHead
          tag="উদ্দেশ্য"
          title="আমরা কী করতে চাই?"
          description="PC-RPI-এর প্রধান লক্ষ্যসমূহ — গঠনতন্ত্র ধারা ১.৮ অনুযায়ী।"
        />

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col gap-6"
        >
          {/* Top Row (3 items) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {objectives.slice(0, 3).map((obj, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="w-full bg-card border border-border rounded-2xl p-7 relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-accent group"
              >
                {/* Top border glow effect */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#00d4ff] to-[#6c63ff] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                
                <div
                  className="w-14 h-14 rounded-xl text-2xl flex items-center justify-center mb-5"
                  style={{ background: obj.bg }}
                >
                  {obj.icon}
                </div>
                <h3 className="font-teko text-2xl font-semibold mb-2 tracking-wide">
                  {obj.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed">
                  {obj.desc}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Bottom Row (2 items) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:px-[16.666%]">
            {objectives.slice(3, 5).map((obj, i) => (
              <motion.div
                key={i + 3}
                variants={itemVariants}
                className="w-full bg-card border border-border rounded-2xl p-7 relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-accent group"
              >
                {/* Top border glow effect */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#00d4ff] to-[#6c63ff] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                
                <div
                  className="w-14 h-14 rounded-xl text-2xl flex items-center justify-center mb-5"
                  style={{ background: obj.bg }}
                >
                  {obj.icon}
                </div>
                <h3 className="font-teko text-2xl font-semibold mb-2 tracking-wide">
                  {obj.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed">
                  {obj.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ObjectivesSection;
