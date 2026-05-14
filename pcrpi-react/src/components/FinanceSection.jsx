import { motion } from 'framer-motion';
import SectionHead from './SectionHead';

const financeCards = [
  {
    title: 'তহবিলের উৎস',
    desc: 'ইনস্টিটিউট অনুদান, স্পনসর, সদস্য ফি এবং বাইরের অনুদান থেকে ক্লাবের তহবিল গঠিত হবে।',
  },
  {
    title: 'অনুমোদন বাধ্যতামূলক',
    desc: 'সকল আর্থিক লেনদেনের আগে কার্যনির্বাহী কমিটির অনুমোদন নিতে হবে। সভাপতি ও সাধারণ সম্পাদকের সম্মতি প্রয়োজন।',
  },
  {
    title: 'মাসিক প্রতিবেদন',
    desc: 'কোষাধ্যক্ষ প্রতি মাসে আয়-ব্যয়ের হিসাব তৈরি করবেন এবং সভায় প্রতিবেদন আকারে উপস্থাপন করবেন।',
  },
  {
    title: 'স্বচ্ছতা ও নিরীক্ষা',
    desc: 'তহবিল ব্যবহারে স্বচ্ছতা বজায় রাখতে সকল নথি সংরক্ষণ করতে হবে। বার্ষিক আর্থিক অডিট অর্ধ-বার্ষিক সভায় উপস্থাপন করা হবে।',
  },
];

const FinanceSection = () => {
  return (
    <section id="finance" className="py-[90px] px-5 md:px-10 bg-bg2">
      <div className="max-w-[1100px] mx-auto">
        <SectionHead
          tag="আর্থিক নীতি"
          title="তহবিল ব্যবস্থাপনা"
          description="গঠনতন্ত্র ধারা ৬ — ক্লাবের আর্থিক নীতিমালা।"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px]">
          {financeCards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border border-[rgba(255,255,255,0.05)] rounded-[14px] p-[24px] text-[0.9rem] text-muted leading-[1.8] transition-all hover:-translate-y-1 hover:border-[rgba(108,99,255,0.3)] group"
            >
              <h4 className="text-text font-teko text-[1.2rem] font-semibold mb-[8px] tracking-[0.5px]">
                {card.title}
              </h4>
              <p>{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FinanceSection;
