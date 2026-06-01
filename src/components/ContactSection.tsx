import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone } from 'lucide-react';

type Props = {
  contact: {
    email: string;
    phone: string;
    location: string;
  };
};

export default function ContactSection({ contact }: Props) {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name || !form.email || !form.subject || !form.message) {
      setError('Please fill in all fields.');
      return;
    }
    setError('');
    setSubmitted(true);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section id="contact" className="section-card rounded-[36px] border border-white/10 p-8 shadow-glow backdrop-blur-xl lg:p-10">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Contact</p>
          <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">Let&apos;s Build Something</h2>
          <p className="mt-4 max-w-xl text-slate-300 leading-7">
            I&apos;m open to internships, product engineering roles, and collaborations in AI/ML and full-stack development. Send a message and I&apos;ll respond quickly.
          </p>
          <div className="mt-10 space-y-4 rounded-[32px] border border-white/10 bg-slate-950/70 p-6 shadow-xl shadow-slate-950/20">
            <div className="flex items-center gap-4 text-slate-300">
              <Mail className="text-cyan-300" />
              <span>{contact.email}</span>
            </div>
            <div className="flex items-center gap-4 text-slate-300">
              <Phone className="text-violet-300" />
              <span>{contact.phone}</span>
            </div>
            <div className="flex items-center gap-4 text-slate-300">
              <MapPin className="text-sky-300" />
              <span>{contact.location}</span>
            </div>
          </div>
        </div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="rounded-[32px] border border-white/10 bg-slate-950/70 p-6 shadow-xl shadow-slate-950/20"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="group block">
              <span className="text-sm text-slate-400">Name</span>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="mt-2 w-full rounded-3xl border border-white/10 bg-transparent px-4 py-3 text-white outline-none transition focus:border-cyan-400"
                placeholder="Your name"
              />
            </label>
            <label className="group block">
              <span className="text-sm text-slate-400">Email</span>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="mt-2 w-full rounded-3xl border border-white/10 bg-transparent px-4 py-3 text-white outline-none transition focus:border-cyan-400"
                placeholder="you@example.com"
              />
            </label>
          </div>
          <label className="group block mt-4">
            <span className="text-sm text-slate-400">Subject</span>
            <input
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              className="mt-2 w-full rounded-3xl border border-white/10 bg-transparent px-4 py-3 text-white outline-none transition focus:border-cyan-400"
              placeholder="Brief subject"
            />
          </label>
          <label className="group block mt-4">
            <span className="text-sm text-slate-400">Message</span>
            <textarea
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="mt-2 h-40 w-full rounded-3xl border border-white/10 bg-transparent px-4 py-3 text-white outline-none transition focus:border-cyan-400"
              placeholder="Write your message..."
            />
          </label>
          {error && <p className="mt-3 text-sm text-rose-400">{error}</p>}
          {submitted && <p className="mt-3 text-sm text-emerald-300">Message sent successfully! I will follow up soon.</p>}
          <button type="submit" className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">
            Send Message
          </button>
        </motion.form>
      </div>
    </section>
  );
}
