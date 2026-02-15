const ProjectsSection = () => {
    return (
        <section className="py-24" id="projects">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div>
                    <h2 className="text-3xl font-bold text-white">Featured Projects</h2>
                    <p className="text-slate-400">Selected recent builds.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                <div className="glass-card rounded-2xl p-6">
                    <h4 className="text-xl font-bold text-white mb-2">YouTube Channel Video Gallery</h4>
                    <p className="text-sm text-slate-400 mb-4">
                        A website to display all my youtube videos in a gallery format.
                    </p>
                    <a
                        href="https://you-tube-channel-video-gallery.vercel.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block bg-primary text-white text-xs font-semibold px-4 py-2 rounded-lg hover:brightness-110 transition-all duration-300"
                    >
                        Live Demo
                    </a>

                </div>

                <div className="glass-card rounded-2xl p-6">
                    <h4 className="text-xl font-bold text-white mb-2">Youtube-Tutorials</h4>
                    <p className="text-sm text-slate-400 mb-4">
                        All tutorial source files and example projects from my YouTube channel.
                    </p>
                    <a
                        href="https://github.com/KK-dev-yt/Youtube-Tutorials"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block bg-primary text-white text-xs font-semibold px-4 py-2 rounded-lg hover:brightness-110 transition-all duration-300"
                    >
                        Live Demo
                    </a>

                </div>

                <div className="glass-card rounded-2xl p-6">
                    <h4 className="text-xl font-bold text-white mb-2">Deepseek Vs Chatgpt</h4>
                    <p className="text-sm text-slate-400 mb-4">
                        A git repo consist files of comparison between Deepseek and Chatgpt.
                    </p>

                    <a
                        href="https://github.com/KK-dev-yt/Deepseek-vs-Chatgpt"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block bg-primary text-white text-xs font-semibold px-4 py-2 rounded-lg hover:brightness-110 transition-all duration-300"
                    >
                        Live Demo
                    </a>

                </div>

            </div>
        </section >
    )
}

export default ProjectsSection
