import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import IsolationMode from "../../imports/IsolationMode";

// Updated: Header transparente com logo branco
export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? "bg-white/95 backdrop-blur-sm border-b border-[var(--brand-teal)]/20 shadow-sm" 
        : "bg-transparent"
    }`}>
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="h-10 w-auto">
            <IsolationMode white={!isScrolled} />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <button onClick={() => scrollToSection("quem-somos")} className={`transition-colors ${
              isScrolled ? "text-gray-700 hover:text-[var(--brand-teal)]" : "text-white hover:text-[#D0B14B] drop-shadow-md"
            }`}>
              Quem Somos
            </button>
            <button onClick={() => scrollToSection("corpo")} className={`transition-colors ${
              isScrolled ? "text-gray-700 hover:text-[var(--brand-teal)]" : "text-white hover:text-[#D0B14B] drop-shadow-md"
            }`}>
              Nutrologia
            </button>
            <button onClick={() => scrollToSection("mente")} className={`transition-colors ${
              isScrolled ? "text-gray-700 hover:text-[var(--brand-teal)]" : "text-white hover:text-[#D0B14B] drop-shadow-md"
            }`}>
              Psicoterapia
            </button>
            <button onClick={() => scrollToSection("depoimentos")} className={`transition-colors ${
              isScrolled ? "text-gray-700 hover:text-[var(--brand-teal)]" : "text-white hover:text-[#D0B14B] drop-shadow-md"
            }`}>
              Depoimentos
            </button>
            <button onClick={() => scrollToSection("contato")} className={`transition-colors ${
              isScrolled ? "text-gray-700 hover:text-[var(--brand-teal)]" : "text-white hover:text-[#D0B14B] drop-shadow-md"
            }`}>
              Contato
            </button>
            <a 
              href="https://wa.me/5562991581185" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-[#D0B14B] text-[#004256] font-semibold px-6 py-2 rounded-lg hover:bg-[#D0B14B]/90 transition-all shadow-lg"
            >
              Agendar Consulta
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className={`md:hidden transition-colors ${isScrolled ? "text-gray-700" : "text-white"}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className={`md:hidden mt-4 pb-4 flex flex-col gap-3 ${
            !isScrolled && "bg-white/95 backdrop-blur-sm rounded-lg p-4 -mx-4"
          }`}>
            <button onClick={() => scrollToSection("quem-somos")} className="text-left py-2 text-gray-700 hover:text-[var(--brand-teal)] transition-colors">
              Quem Somos
            </button>
            <button onClick={() => scrollToSection("corpo")} className="text-left py-2 text-gray-700 hover:text-[var(--brand-teal)] transition-colors">
              Nutrologia
            </button>
            <button onClick={() => scrollToSection("mente")} className="text-left py-2 text-gray-700 hover:text-[var(--brand-teal)] transition-colors">
              Psicoterapia
            </button>
            <button onClick={() => scrollToSection("depoimentos")} className="text-left py-2 text-gray-700 hover:text-[var(--brand-teal)] transition-colors">
              Depoimentos
            </button>
            <button onClick={() => scrollToSection("contato")} className="text-left py-2 text-gray-700 hover:text-[var(--brand-teal)] transition-colors">
              Contato
            </button>
            <a 
              href="https://wa.me/5562991581185" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-[#D0B14B] text-[#004256] font-semibold px-6 py-3 rounded-lg text-center hover:bg-[#D0B14B]/90 transition-all shadow-lg"
            >
              Agendar Consulta
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}