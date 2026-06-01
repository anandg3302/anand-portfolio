import { motion } from 'framer-motion';
import { BarChart3, Github, Link2 } from 'lucide-react';

type CodingProfile = {
  label: string;
  value: string;
  link: string;
};

type Props = {
  codingProfiles: CodingProfile[];
};

export default function CodingProfileSection({ codingProfiles }: Props) {
  return (
    <section id="coding" className="section-card rounded-[36px] border border-white/10 p-8 shadow-glow backdrop-blur-xl lg:p-10">
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Coding Profile</p>
          <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">Performance Snapshot</h2>
        </div>
        <p className="max-w-2xl text-slate-300">A quick access panel for recruiters to assess my GitHub activity, coding challenge progress, and professional networking profile.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {codingProfiles.map((profile, index) => (
          <motion.a
            key={profile.label}
            href={profile.link}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: index * 0.08 }}
            className="group rounded-[32px] border border-white/10 bg-slate-950/70 p-6 shadow-xl shadow-slate-950/20 transition hover:-translate-y-1 hover:border-cyan-400/30"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="rounded-3xl bg-cyan-500/10 p-3 text-cyan-300">
                  {profile.label === 'GitHub' ? <Github size={20} /> : <BarChart3 size={20} />}
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-400">{profile.label}</p>
                  <p className="mt-2 text-lg font-semibold text-white">{profile.value}</p>
                </div>
              </div>
              <Link2 className="text-slate-400 transition group-hover:text-cyan-300" />
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
