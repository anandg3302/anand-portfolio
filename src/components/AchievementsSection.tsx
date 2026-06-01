import { motion } from 'framer-motion';

type Achievement = {
  label: string;
  value: number;
};

type Props = {
  achievements: Achievement[];
};

export default function AchievementsSection({ achievements }: Props) {
  return (
    <section id="achievements" className="section-card rounded-[36px] border border-white/10 p-8 shadow-glow backdrop-blur-xl lg:p-10">
      <div className="mb-10">
        <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Achievements</p>
        <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">Impact Metrics</h2>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {achievements.map((achievement, index) => (
          <motion.div
            key={achievement.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="rounded-[32px] border border-white/10 bg-slate-950/70 p-6 text-center shadow-xl shadow-slate-950/20"
          >
            <p className="text-4xl font-semibold text-white">{achievement.value}+</p>
            <p className="mt-3 text-slate-300">{achievement.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
