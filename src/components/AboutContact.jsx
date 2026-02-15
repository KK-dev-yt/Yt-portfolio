const AboutContact = () => {
  return (
    <section className="py-24 grid grid-cols-1 lg:grid-cols-2 gap-20 items-start" id="about">

      <div className="space-y-8">
        <h2 className="text-3xl font-bold text-white">About Me</h2>
        <p className="text-slate-400 leading-relaxed">
          I build games, web apps, and automation workflows and break them down step by step.
        </p>
      </div>

      <div className="glass-card p-10 rounded-3xl relative" id="contact">
        <h3 className="text-2xl font-bold text-white mb-8">
          Initiate Connection
        </h3>

        <form className="space-y-6">
          <input
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white"
            placeholder="Full Name"
          />
          <input
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white"
            placeholder="Email Address"
          />
          <textarea
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white"
            placeholder="Describe your project..."
            rows="4"
          />
          <button className="w-full py-4 bg-primary text-white font-bold rounded-xl">
            Send Message
          </button>
        </form>
      </div>

    </section>
  )
}

export default AboutContact
