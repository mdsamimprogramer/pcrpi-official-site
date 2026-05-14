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
    <section id="objectives" className="py-[90px] px-5 md:px-10 bg-bg">
      <div className="max-w-[1100px] mx-auto">
        <SectionHead
          tag="উদ্দেশ্য"
          title="আমরা কী করতে চাই?"
          description="PC-RPI-এর প্রধান লক্ষ্যসমূহ — গঠনতন্ত্র ধারা ১.৮ অনুযায়ী।"
        />

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[20px]"
        >
          {objectives.map((obj, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="bg-card border border-border rounded-[16px] p-[28px] relative overflow-hidden transition-all duration-300 hover:-translate-y-[6px] hover:border-accent group"
            >
              {/* Top border glow effect */}
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#00d4ff] to-[#6c63ff] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              
              <div
                className="w-[52px] h-[52px] rounded-[14px] text-[24px] flex items-center justify-center mb-[16px]"
                style={{ background: obj.bg }}
              >
                {obj.icon}
              </div>
              <h3 className="font-teko text-[1.4rem] font-semibold mb-[8px] tracking-[0.5px]">
                {obj.title}
              </h3>
              <p className="text-muted text-[0.9rem] leading-[1.8]">
                {obj.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ObjectivesSection;
