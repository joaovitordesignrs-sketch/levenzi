import { Star, Quote } from "lucide-react";

export function Depoimentos() {
  const depoimentos = [
    {
      text: "Fui atendido(a) com calma e clareza. Saí com um plano possível e me senti acolhido(a) de verdade.",
      author: "Paciente",
      location: "Goiânia"
    },
    {
      text: "Atendimento humano, sem pressa, com explicações claras. Senti segurança e cuidado.",
      author: "Paciente",
      location: "Jardim Goiás"
    },
    {
      text: "O acompanhamento me ajudou na rotina e no emocional. Mudou minha forma de me cuidar.",
      author: "Paciente",
      location: "Goiânia"
    }
  ];

  return (
    <section id="depoimentos" className="py-20 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">O que nossos pacientes dizem</h2>
          <div className="w-24 h-1 bg-[var(--brand-teal)] mx-auto mb-6"></div>
          <p className="text-lg text-gray-700">Depoimentos de quem confia no nosso trabalho</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {depoimentos.map((depoimento, index) => (
            <div key={index} className="bg-[var(--bg-card)] border border-[var(--brand-teal)]/20 p-8 rounded-2xl hover:border-[var(--brand-teal)]/40 transition-all hover:shadow-md">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} className="fill-[var(--brand-teal)] text-[var(--brand-teal)]" />
                ))}
              </div>
              
              <Quote size={40} className="text-[var(--brand-teal)] opacity-20 mb-4" />
              
              <p className="text-gray-700 leading-relaxed mb-6 italic">
                "{depoimento.text}"
              </p>
              
              <div className="border-t border-[var(--brand-teal)]/20 pt-4">
                <p className="font-semibold text-gray-900">{depoimento.author}</p>
                <p className="text-sm text-gray-600">{depoimento.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}