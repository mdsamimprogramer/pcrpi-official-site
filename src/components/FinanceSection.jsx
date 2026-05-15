import { motion } from 'framer-motion';
import SectionHead from './SectionHead';

const financeCards = [
  { title: 'তহবিলের উৎস', desc: 'ইনস্টিটিউট অনুদান, স্পনসর, সদস্য ফি এবং বাইরের অনুদান থেকে ক্লাবের তহবিল গঠিত হবে।' },
  { title: 'অনুমোদন বাধ্যতামূলক', desc: 'সকল আর্থিক লেনদেনের আগে কার্যনির্বাহী কমিটির অনুমোদন নিতে হবে। সভাপতি ও সাধারণ সম্পাদকের সম্মতি প্রয়োজন।' },
  { title: 'মাসিক প্রতিবেদন', desc: 'কোষাধ্যক্ষ প্রতি মাসে আয়-ব্যয়ের হিসাব তৈরি করবেন এবং সভায় প্রতিবেদন আকারে উপস্থাপন করবেন।' },
  { title: 'স্বচ্ছতা ও নিরীক্ষা', desc: 'তহবিল ব্যবহারে স্বচ্ছতা বজায় রাখতে সকল নথি সংরক্ষণ করতে হবে। বার্ষিক অডিট সভায় উপস্থাপন করা হবে।' },
];

const FinanceSection = () => {
  return (
    <section id="finance" className="section-padding bg-bg overflow-hidden relative">
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent/10 to-transparent" />
      
      <div className="container-custom relative z-10">
        <SectionHead
          tag="আর্থিক নীতি"
          title="তহবিল ব্যবস্থাপনা"
          description="গঠনতন্ত্র ধারা ৬ অনুযায়ী ক্লাবের আর্থিক স্বচ্ছতা ও ব্যবস্থাপনা।"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {financeCards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="glass-card p-8 group"
            >
              <h4 className="font-teko text-2xl font-bold text-white mb-4 uppercase tracking-wide group-hover:text-accent transition-colors">
                {card.title}
              </h4>

              <p className="text-muted text-sm leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity">
                {card.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FinanceSection;