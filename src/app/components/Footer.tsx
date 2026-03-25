import { MapPin, Phone, Mail, Heart } from "lucide-react";
import IsolationMode from "../../imports/IsolationMode";

export function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-gray-100 border-t border-[var(--brand-teal)]/20 text-gray-900 py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Logo e Descrição */}
          <div className="md:col-span-2">
            <div className="h-12 w-auto mb-4">
              <IsolationMode />
            </div>
            <p className="text-gray-700 leading-relaxed mb-4">
              Nutrologia e Psicoterapia em Goiânia. Cuidado individualizado para sua saúde física e emocional, 
              com foco na qualidade de vida e longevidade saudável.
            </p>
            <div className="flex items-center gap-2 text-[var(--brand-teal)]">
              <Heart size={16} />
              <span className="text-sm font-semibold">Atendimento humanizado e personalizado</span>
            </div>
          </div>

          {/* Links Rápidos */}
          <div>
            <h4 className="font-bold text-gray-900 mb-4">Links Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => scrollToSection("quem-somos")} className="text-gray-700 hover:text-[var(--brand-teal)] transition-colors">
                  Quem Somos
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("corpo")} className="text-gray-700 hover:text-[var(--brand-teal)] transition-colors">
                  Nutrologia
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("mente")} className="text-gray-700 hover:text-[var(--brand-teal)] transition-colors">
                  Psicoterapia
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("depoimentos")} className="text-gray-700 hover:text-[var(--brand-teal)] transition-colors">
                  Depoimentos
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("contato")} className="text-gray-700 hover:text-[var(--brand-teal)] transition-colors">
                  Contato
                </button>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h4 className="font-bold text-gray-900 mb-4">Contato</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="text-[var(--brand-teal)] mt-1 flex-shrink-0" />
                <span className="text-sm text-gray-700">Jardim Goiás, Goiânia-GO</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone size={16} className="text-[var(--brand-teal)] mt-1 flex-shrink-0" />
                <a href="https://wa.me/5562991581185" className="text-sm text-gray-700 hover:text-[var(--brand-teal)] transition-colors">
                  +55 62 99158-1185
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail size={16} className="text-[var(--brand-teal)] mt-1 flex-shrink-0" />
                <a href="mailto:institutolevenzi@gmail.com" className="text-sm text-gray-700 hover:text-[var(--brand-teal)] transition-colors">
                  institutolevenzi@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[var(--brand-teal)]/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-600">
              © {new Date().getFullYear()} Instituto Levenzi. Todos os direitos reservados.
            </p>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Desenvolvido com</span>
              <Heart size={14} className="text-[var(--brand-teal)] fill-[var(--brand-teal)]" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}