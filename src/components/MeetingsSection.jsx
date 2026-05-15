import { motion } from 'framer-motion';
import SectionHead from './SectionHead';

const meetings = [
  { freq: 'প্রতি সপ্তাহে', title: 'সাপ্তাহিক সভা', desc: 'টিম লিডারদের নিয়ে প্রতিটি গ্রুপের অগ্রগতি, শেখার অবস্থা ও সমস্যা আলোচনা।' },
  { freq: 'প্রতি মাসে', title: 'মাসিক সভা', desc: 'Executive Members-এর সাথে কার্যক্রম, আর্থিক প্রতিবেদন ও পরিকল্পনা পর্যালোচনা।' },
  { freq: 'প্রতি ৬ মাসে', title: 'অর্ধ-বার্ষিক সভা', desc: 'বৃহৎ সভা, কার্যক্রম পর্যালোচনা, পুরস্কার ও ভবিষ্যৎ পরিকল্পনা।' },
  { freq: 'প্রয়োজনে', title: 'বিশেষ সভা', desc: 'সভাপতি বা সম্পাদক যেকোনো সময় বিশেষ সভা ডাকতে পারবেন।' },
];

const MeetingsSection = () => {
  return (
    <section id="meetings" className="section-padding bg-bg2 relative overflow-hidden">
      {/* Decorative lines */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <div className="container-custom">
        <SectionHead
          tag="সভাসমূহ"
          title="মিটিং শিডিউল"
          description="আমাদের সভার ধরন ও সময়সূচী যা আমাদের সমন্বয় নিশ্চিত করে।"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {meetings.map((meet, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="glass-card p-8 group relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-accent scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-500" />
              
              <div className="font-mono text-[10px] text-accent tracking-[3px] mb-4 uppercase opacity-70 group-hover:opacity-100 transition-opacity">
                {meet.freq}
              </div>

              <h3 className="font-teko text-2xl font-bold text-white mb-4 uppercase tracking-wide group-hover:text-accent transition-colors">
                {meet.title}
              </h3>

              <p className="text-muted text-sm leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity">
                {meet.desc}
              </p>

              <div className="mt-8 flex justify-end">
                <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-xs text-muted group-hover:border-accent group-hover:text-accent transition-all duration-300">
                  {i + 1}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MeetingsSection;