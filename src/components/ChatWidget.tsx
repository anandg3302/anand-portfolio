import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, X } from 'lucide-react';
import { useState } from 'react';

type Props = {
  persona: {
    title: string;
    prompt: string;
  };
};

const cannedResponses = [
  { query: 'skills', answer: 'My portfolio highlights strong skills in Java, Python, JavaScript, SQL, React, Spring Boot, and machine learning workflows.' },
  { query: 'projects', answer: 'I built a RAG-based college document assistant, an offline AI project builder, and a smart campus chatbot with embedded AI workflows.' },
  { query: 'experience', answer: 'I completed internships in AI/ML and full-stack development with SmartBridge Educational Services, focusing on chatbot systems and responsive web apps.' },
  { query: 'education', answer: 'I am pursuing a B.Tech in Computer Science with AI/ML, and I also completed a diploma in Electronics and Communication Engineering.' }
];

export default function ChatWidget({ persona }: Props) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; text: string }[]>([
    { role: 'assistant', text: persona.prompt }
  ]);

  const handleSend = () => {
    if (!query.trim()) return;
    const response = cannedResponses.find((item) => query.toLowerCase().includes(item.query))?.answer || 'I am best at discussing my technical strengths, projects, and internship experience from this portfolio.';
    setMessages((prev) => [...prev, { role: 'user', text: query }, { role: 'assistant', text: response }]);
    setQuery('');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4">
      <AnimatePresence>
        {open && (
          <motion.div
            key="widget"
            initial={{ opacity: 0, y: 24, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.92 }}
            className="w-[320px] rounded-[32px] border border-white/10 bg-slate-950/95 p-4 shadow-2xl shadow-slate-950/40 backdrop-blur-xl"
          >
            <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">AI Assistant</p>
                <h3 className="text-lg font-semibold text-white">{persona.title}</h3>
              </div>
              <button onClick={() => setOpen(false)} className="rounded-full border border-white/10 p-2 text-slate-300 transition hover:border-cyan-400 hover:text-white">
                <X size={18} />
              </button>
            </div>
            <div className="mt-4 max-h-72 space-y-3 overflow-y-auto pr-1">
              {messages.map((message, index) => (
                <div key={index} className={`rounded-3xl p-3 text-sm leading-6 ${message.role === 'assistant' ? 'bg-white/5 text-slate-200' : 'bg-violet-500/10 text-slate-100'}`}>
                  {message.text}
                </div>
              ))}
            </div>
            <div className="mt-4 flex gap-2">
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={(event) => event.key === 'Enter' && handleSend()}
                placeholder="Ask about my resume..."
                className="w-full rounded-3xl border border-white/10 bg-transparent px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-400"
              />
              <button onClick={handleSend} className="inline-flex h-12 items-center justify-center rounded-3xl bg-cyan-400 px-4 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">
                Send
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-violet-500 text-white shadow-lg shadow-violet-500/30 transition hover:-translate-y-1 hover:bg-violet-400"
      >
        <MessageCircle size={24} />
      </button>
    </div>
  );
}
