import { RevealOnScroll } from "../RevealScroll";
export default function Home({ onContactClick, onProjectsClick }) {
  return (
    <section
      id="#home"
      className="min-h-screen flex justify-center items-center relative"
    >
      <RevealOnScroll>
        <div className="text-center z-10 px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-linear-to-r from-orange-600 to-amber-300 bg-clip-text text-transparent">
            Hi, I'm Mojtaba Elhag
          </h1>
          <p className=" text-gray-400 mb-8 max-w-lg  mx-auto text-lg ">
            I’m a front‑end developer focused on creating modern, responsive,
            and visually appealing websites. My goal is to build user‑friendly
            interfaces that look great on any device and deliver smooth
            performance.
          </p>
          <div className="flex justify-center space-x-8">
            <a
              onClick={onProjectsClick}
              href="#projects"
              className="bg-orange-600 text-white  py-3 px-6 rounded font-medium transition relative overflow-hidden hover:-translate-y-0.5 
            hover:shadow-[orange-500] duration-200 "
            >
              View Projects
            </a>

            <a
              onClick={onContactClick}
              href="#contact"
              className=" border border-orange-600  text-orange-600 px-6 py-3 rounded font-medium transition relative overflow-hidden hover:-translate-y-0.5 duration-200 
            hover:shadow-[0_0_15px_blue-500] hover:bg-yellow-950"
            >
              Contact Me
            </a>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
