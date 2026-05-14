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
    <section id="meetings" className="py-[90px] px-5 md:px-10 bg-bg2">
      <div className="max-w-[1100px] mx-auto">
        <SectionHead
          tag="সভাসমূহ"
          title="মিটিং শিডিউল"
          description="গঠনতন্ত্র ধারা ৫ অনুযায়ী সভার নিয়মাবলী।"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[16px]">
          {meetings.map((meet, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border-l-[3px] border-l-accent border-[rgba(255,255,255,0.05)] rounded-[8px] p-[24px] relative transition-transform hover:-translate-y-[4px]"
            >
              <div className="font-mono text-[11px] text-accent mb-[10px]">
                {meet.freq}
              </div>
              <h3 className="font-teko text-[1.35rem] font-semibold mb-[8px] tracking-[0.5px]">
                {meet.title}
              </h3>
              <p className="text-muted text-[0.88rem] leading-[1.8]">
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
