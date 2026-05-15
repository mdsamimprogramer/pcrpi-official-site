import { motion } from 'framer-motion';
import SectionHead from './SectionHead';

const activities = [
  {
    num: '01',
    title: 'কোডিং সেশন',
    desc: 'সপ্তাহে ৩ দিন প্রোগ্রামিং প্র্যাকটিস ও দক্ষতা উন্নয়নের জন্য নিয়মিত কোডিং ক্লাস।',
  },
  {
    num: '02',
    title: 'প্রজেক্ট ডেভেলপমেন্ট',
    desc: 'প্র্যাকটিক্যাল প্রজেক্ট তৈরি ও প্রদর্শনী — ওয়েব, অ্যাপ ও সফটওয়্যার।',
  },
  {
    num: '03',
    title: 'ওয়ার্কশপ ও সেমিনার',
    desc: 'টেকনিক্যাল সেশন ও জ্ঞান ভাগাভাগির বিশেষ অনুষ্ঠান। বিশেষজ্ঞদের সাথে সরাসরি কথা বলার সুযোগ।',
  },
  {
    num: '04',
    title: 'প্রোগ্রামিং কনটেস্ট',
    desc: 'প্রতিযোগিতামূলক প্রোগ্রামিং ও হ্যাকাথন ইভেন্ট। স্থানীয় ও জাতীয় পর্যায়ে অংশগ্রহণ।',
  },
  {
    num: '05',
    title: 'ক্যারিয়ার গাইডলাইন',
    desc: 'ভবিষ্যতের ক্যারিয়ারের জন্য সফট স্কিল সেশন, ইন্টারভিউ প্রস্তুতি ও গাইডলাইন।',
  },
];

const ActivitiesSection = () => {
  return (
    <section id="activities" className="w-full py-24 bg-bg">
      <div className="max-w-[1200px] w-full mx-auto px-5 md:px-8">
        <SectionHead
          tag="কার্যক্রম"
          title="আমরা কী করি?"
          description="গঠনতন্ত্র ধারা ৭ অনুযায়ী ক্লাবের নিয়মিত কার্যক্রমসমূহ।"
        />

        {/* Top Row (3 items) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          {activities.slice(0, 3).map((act, i) => (
            <motion.div
              key={act.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="w-full bg-card border border-border rounded-2xl p-7 flex gap-5 transition-transform hover:-translate-y-1"
            >
              <div className="font-teko text-5xl font-bold text-transparent shrink-0" style={{ WebkitTextStroke: '1px rgba(0,212,255,0.3)' }}>
                {act.num}
              </div>
              <div className="flex-1">
                <h3 className="font-teko text-2xl font-semibold mb-2 tracking-wide">
                  {act.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed">
                  {act.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Row (2 items) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:px-[16.666%]">
          {activities.slice(3, 5).map((act, i) => (
            <motion.div
              key={act.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i + 3) * 0.1 }}
              className="w-full bg-card border border-border rounded-2xl p-7 flex gap-5 transition-transform hover:-translate-y-1"
            >
              <div className="font-teko text-5xl font-bold text-transparent shrink-0" style={{ WebkitTextStroke: '1px rgba(0,212,255,0.3)' }}>
                {act.num}
              </div>
              <div className="flex-1">
                <h3 className="font-teko text-2xl font-semibold mb-2 tracking-wide">
                  {act.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed">
                  {act.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ActivitiesSection;
