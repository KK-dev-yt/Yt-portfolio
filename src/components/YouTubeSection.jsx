const YouTubeSection = () => {
    return (
        <section className="py-24 bg-gradient-to-b from-transparent via-primary/5 to-transparent rounded-[3rem]" id="youtube">

            <div className="text-center mb-16">
                <h2 className="text-4xl font-black text-white mb-4">
                    Some videos to watch
                </h2>
                <p className="text-slate-400 max-w-xl mx-auto">
                    Here are some of my videos that you might find interesting.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                <div className="glass-card p-6 rounded-2xl flex justify-between items-start">

                    <h5 className="text-lg font-semibold text-white max-w-[80%] leading-snug">
                        Docker vs Kubernetes | Explained in Tamil with Example
                    </h5>

                    <a
                        href="https://youtu.be/My539yFYSUU"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-primary hover:underline transition-colors"
                    >
                        Watch →
                    </a>

                </div>


                <div className="glass-card p-6 rounded-2xl flex justify-between items-start">

                    <h5 className="text-lg font-semibold text-white max-w-[80%] leading-snug">
                        How to setup python in visual studio code in Tamil.
                    </h5>

                    <a
                        href="https://youtu.be/w-21kj_OBBo"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-primary hover:underline transition-colors"
                    >
                        Watch →
                    </a>

                </div>


            </div>

        </section>
    )
}

export default YouTubeSection
