import { motion } from 'framer-motion';
import SectionHead from './SectionHead';

const activities = [
  { num: '01', title: 'কোডিং সেশন', desc: 'সপ্তাহে ৩ দিন প্রোগ্রামিং প্র্যাকটিস ও দক্ষতা উন্নয়নের জন্য নিয়মিত কোডিং ক্লাস।' },
  { num: '02', title: 'প্রজেক্ট ডেভেলপমেন্ট', desc: 'প্র্যাকটিক্যাল প্রজেক্ট তৈরি ও প্রদর্শনী — ওয়েব, অ্যাপ ও সফটওয়্যার।' },
  { num: '03', title: 'ওয়ার্কশপ ও সেমিনার', desc: 'টেকনিক্যাল সেশন ও জ্ঞান ভাগাভাগির বিশেষ অনুষ্ঠান। বিশেষজ্ঞদের সাথে সরাসরি কথা বলার সুযোগ।' },
  { num: '04', title: 'প্রোগ্রামিং কনটেস্ট', desc: 'প্রতিযোগিতামূলক প্রোগ্রামিং ও হ্যাকাথন ইভেন্ট। স্থানীয় ও জাতীয় পর্যায়ে অংশগ্রহণ।' },
  { num: '05', title: 'ক্যারিয়ার গাইডলাইন', desc: 'ভবিষ্যতের ক্যারিয়ারের জন্য সফট স্কিল সেশন, ইন্টারভিউ প্রস্তুতি ও গাইডলাইন।' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: 'easeOut' } },
};

const ActivitiesSection = () => {
  return (
    <section id="activities" className="section-padding bg-bg">
      <div className="container-custom">
        <SectionHead
          tag="কার্যক্রম"
          title="আমরা কী করি?"
          description="আমাদের নিয়মিত কার্যক্রম যা শিক্ষার্থীদের বাস্তব অভিজ্ঞতা অর্জনে সাহায্য করে।"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12"
        >
          {activities.map((act, i) => (
            <motion.div
              key={act.num}
              variants={itemVariants}
              className={`glass-card p-8 flex gap-6 hover:border-accent/30 group transition-all duration-500 ${
                i >= 3 ? 'lg:translate-x-1/2' : ''
              }`}
            >
              <div className="font-teko text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-accent/40 to-transparent group-hover:from-accent transition-all duration-500 leading-none">
                {act.num}
              </div>

              <div className="flex-1">
                <h3 className="font-teko text-2xl font-bold text-white mb-3 uppercase tracking-wide group-hover:text-accent transition-colors">
                  {act.title}
                </h3>
                <p className="text-muted text-[0.9rem] leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity">
                  {act.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ActivitiesSection;