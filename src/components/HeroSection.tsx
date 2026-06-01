import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Code2, Cpu, Feather, Layers, ShieldCheck } from 'lucide-react';

const floatingIcons = [Code2, Cpu, Feather, Layers, ShieldCheck];

type Props = {
  introText: string;
};

export default function HeroSection({ introText }: Props) {
  return (
    <section id="home" className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-glow backdrop-blur-xl sm:p-10">
      <div className="absolute inset-x-0 top-0 h-full bg-radial opacity-40" aria-hidden="true" />
      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-flex rounded-full bg-violet-500/15 px-4 py-2 text-sm font-medium text-violet-200">
            Software engineering portfolio
          </span>
          <h2 className="mt-8 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            {introText}
          </h2>
          <p className="mt-5 max-w-2xl text-slate-300 sm:text-lg">
            Computer Science Student | Software Developer | AI/ML Enthusiast. Building innovative solutions using Java, Python, Spring Boot, React, SQL, and Machine Learning.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="resume.pdf"
              download
              className="inline-flex items-center justify-center rounded-full bg-violet-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition hover:-translate-y-0.5 hover:bg-violet-400"
            >
              <ArrowDown className="mr-2" size={18} /> Download Resume
            </a>
            <a
              href="#contact"
              onClick={(event) => {
                event.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center justify-center rounded-full border border-slate-600 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-400 hover:text-cyan-300"
            >
              Contact Me <ArrowRight className="ml-2" size={18} />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {['Java', 'Python', 'React', 'SQL', 'ML'].map((skill) => (
              <div key={skill} className="rounded-3xl border border-white/10 bg-slate-950/70 p-4 text-center backdrop-blur-xl">
                <p className="text-sm text-slate-400">{skill}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="relative isolate overflow-hidden rounded-[32px] bg-slate-950/70 p-6 sm:p-8">
          <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 via-transparent to-cyan-500/10" />
          <div className="relative z-10 flex h-full flex-col items-center justify-center gap-6 text-center">
            <div className="h-72 w-72 rounded-full border border-white/10 bg-slate-900/90 shadow-[0_0_90px_rgba(88,80,250,0.18)] sm:h-80 sm:w-80">
              <div className="grid h-full place-items-center text-slate-300">
                <span className="text-lg font-semibold">Profile Image</span>
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Interactive elements</p>
              <div className="flex flex-wrap justify-center gap-3">
                {floatingIcons.map((Icon, index) => (
                  <motion.div
                    key={index}
                    className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-950/80 text-cyan-400 shadow-lg shadow-cyan-500/10"
                    animate={{ y: [0, -18, 0] }}
                    transition={{ duration: 4, delay: index * 0.15, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <Icon size={22} />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-6 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-200 shadow-[0_0_40px_rgba(255,255,255,0.08)]">
              <ArrowDown size={22} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
