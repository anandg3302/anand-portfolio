import { motion } from 'framer-motion';
import { FileText } from 'lucide-react';

type Props = {
  resumeUrl: string;
};

export default function ResumeSection({ resumeUrl }: Props) {
  return (
    <section id="resume" className="section-card rounded-[36px] border border-white/10 p-8 shadow-glow backdrop-blur-xl lg:p-10">
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Resume</p>
          <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">Download & Preview</h2>
          <p className="mt-4 max-w-2xl text-slate-300 leading-7">
            Get a polished copy of my latest resume for recruiter review. The downloadable document includes my education, experience, projects, and technical strengths.
          </p>
        </div>
        <motion.div
          whileHover={{ y: -6 }}
          className="rounded-[32px] border border-white/10 bg-slate-950/70 p-8 text-center shadow-xl shadow-slate-950/20"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-violet-500/10 text-violet-200">
            <FileText size={28} />
          </div>
          <p className="mt-6 text-slate-300">Ready to download or preview my resume for recruitment teams and hiring managers.</p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <a href={resumeUrl} download className="rounded-full bg-violet-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-400">
              Download Resume
            </a>
            <a href={resumeUrl} target="_blank" rel="noreferrer" className="rounded-full border border-slate-600 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-400 hover:text-cyan-300">
              Preview PDF
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
