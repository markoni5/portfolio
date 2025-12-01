import { RevealOnScroll } from "../RevealScroll";
export default function About() {
  const frontendSkills = ["React", "Vue", "TailwindCss"];
  const backendSkills = ["Python", "Php"];
  return (
    <section
      id="#about"
      className="min-h-screen flex items-center justify-center py-20"
    >
      <RevealOnScroll>
        <div className="max-w-3xl mx-auto px-4 ">
          <h2 className=" mb-5 text-center text-3xl  font-bold bg-linear-to-r from-orange-600 to-amber-300 bg-clip-text text-transparent">
            About Me
          </h2>

          <div className="rounded-xl p-8 border-white/10 border  hover:-translate-y-1 translate-all duration-200">
            <p className="text-gray-300 mb-6">
              I’m a fullStack developer focused on creating responsive,
              user‑friendly websites and applications. I specialize in building
              clean designs, smooth interactions, and modern interfaces that
              work seamlessly across devices.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 ">
              <div className="rounded-xl p-6 hover:-translate-y-1 translation-all duration-300">
                <h3 className="text-xl font-bold mb-4">Frontend</h3>
                <div className="flex flex-wrap gap-2">
                  {frontendSkills.map((skill, index) => {
                    return (
                      <span
                        className="bg-orange-600/10 text-orange-600 py-1 px-3 rounded-full text-sm hover:bg-orange-600/20 hover:shadow[0_2px_8px_rgba(60,50,40,0.5)] transition "
                        key={index}
                      >
                        {skill}
                      </span>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-xl p-6 hover:-translate-y-1 translation-all   duration-300">
                <h3 className="text-xl font-bold mb-4">Backend</h3>
                <div className="flex flex-wrap gap-2">
                  {backendSkills.map((skill, index) => {
                    <span
                      className="bg-orange-600/10 text-orange-600 py-1 px-3 rounded-full text-sm hover:bg-orange-600/20 hover:shadow[0_2px_8px_rgba(60,50,40,0.5)] transition "
                      key={index}
                    >
                      {skill}
                    </span>;
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 translate-all duration-200">
              <h3 className="text-xl font-bold mb-4">📚 Education</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>
                  <strong>Faculty Of Dentistry </strong>
                  Africa University
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 translate-all duration-200 ">
              <h3 className="text-xl font-bold mb-4">💼 Work Experience</h3>
              <div className="space-y-4 text-gray-300 ">
                <div>
                  <h4 className="font-semibold">Software Engineer at ABC </h4>
                  <p>
                    Developed and maintaned microservices for cloud-based
                    applications
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold">
                    Intern at DEF startups (2025){" "}
                  </h4>
                  <p>Assisted in building fron-end components</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
