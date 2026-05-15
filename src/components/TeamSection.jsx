import { motion } from 'framer-motion';
import SectionHead from './SectionHead';

const positions = [
  { icon: '👑', title: 'সভাপতি (President)', desc: 'সামগ্রিক নেতৃত্ব ও পরিচালনা', count: '১ জন' },
  { icon: '⭐', title: 'সহ-সভাপতি (VP)', desc: 'সভাপতির অনুপস্থিতিতে দায়িত্ব পালন', count: '১ জন' },
  { icon: '📋', title: 'সাধারণ সম্পাদক', desc: 'দৈনন্দিন কার্যক্রম পরিচালনা', count: '১ জন' },
  { icon: '💰', title: 'কোষাধ্যক্ষ (Treasurer)', desc: 'আর্থিক লেনদেন ও হিসাব সংরক্ষণ', count: '১ জন' },
  { icon: '⚙️', title: 'Technical Coordinator', desc: 'কোডিং সেশন পরিচালনা', count: '২ জন' },
  { icon: '🎯', title: 'Event Manager', desc: 'ইভেন্ট পরিকল্পনা ও বাস্তবায়ন', count: '২ জন' },
  { icon: '📢', title: 'PR Secretary', desc: 'প্রচার ও মিডিয়া ম্যানেজমেন্ট', count: '২ জন' },
  { icon: '👥', title: 'দলনেতা (Group Leader)', desc: 'সদস্যদের গাইড করা', count: 'প্রয়োজন অনুযায়ী' },
  { icon: '🎓', title: 'উপদেষ্টা (Advisor)', desc: 'শিক্ষক ও অভিজ্ঞ মেন্টর', count: 'প্রয়োজন অনুযায়ী' },
];

const memberTypes = [
  { type: 'TYPE 01', title: 'General Member', desc: 'নতুন যোগদানকারী শিক্ষার্থী। শুধু আগ্রহ ও শেখার মানসিকতা থাকলেই চলবে।' },
  { type: 'TYPE 02', title: 'Active Member', desc: 'নিয়মিত কার্যক্রমে অংশগ্রহণকারী সদস্য। ভোট দেওয়ার অধিকার আছে।' },
  { type: 'TYPE 03', title: 'Executive Member', desc: 'নির্বাচিত কমিটির সদস্য এবং টিম লিডার। মূল দায়িত্বে থাকেন।' },
  { type: 'TYPE 04', title: 'Advisor Member', desc: 'শিক্ষক ও সাবেক সদস্য। যারা আমাদের পরামর্শ দিয়ে সাহায্য করেন।' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9, y: 20 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const TeamSection = () => {
  return (
    <section id="team" className="section-padding bg-bg3">
      <div className="container-custom">
        <SectionHead
          tag="কমিটি"
          title="ক্লাব কাঠামো"
          description="গঠনতন্ত্র ধারা ৩ অনুযায়ী পদ ও দায়িত্ব বিতরণ যা আমাদের প্রসাশনিক ভিত্তি।"
        />

        {/* Positions Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12"
        >
          {positions.map((pos, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="glass-card p-4 flex items-center gap-4 hover:border-accent/40 group"
            >
              <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-lg border border-white/5 group-hover:bg-accent/10 group-hover:border-accent/20 transition-all duration-300">
                {pos.icon}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-[13px] font-bold text-white truncate uppercase tracking-wide">
                  {pos.title}
                </h4>
                <p className="text-[10px] text-muted truncate">
                  {pos.desc}
                </p>
                <div className="text-[9px] font-mono text-accent/70 mt-0.5">
                  {pos.count}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Membership Section */}
        <div className="mt-32">
          <SectionHead
            tag="সদস্যপদ"
            title="সদস্যের ধরনভেদ"
            description="আমাদের ক্লাবে যোগ দেওয়ার ধাপ ও সদস্যপদের ধরণসমূহ।"
          />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12"
          >
            {memberTypes.map((mem, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="glass-card p-8 text-center border-b-4 border-b-accent2/20 hover:border-b-accent transition-all duration-500 group"
              >
                <div className="font-mono text-[10px] text-accent tracking-[4px] mb-4 opacity-60 group-hover:opacity-100 transition-opacity">
                  {mem.type}
                </div>
                <h3 className="font-teko text-2xl font-bold text-white mb-4 uppercase tracking-wider group-hover:text-accent transition-colors">
                  {mem.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity">
                  {mem.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;