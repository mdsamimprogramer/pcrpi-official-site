import { motion } from 'framer-motion';
import SectionHead from './SectionHead';

const conductRules = [
  'সকল সদস্যের প্রতি সম্মানজনক আচরণ বজায় রাখা।',
  'ক্লাবের অভ্যন্তরীণ তথ্য বা সিদ্ধান্ত বাইরে প্রকাশ না করা।',
  'ক্লাবের নাম ব্যবহার করে ব্যক্তিগত সুবিধা গ্রহণ না করা।',
  'অন্য সদস্যের কাজ বা ধারণা চুরি না করা (Academic Integrity)।',
  'ক্লাবের সম্পদ ও যন্ত্রপাতি যত্নসহকারে ব্যবহার করা।',
  'বিনা কারণে ধারাবাহিকভাবে ৩টি সভায় অনুপস্থিত না থাকা।',
];

const ConductSection = () => {
  return (
    <section id="conduct" className="section-padding bg-bg3">
      <div className="container-custom">
        <SectionHead
          tag="আচরণবিধি"
          title="গঠনতন্ত্র ও নিয়মাবলী"
          description="আমাদের ক্লাবের শৃঙ্খলা বজায় রাখতে সকল সদস্যকে এই নিয়মগুলো মেনে চলতে হবে।"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {conductRules.map((rule, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              className="glass-card p-6 flex items-start gap-4 hover:border-accent/30 group"
            >
              <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent text-xs shrink-0 group-hover:bg-accent group-hover:text-bg transition-all duration-300">
                {i + 1}
              </div>
              <p className="text-muted text-sm leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity pt-1">
                {rule}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ConductSection;