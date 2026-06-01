import { motion } from 'framer-motion';

type TimelineItem = {
  year: string;
  title: string;
  description: string;
};

type EducationItem = {
  degree: string;
  institution: string;
  period: string;
  note: string;
};

type Props = {
  summary: {
    introduction: string;
    objectives: string;
    interests: string;
  };
  timeline: TimelineItem[];
  education: EducationItem[];
};

export default function AboutSection({ summary, timeline }: Props) {
  return (
    <section id="about" className="section-card rounded-[36px] border border-white/10 p-8 shadow-glow backdrop-blur-xl lg:p-10">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">About Me</p>
          <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">Professional Summary</h2>
          <p className="mt-4 max-w-3xl text-slate-300 leading-8">
            {summary.introduction} {summary.objectives} {summary.interests}
          </p>
        </div>
        <div className="rounded-3xl border border-slate-700/50 bg-slate-950/70 p-6 text-slate-300 shadow-xl shadow-slate-950/20">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Career objective</p>
          <p className="mt-4 text-base leading-7">Deliver innovative software and AI products that scale smoothly while maintaining high quality and userFocus.</p>
        </div>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1fr]">
        {timeline.map((item, index) => (
          <motion.div
            key={item.year}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: index * 0.12 }}
            className="rounded-3xl border border-white/10 bg-slate-950/70 p-6"
          >
            <span className="text-sm font-semibold text-violet-300">{item.year}</span>
            <h3 className="mt-4 text-xl font-semibold text-white">{item.title}</h3>
            <p className="mt-3 text-slate-300 leading-7">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
