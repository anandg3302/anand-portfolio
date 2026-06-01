import { motion } from 'framer-motion';

type Experience = {
  company: string;
  title: string;
  period: string;
  location: string;
  description: string;
};

type Props = {
  experiences: Experience[];
};

export default function ExperienceSection({ experiences }: Props) {
  return (
    <section id="experience" className="section-card rounded-[36px] border border-white/10 p-8 shadow-glow backdrop-blur-xl lg:p-10">
      <div className="mb-10">
        <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Experience</p>
        <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">Internships & Growth</h2>
      </div>

      <div className="relative border-l border-white/10 pl-8">
        {experiences.map((item, index) => (
          <motion.div
            key={item.company + item.period}
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="mb-12 last:mb-0"
          >
            <div className="absolute -left-5 mt-2 h-10 w-10 rounded-full bg-violet-500 text-white ring-8 ring-slate-950/90" />
            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">{item.period}</span>
            <h3 className="mt-4 text-2xl font-semibold text-white">{item.title}</h3>
            <span className="mt-2 block text-sm text-slate-400">{item.company} • {item.location}</span>
            <p className="mt-4 max-w-3xl text-slate-300 leading-7">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
