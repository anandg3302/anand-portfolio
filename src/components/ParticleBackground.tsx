export default function ParticleBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute left-1/4 top-0 h-96 w-96 rounded-full bg-violet-500/10 blur-3xl" />
      <div className="absolute right-0 top-24 h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="absolute left-10 bottom-20 h-60 w-60 rounded-full bg-sky-400/10 blur-3xl" />
      <div className="absolute right-20 bottom-10 h-24 w-24 rounded-full bg-purple-400/20 blur-2xl animate-[float_8s_ease-in-out_infinite]" />
      <div className="absolute left-20 top-72 h-20 w-20 rounded-full bg-slate-300/10 blur-xl animate-[float_8s_ease-in-out_infinite]" />
    </div>
  );
}
