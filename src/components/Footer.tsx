import { ArrowUpRight, Github, Linkedin } from 'lucide-react';

type Props = {
  contact: {
    email: string;
    phone: string;
    location: string;
  };
};

export default function Footer({ contact }: Props) {
  return (
    <footer className="border-t border-white/10 bg-slate-950/80 py-10 text-slate-300">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Quick Links</p>
          <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-300">
            <a href="#home" className="transition hover:text-white">Home</a>
            <a href="#about" className="transition hover:text-white">About</a>
            <a href="#projects" className="transition hover:text-white">Projects</a>
            <a href="#contact" className="transition hover:text-white">Contact</a>
          </div>
        </div>
        <div className="space-y-3 text-slate-300">
          <p className="text-sm">{contact.email}</p>
          <p className="text-sm">{contact.phone}</p>
          <p className="text-sm">{contact.location}</p>
        </div>
        <div className="flex items-center gap-4 text-slate-300">
          <a href="https://github.com/anandg3302" target="_blank" rel="noreferrer" className="transition hover:text-white">
            <Github size={20} />
          </a>
          <a href="https://linkedin.com/in/anand-g-2525752a6" target="_blank" rel="noreferrer" className="transition hover:text-white">
            <Linkedin size={20} />
          </a>
        </div>
      </div>
      <div className="mt-10 flex items-center justify-between px-6 text-sm text-slate-500 lg:px-8">
        <p>© {new Date().getFullYear()} Anand G. All rights reserved.</p>
        <a href="#home" className="inline-flex items-center gap-2 transition hover:text-white">
          Back to top <ArrowUpRight size={16} />
        </a>
      </div>
    </footer>
  );
}
