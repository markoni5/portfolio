import CodeIcon from "@mui/icons-material/Code";
import { useEffect } from "react";

export function Navbar({
  menuOpen,
  setMenuOpen,
  onHomeClick,
  onAboutClick,
  onProjectsClick,
  onContactClick,
}) {
  useEffect(() => {
    document.body.style = menuOpen ? "hidden" : "";
  });
  return (
    <nav className="fixed top-0 w-full z-40 bg-[rgba(10,10,10,0.8)] backdrop-blur-lg border-b- border-white/10 shadow-lg ">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <a href="#home" className="font-mono text-xl font-bold text-white ">
            {" "}
            <CodeIcon fontSize="large" />
            <span className="text-orange-600 text-2xl"> Markoni</span>
          </a>
          <div
            className="w-7 h-5 relative cursor-pointer z-40 md:hidden"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            &#9776;
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#home"
              className="text-gray-300 hove:text-white transition-colors cursor-pointer"
              onClick={onHomeClick}
            >
              Home
            </a>
            <a
              href="#about"
              className="text-gray-300 hove:text-white transition-colors cursor-pointer"
              onClick={onAboutClick}
            >
              About
            </a>
            <a
              href="#projects"
              className="text-gray-300 hove:text-white transition-colors cursor-pointer"
              onClick={onProjectsClick}
            >
              Projects
            </a>
            <a
              href="#contact"
              className="text-gray-300 hove:text-white transition-colors cursor-pointer"
              onClick={onContactClick}
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
