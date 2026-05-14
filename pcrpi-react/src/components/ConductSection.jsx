import { motion } from 'framer-motion';
import SectionHead from './SectionHead';

const conductRules = [
  'সকল সদস্যের প্রতি সম্মানজনক আচরণ বজায় রাখা।',
  'ক্লাবের অভ্যন্তরীণ তথ্য, সিদ্ধান্ত বা বিতর্ক বাইরে প্রকাশ না করা।',
  'ক্লাবের নাম ব্যবহার করে কোনো ব্যক্তিগত সুবিধা গ্রহণ না করা।',
  'অন্য সদস্যের কাজ বা ধারণা চুরি কেজি না করা (Academic Integrity বজায় রাখা)।',
  'ক্লাবের সম্পদ ও যন্ত্রপাতি যত্নসহকারে ব্যবহার করা।',
  'বিনা কারণে ধারাবাহিকভাবে ৩টি সভায় অনুপস্থিত না থাকা।',
];

const ConductSection = () => {
  return (
    <section id="conduct" className="py-[90px] px-5 md:px-10 bg-bg">
      <div className="max-w-[1100px] mx-auto">
        <SectionHead
          tag="আচরণবিধি"
          title="সদস্যদের নিয়মকানুন"
          description="গঠনতন্ত্র ধারা ৮ — সকল সদস্যকে এই নিয়মগুলো মেনে চলতে হবে।"
        />

        <ul className="list-none grid grid-cols-1 md:grid-cols-2 gap-[14px]">
          {conductRules.map((rule, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border border-[rgba(255,255,255,0.05)] rounded-[12px] px-[20px] py-[16px] flex gap-[12px] items-start text-[0.92rem] text-muted leading-[1.7] conduct-check transition-all hover:border-[rgba(0,212,255,0.2)]"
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
