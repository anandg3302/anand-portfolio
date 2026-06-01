import { motion } from 'framer-motion';

type Education = {
  degree: string;
  institution: string;
  period: string;
  note: string;
};

type Props = {
  education: Education[];
};

export default function EducationSection({ education }: Props) {
  return (
    <section id="education" className="section-card rounded-[36px] border border-white/10 p-8 shadow-glow backdrop-blur-xl lg:p-10">
      <div className="mb-10">
        <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Education</p>
        <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">Academic Timeline</h2>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {education.map((item, index) => (
          <motion.article
            key={item.degree}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: index * 0.12 }}
            className="rounded-[32px] border border-white/10 bg-slate-950/70 p-6 shadow-xl shadow-slate-950/20"
          >
            <span className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300">{item.period}</span>
            <h3 className="mt-4 text-xl font-semibold text-white">{item.degree}</h3>
            <p className="mt-3 text-slate-300">{item.institution}</p>
            <p className="mt-4 text-slate-400 leading-7">{item.note}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
