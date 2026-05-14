import { motion } from 'framer-motion';
import SectionHead from './SectionHead';

const conductRules = [
  'সকল সদস্যের প্রতি সম্মানজনক আচরণ বজায় রাখা।',
  'ক্লাবের অভ্যন্তরীণ তথ্য, সিদ্ধান্ত বা বিতর্ক বাইরে প্রকাশ না করা।',
  'ক্লাবের নাম ব্যবহার করে কোনো ব্যক্তিগত সুবিধা গ্রহণ না করা।',
  'অন্য সদস্যের কাজ বা ধারণা চুরি না করা (Academic Integrity বজায় রাখা)।',
  'ক্লাবের সম্পদ ও যন্ত্রপাতি যত্নসহকারে ব্যবহার করা।',
  'বিনা কারণে ধারাবাহিকভাবে ৩টি সভায় অনুপস্থিত না থাকা।',
];

const ConductSection = () => {
  return (
    <section id="conduct" className="w-full py-24 bg-bg">
      <div className="max-w-[1200px] w-full mx-auto px-5 md:px-8">
        <SectionHead
          tag="আচরণবিধি"
          title="সদস্যদের নিয়মকানুন"
          description="গঠনতন্ত্র ধারা ৮ — সকল সদস্যকে এই নিয়মগুলো মেনে চলতে হবে।"
        />

        <ul className="list-none grid grid-cols-1 md:grid-cols-2 gap-4">
          {conductRules.map((rule, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="w-full bg-card border border-[rgba(255,255,255,0.05)] rounded-xl px-5 py-4 flex gap-3 items-start text-sm text-muted leading-relaxed conduct-check transition-all hover:border-[rgba(0,212,255,0.2)]"
            >
              {rule}
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ConductSection;
