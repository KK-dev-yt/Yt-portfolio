const FocusAreas = () => {
  return (
    <section className="py-24 border-t border-white/5">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="glass-card p-8 rounded-2xl group">
          <div className="size-12 rounded-lg bg-accent-purple/20 flex items-center justify-center text-accent-purple mb-6 group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined">smart_toy</span>
          </div>
          <h3 className="text-xl font-bold text-white mb-3">Automation Tools</h3>
          <p className="text-slate-400 leading-relaxed">
            Personal AI agents using N8n.
          </p>
        </div>

        <div className="glass-card p-8 rounded-2xl group">
          <div className="size-12 rounded-lg bg-primary/20 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined">monitoring</span>
          </div>
          <h3 className="text-xl font-bold text-white mb-3">YouTube Dashboard</h3>
          <p className="text-slate-400 leading-relaxed">
            Advanced analytics systems tailored for modern content creators.
          </p>
        </div>

        <div className="glass-card p-8 rounded-2xl group">
          <div className="size-12 rounded-lg bg-accent-orange/20 flex items-center justify-center text-accent-orange mb-6 group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined">sports_esports</span>
          </div>
          <h3 className="text-xl font-bold text-white mb-3">Game Development</h3>
          <p className="text-slate-400 leading-relaxed">
            Create a game using unity and unreal engine.
          </p>
        </div>

      </div>
    </section>
  )
}

export default FocusAreas
