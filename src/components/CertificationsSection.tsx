import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';

type Certification = {
  title: string;
  description: string;
  issuer: string;
  year: string;
};

type Props = {
  certifications: Certification[];
};

export default function CertificationsSection({ certifications }: Props) {
  return (
    <section id="certifications" className="section-card rounded-[36px] border border-white/10 p-8 shadow-glow backdrop-blur-xl lg:p-10">
      <div className="mb-10">
        <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Certifications</p>
        <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">Verified Credentials</h2>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {certifications.map((cert, index) => (
          <motion.div
            key={cert.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: index * 0.1 }}
            className="group rounded-[32px] border border-white/10 bg-slate-950/70 p-6 shadow-xl shadow-slate-950/20 transition hover:-translate-y-1 hover:border-violet-400/30"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-cyan-500/10 px-3 py-1 text-xs uppercase tracking-[0.35em] text-cyan-300">
                <Award size={14} /> {cert.year}
              </span>
              <ExternalLink size={16} className="text-slate-400 transition group-hover:text-cyan-300" />
            </div>
            <h3 className="mt-5 text-xl font-semibold text-white">{cert.title}</h3>
            <p className="mt-3 text-slate-300 leading-7">{cert.description}</p>
            <p className="mt-4 text-sm text-slate-500">Issuer: {cert.issuer}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
