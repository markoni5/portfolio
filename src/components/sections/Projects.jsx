import { RevealOnScroll } from "../RevealScroll";
export default function Projects() {
  return (
    <section className="min-h-screen flex items-center justify-center py-20 ">
      <RevealOnScroll>
        <div className="max-w-5xl mx-auto px-4 ">
          <h1 className=" text-center text-2xl font-bold bg-linear-to-r from-orange-600 to-amber-300 bg-clip-text text-transparent">
            Featured Projects
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-5">
            <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-orange-600/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">
              <h3 className="text-xl font-bold mb-2"> Cloud Platform</h3>
              <p className="text-gray-400 mb-4">
                Scalable cloud infrastructure management with real-time
                monitoring and automated scaling.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {["React", "Node.js", "AWS", "Docker"].map((tech, key) => (
                  <span
                    key={key}
                    className="bg-blue-500/10 text-orange-600 py-1 px-3 rounded-full text-sm hover:bg-orange-600/20 
                                    hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all
                    "
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex justify-between items-center">
                <a
                  href="#"
                  className="text-orange-400 hover:text-orange-300 transition-colors my-4"
                >
                  View Project →
                </a>
              </div>
            </div>

            <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-orange-600/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">
              <h3 className="text-xl font-bold mb-2"> Social Media Website</h3>
              <p className="text-gray-400 mb-4">
                A responsive social platform where users can share posts,
                interact, and connect in real time.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {["Js", "Css", "Html"].map((tech, key) => (
                  <span
                    key={key}
                    className="bg-blue-500/10 text-orange-600 py-1 px-3 rounded-full text-sm hover:bg-orange-600/20 
                                    hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all
                    "
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex justify-between items-center">
                <a
                  href="#"
                  className="text-orange-400 hover:text-orange-300 transition-colors my-4"
                >
                  View Project →
                </a>
              </div>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
