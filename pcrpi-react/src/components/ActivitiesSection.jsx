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
    <section id="activities" className="py-[90px] px-5 md:px-10 bg-bg">
      <div className="max-w-[1100px] mx-auto">
        <SectionHead
          tag="কার্যক্রম"
          title="আমরা কী করি?"
          description="গঠনতন্ত্র ধারা ৭ অনুযায়ী ক্লাবের নিয়মিত কার্যক্রমসমূহ।"
        />

        <div className="flex flex-wrap justify-center gap-[20px]">
          {activities.map((act, i) => (
            <motion.div
              key={act.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border border-border rounded-[16px] p-[28px] flex gap-[20px] transition-transform hover:-translate-y-1 w-full md:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]"
              style={{
                // Make the last 2 items on desktop 50% width to match the 3-top, 2-bottom design in image
                flexBasis: i >= 3 ? 'calc(50% - 10px)' : 'calc(33.333% - 14px)',
                flexGrow: i >= 3 ? 1 : 0,
              }}
            >
              <div className="font-teko text-[3rem] font-bold text-transparent" style={{ WebkitTextStroke: '1px rgba(0,212,255,0.3)' }}>
                {act.num}
              </div>
              <div>
                <h3 className="font-teko text-[1.4rem] font-semibold mb-[8px] tracking-[0.5px]">
                  {act.title}
                </h3>
                <p className="text-muted text-[0.9rem] leading-[1.8]">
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
