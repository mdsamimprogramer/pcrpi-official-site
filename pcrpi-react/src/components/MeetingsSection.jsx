import { motion } from 'framer-motion';
import SectionHead from './SectionHead';

const meetings = [
  {
    freq: 'প্রতি সপ্তাহে',
    title: 'সাপ্তাহিক সভা',
    desc: 'টিম লিডারদের নিয়ে প্রতিটি গ্রুপের অগ্রগতি, শেখার অবস্থা ও সমস্যা আলোচনা। Technical Coordinator পরিচালনা করবেন।',
  },
  {
    freq: 'প্রতি মাসে',
    title: 'মাসিক সভা',
    desc: 'সকল Executive Members-এর উপস্থিতিতে চলমান কার্যক্রম, আর্থিক প্রতিবেদন ও ইভেন্ট পরিকল্পনা পর্যালোচনা।',
  },
  {
    freq: 'প্রতি ৬ মাসে',
    title: 'অর্ধ-বার্ষিক সভা',
    desc: 'সকল সদস্যদের নিয়ে বৃহৎ সভা। গত ৬ মাসের কার্যক্রম পর্যালোচনা, পুরস্কার প্রদান ও ভবিষ্যৎ পরিকল্পনা।',
  },
  {
    freq: 'প্রয়োজনে',
    title: 'বিশেষ সভা',
    desc: 'সভাপতি, সহ-সভাপতি বা সাধারণ সম্পাদক যেকোনো সময় বিশেষ সভা ডাকতে পারবেন। কমপক্ষে ৩ দিন আগে নোটিশ দিতে হবে।',
  },
];

const MeetingsSection = () => {
  return (
    <section id="meetings" className="w-full py-24 bg-bg2">
      <div className="max-w-[1200px] w-full mx-auto px-5 md:px-8">
        <SectionHead
          tag="সভাসমূহ"
          title="মিটিং শিডিউল"
          description="গঠনতন্ত্র ধারা ৫ অনুযায়ী সভার নিয়মাবলী।"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {meetings.map((meet, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="w-full bg-card border-l-[3px] border-l-accent border-[rgba(255,255,255,0.05)] rounded-lg p-6 relative transition-transform hover:-translate-y-1"
            >
              <div className="font-mono text-xs text-accent mb-2.5">
                {meet.freq}
              </div>
              <h3 className="font-teko text-xl font-semibold mb-2 tracking-wide">
                {meet.title}
              </h3>
              <p className="text-muted text-sm leading-relaxed">
                {meet.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MeetingsSection;
