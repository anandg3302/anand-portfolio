import { useEffect, useState } from 'react';

export default function ScrollProgress() {
  const [scroll, setScroll] = useState(0);

  useEffect(() => {
    const update = () => {
      const progress = window.scrollY / (document.body.scrollHeight - window.innerHeight);
      setScroll(Math.min(100, Math.max(0, progress * 100)));
    };

    window.addEventListener('scroll', update);
    update();
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-50 h-1 bg-white/5">
      <div className="h-full bg-gradient-to-r from-violet-500 via-cyan-400 to-sky-400 transition-all" style={{ width: `${scroll}%` }} />
    </div>
  );
}
