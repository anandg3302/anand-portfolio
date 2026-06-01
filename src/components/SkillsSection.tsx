import { motion } from 'framer-motion';

type SkillItem = {
  name: string;
  level: number;
};

type Props = {
  skills: {
    languages: SkillItem[];
    web: SkillItem[];
    databases: SkillItem[];
    ai: SkillItem[];
    tools: SkillItem[];
  };
};

function SkillGroup({ title, skills }: { title: string; skills: SkillItem[] }) {
  return (
    <div className="space-y-4 rounded-[32px] border border-white/10 bg-slate-950/70 p-6 shadow-glow">
      <h3 className="text-xl font-semibold text-white">{title}</h3>
      <div className="space-y-4">
        {skills.map((skill) => (
          <div key={skill.name}>
            <div className="flex items-center justify-between text-sm text-slate-300">
              <span>{skill.name}</span>
              <span>{skill.level}%</span>
            </div>
            <div className="mt-2 h-3 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 1.1, ease: 'easeOut' }}
                className="h-full rounded-full bg-gradient-to-r from-violet-500 via-cyan-400 to-sky-400"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function SkillsSection({ skills }: Props) {
  return (
    <section id="skills" className="section-card rounded-[36px] border border-white/10 p-8 shadow-glow backdrop-blur-xl lg:p-10">
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Skills</p>
          <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">Technical Proficiency</h2>
        </div>
        <p className="max-w-2xl text-slate-300">A curated view of my strongest engineering skills with performance-oriented development capabilities across backend, frontend, AI, and tools.</p>
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <SkillGroup title="Programming Languages" skills={skills.languages} />
        <SkillGroup title="Web Technologies" skills={skills.web} />
        <SkillGroup title="Databases" skills={skills.databases} />
        <SkillGroup title="AI / ML Tools" skills={skills.ai} />
        <SkillGroup title="Tools" skills={skills.tools} />
      </div>
    </section>
  );
}
