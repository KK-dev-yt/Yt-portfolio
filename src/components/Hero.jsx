// import AbstractOrb from "../components/AbstractOrb"
// import Gamepad3D from "../components/Gamepad3d"
import HeroSpline from "../components/HeroSpline"

const Hero = () => {
    return (
        // <section className="relative min-h-[80vh] flex flex-col lg:flex-row items-center justify-between py-20 gap-12">
        <section className="relative min-h-[120vh] flex items-center">

            {/* Left Content */}
            <div className="flex-1 space-y-8 z-10 text-center lg:text-left">
                <div className="flex flex-wrap gap-4">

                    <a
                        href="https://www.youtube.com/@kkdevtamil"
                        target="_blank"
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
               bg-red-500/10 border border-red-500/30
               text-red-400 text-xs font-semibold uppercase tracking-widest
               hover:bg-red-500/20 hover:shadow-[0_0_15px_rgba(239,68,68,0.4)]
               transition-all duration-300"
                    >
                        YouTube
                    </a>

                    <a
                        href="https://github.com/KK-dev-yt"
                        target="_blank"
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
               bg-white/5 border border-white/20
               text-gray-300 text-xs font-semibold uppercase tracking-widest
               hover:bg-white/10 hover:shadow-[0_0_15px_rgba(255,255,255,0.2)]
               transition-all duration-300"
                    >
                        GitHub
                    </a>

                    <a
                        href="https://instagram.com"
                        target="_blank"
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
               bg-pink-500/10 border border-pink-500/30
               text-pink-400 text-xs font-semibold uppercase tracking-widest
               hover:bg-pink-500/20 hover:shadow-[0_0_15px_rgba(236,72,153,0.4)]
               transition-all duration-300"
                    >
                        Instagram
                    </a>

                    <a
                        href="https://discord.gg"
                        target="_blank"
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
               bg-indigo-500/10 border border-indigo-500/30
               text-indigo-400 text-xs font-semibold uppercase tracking-widest
               hover:bg-indigo-500/20 hover:shadow-[0_0_15px_rgba(99,102,241,0.4)]
               transition-all duration-300"
                    >
                        Discord
                    </a>

                </div>

                <section className="relative min-h-[90vh] flex items-center overflow-hidden rounded-2xl">

                    {/* Spline Background */}
                    <div className="absolute inset-0 -z-10">
                        <iframe
                            src="https://my.spline.design/untitled-b0gq8nsKMTynAygLtAYgCaSO/"
                            frameBorder="0"
                            width="100%"
                            height="100%"
                            className="w-full h-full"
                        ></iframe>
                    </div>

                    {/* Dark Overlay for readability */}    
                    <div className="absolute inset-0 bg-black/60 -z-10"></div>

                    {/* Content */}
                    <div className="relative max-w-7xl mx-auto px-6 py-20">
                        <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight">
                            Building Games, Web Dashboards & N8n Automation.
                        </h1>

                        <p className="mt-6 text-lg text-slate-300 max-w-2xl">
                            Focused on building useful digital products and exploring new ideas.
                        </p>

                        {/* Buttons */}
                    </div>

                </section>
                {/* 
                <h2 className="text-5xl md:text-6xl font-bold text-white leading-tight">
                    Building Games, Web Dashboards & N8n Automation.
                </h2>


                <p className="text-lg md:text-xl text-slate-400 max-w-2xl leading-relaxed">
                    Focused on building useful digital products and exploring new ideas.
                </p> */}


                <div className="flex flex-col sm:flex-row gap-4 pt-6 justify-center lg:justify-start">

                    <a
                        href="#projects"
                        className="inline-flex items-center justify-center
               px-8 py-3
               bg-primary
               text-white
               font-semibold
               rounded-lg
               shadow-lg shadow-primary/20
               hover:brightness-110
               transition-all duration-300"
                    >
                        View Projects
                    </a>

                    <a
                        href="#youtube"
                        className="inline-flex items-center justify-center
               px-8 py-3
               border border-white/20
               text-white
               font-semibold
               rounded-lg
               hover:bg-white/5
               transition-all duration-300"
                    >
                        Watch on YouTube
                    </a>

                </div>

            </div>

            {/* Right Visual */}
            {/* <div className="flex-1 flex justify-center items-center relative h-[400px]">
                <div className="hologram-sphere size-64 md:size-80 rounded-full animate-pulse relative">
                    <div className="absolute inset-0 rounded-full border border-primary/30 scale-110"></div>
                    <div className="absolute inset-0 rounded-full border border-accent-purple/20 scale-125"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="material-symbols-outlined text-primary/40 text-8xl">
                            auto_awesome
                        </span>
                    </div>
                </div>
            </div> */}


            {/* <div className="flex-1 flex justify-center items-center relative h-[400px]">
                <AbstractOrb />
            </div> */}
            {/* <div className="flex-1 flex justify-center items-center relative h-[400px]">
                <Gamepad3D />
            </div> */}
            {/* <div className="flex-1 flex justify-center items-center relative">

                {/* Glow Background */}
              {/*  <div className="absolute w-96 h-96 bg-primary/20 blur-3xl rounded-full -z-10"></div>

                {/*<HeroSpline />

           {/* </div> */}  

        </section>
    )
}

export default Hero
