import { motion } from 'framer-motion';
import SectionHead from './SectionHead';

const positions = [
  { icon: '👑', title: 'সভাপতি (President)', desc: 'সামগ্রিক নেতৃত্ব ও পরিচালনা', count: '১ জন' },
  { icon: '⭐', title: 'সহ-সভাপতি (VP)', desc: 'সভাপতির অনুপস্থিতিতে দায়িত্ব পালন', count: '১ জন' },
  { icon: '📋', title: 'সাধারণ সম্পাদক', desc: 'দৈনন্দিন কার্যক্রম পরিচালনা', count: '১ জন' },
  { icon: '💰', title: 'কোষাধ্যক্ষ (Treasurer)', desc: 'আর্থিক লেনদেন ও হিসাব সংরক্ষণ', count: '১ জন' },
  { icon: '⚙️', title: 'Technical Coordinator', desc: 'কোডিং সেশন ও প্রজেক্ট পরিচালনা', count: '২ জন' },
  { icon: '🎯', title: 'Event Manager', desc: 'ইভেন্ট পরিকল্পনা ও বাস্তবায়ন', count: '২ জন' },
  { icon: '📢', title: 'PR Secretary', desc: 'প্রচার, মিডিয়া ও সোশ্যাল মিডিয়া', count: '২ জন' },
  { icon: '👥', title: 'দলনেতা (Group Leader)', desc: 'গ্রুপের শিক্ষার্থীদের গাইড করা', count: 'প্রয়োজন অনুযায়ী' },
  { icon: '🎓', title: 'উপদেষ্টা (Advisor)', desc: 'শিক্ষক ও অভিজ্ঞ সাবেক সদস্য', count: 'প্রয়োজন অনুযায়ী' },
];

const memberTypes = [
  {
    type: 'TYPE 01',
    title: 'General Member',
    desc: 'নতুন যোগদানকারী শিক্ষার্থী। শুধু আগ্রহ ও শেখার মানসিকতা থাকলেই চলবে। দুর্বল হলেও সমস্যা নেই।',
  },
  {
    type: 'TYPE 02',
    title: 'Active Member',
    desc: 'নিয়মিত কার্যক্রমে অংশগ্রহণকারী সদস্য। নির্বাচনে প্রার্থী হওয়া ও ভোট দেওয়ার অধিকার আছে।',
  },
  {
    type: 'TYPE 03',
    title: 'Executive Member',
    desc: 'নির্বাচিত কমিটির সদস্য এবং টিম লিডার। ক্লাব পরিচালনার মূল দায়িত্বে থাকেন।',
  },
  {
    type: 'TYPE 04',
    title: 'Advisor Member',
    desc: 'শিক্ষক ও অভিজ্ঞ সাবেক সদস্য। পরামর্শ দেন, তবে ভোটাধিকার নেই।',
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
  hidden: { opacity: 0, x: -10 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4 } },
};

const TeamSection = () => {
  return (
    <section id="team" className="w-full py-24 bg-bg3">
      <div className="max-w-[1200px] w-full mx-auto px-5 md:px-8">
        <SectionHead
          tag="কমিটি"
          title="ক্লাব কাঠামো"
          description="গঠনতন্ত্র ধারা ৩ অনুযায়ী পদ ও দায়িত্ব বিতরণ।"
        />

        {/* Positions Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {positions.map((pos, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="w-full bg-card border border-border rounded-xl px-5 py-4 flex items-center gap-4 transition-transform hover:border-accent2 hover:translate-x-1"
            >
              <div className="w-11 h-11 rounded-lg shrink-0 bg-gradient-to-br from-accent2 to-accent flex items-center justify-center text-lg">
                {pos.icon}
              </div>
              <div className="flex-1 overflow-hidden">
                <h4 className="text-sm md:text-base font-bold mb-0.5 text-text truncate">
                  {pos.title}
                </h4>
                <p className="text-xs text-muted leading-tight truncate">{pos.desc}</p>
                <span className="font-mono text-[10px] text-accent bg-[rgba(0,212,255,0.1)] px-2 py-0.5 rounded mt-1.5 inline-block">
                  {pos.count}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Divider */}
        <hr className="border-none border-t border-border my-16 w-full" />

        {/* Member Types */}
        <SectionHead tag="সদস্যপদ" title="সদস্যের প্রকারভেদ" />

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12"
        >
          {memberTypes.map((mem, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="w-full bg-card border border-border2 rounded-xl p-6 transition-transform hover:-translate-y-1"
            >
              <div className="font-mono text-xs text-accent2 tracking-widest mb-2 font-bold">
                {mem.type}
              </div>
              <h3 className="font-teko text-xl font-semibold mb-2 text-text">
                {mem.title}
              </h3>
              <p className="text-muted text-sm leading-relaxed">
                {mem.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TeamSection;
