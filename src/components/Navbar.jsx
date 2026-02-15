import logo from "../assets/round.png"

const Navbar = () => {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background-dark/60 backdrop-blur-xl">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="size-8 rounded-full overflow-hidden shadow-[0_0_15px_rgba(59,124,237,0.5)]">
                        <img
                            src={logo}
                            alt="Logo"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    <h1 className="text-xl font-bold tracking-tight text-white">
                        KK Dev
                    </h1>
                </div>

                <nav className="hidden md:flex items-center gap-10">
                    <a href="#projects" className="text-sm text-slate-400 hover:text-white">Projects</a>
                    <a href="#youtube" className="text-sm text-slate-400 hover:text-white">YouTube</a>
                    <a href="#about" className="text-sm text-slate-400 hover:text-white">About</a>
                    <a href="#contact" className="text-sm text-slate-400 hover:text-white">Contact</a>
                </nav>
            </div>
        </header>
    )
}

export default Navbar
