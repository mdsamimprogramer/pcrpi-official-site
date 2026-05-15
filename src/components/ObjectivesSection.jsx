import { motion } from 'framer-motion';
import SectionHead from './SectionHead';

const objectives = [
  {
    icon: '💡',
    title: 'ভয় দূর করা',
    desc: 'শিক্ষার্থীদের প্রোগ্রামিংয়ের ভয় দূর করে যুক্তি ও সমস্যা সমাধানের দক্ষতা বৃদ্ধি করা।',
    accent: 'var(--color-accent)',
  },
  {
    icon: '🏆',
    title: 'প্রতিযোগিতা',
    desc: 'প্রতিযোগিতামূলক প্রোগ্রামিং, ওয়েব, অ্যাপ ও সফটওয়্যার ডেভেলপমেন্টে আগ্রহ সৃষ্টি করা।',
    accent: 'var(--color-accent2)',
  },
  {
    icon: '🤝',
    title: 'টিমওয়ার্ক',
    desc: 'সদস্যদের প্র্যাকটিক্যাল প্রজেক্টে যুক্ত করা ও দলগত কাজের দক্ষতা শেখানো।',
    accent: 'var(--color-accent3)',
  },
  {
    icon: '📈',
    title: 'দক্ষতা বৃদ্ধি',
    desc: 'নিয়মিত কোডিং সেশন ও প্রজেক্টের মাধ্যমে সদস্যদের টেকনিক্যাল স্কিল বৃদ্ধি করা।',
    accent: 'var(--color-accent)',
  },
  {
    icon: '🔬',
    title: 'টেক কালচার',
    desc: 'ইনস্টিটিউটের শিক্ষার্থীদের মধ্যে প্রযুক্তি সংস্কৃতি (Tech Culture) গড়ে তোলা।',
    accent: 'var(--color-accent2)',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const ObjectivesSection = () => {
  return (
    <section id="objectives" className="section-padding bg-bg relative overflow-hidden">
      {/* Background glow elements */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-accent/5 blur-[120px] rounded-full -translate-x-1/2" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-accent2/5 blur-[120px] rounded-full translate-x-1/2" />

      <div className="container-custom relative z-10">
        <SectionHead
          tag="উদ্দেশ্য"
          title="আমরা কী করতে চাই?"
          description="PC-RPI-এর প্রধান লক্ষ্যসমূহ — আমাদের লক্ষ্য ও মিশন যা আমাদের এগিয়ে নিয়ে চলে।"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12"
        >
          {objectives.map((obj, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className={`glass-card p-10 flex flex-col items-center text-center group ${
                i === objectives.length - 1 && objectives.length % 3 !== 0 ? 'lg:col-start-2' : ''
              }`}
            >
              <div 
                className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl mb-8 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6 shadow-lg"
                style={{ background: `rgba(255, 255, 255, 0.03)`, border: `1px solid rgba(255, 255, 255, 0.05)` }}
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-transparent to-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                {obj.icon}
              </div>

              <h3 className="font-teko text-3xl font-bold text-white mb-4 uppercase tracking-wide group-hover:text-accent transition-colors">
                {obj.title}
              </h3>

              <p className="text-muted leading-relaxed text-[0.95rem] opacity-80 group-hover:opacity-100 transition-opacity">
                {obj.desc}
              </p>

              <div className="w-12 h-1 bg-accent/20 rounded-full mt-8 group-hover:w-24 group-hover:bg-accent transition-all duration-500" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ObjectivesSection;