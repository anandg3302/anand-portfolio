import { motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';

type Project = {
  title: string;
  category: string;
  description: string;
  technologies: string[];
  features: string[];
};

type Props = {
  projects: Project[];
};

const filters = ['All', 'Web Development', 'Machine Learning', 'Java', 'Python'];

export default function ProjectsSection({ projects }: Props) {
  const [activeFilter, setActiveFilter] = useState('All');
  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects;
    return projects.filter((project) => project.category.includes(activeFilter) || project.technologies.some((tech) => tech.includes(activeFilter)));
  }, [activeFilter, projects]);

  return (
    <section id="projects" className="section-card rounded-[36px] border border-white/10 p-8 shadow-glow backdrop-blur-xl lg:p-10">
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Projects</p>
          <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">Selected Work</h2>
        </div>
        <div className="flex flex-wrap gap-3">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full px-4 py-2 text-sm transition ${activeFilter === filter ? 'bg-violet-500 text-white' : 'bg-white/5 text-slate-300 hover:bg-white/10'}`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {filteredProjects.map((project, index) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="group rounded-[32px] border border-white/10 bg-slate-950/70 p-6 shadow-xl shadow-slate-950/20 transition hover:-translate-y-1 hover:border-cyan-400/30"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-violet-500/10 px-3 py-1 text-xs uppercase tracking-[0.35em] text-violet-200">
                <Layers size={14} /> {project.category}
              </span>
              <span className="text-sm text-slate-400">Featured</span>
            </div>
            <div className="mt-6 h-52 rounded-3xl bg-white/5 p-4 text-slate-400 shadow-inner shadow-slate-950/20">
              <div className="flex h-full items-center justify-center text-center text-sm text-slate-400">Project image placeholder</div>
            </div>
            <h3 className="mt-6 text-2xl font-semibold text-white">{project.title}</h3>
            <p className="mt-4 text-slate-300 leading-7">{project.description}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span key={tech} className="rounded-full bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.28em] text-slate-300">
                  {tech}
                </span>
              ))}
            </div>
            <div className="mt-6 grid gap-2 text-slate-300">
              {project.features.map((feature) => (
                <p key={feature} className="text-sm">• {feature}</p>
              ))}
            </div>
            <a href="#contact" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition hover:text-white">
              Learn More <ArrowUpRight size={16} />
            </a>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
