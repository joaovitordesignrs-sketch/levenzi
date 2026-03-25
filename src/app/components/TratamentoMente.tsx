import { Brain, Wind, Heart, Users, Sparkles, Shield, Eye, Activity } from "lucide-react";
import menteImage from "../../assets/2fa025411e6a2b9649791f6606fdc20d09b832f8.png";

export function TratamentoMente() {
  const focos = [
    { icon: Wind, title: "Ansiedade, angústia e sofrimento psíquico" },
    { icon: Eye, title: "Medos inconscientes e fobias específicas" },
    { icon: Shield, title: "Traumas" },
    { icon: Heart, title: "Compulsões (incluindo compulsão alimentar)" },
    { icon: Brain, title: "Lutos e fases difíceis" },
    { icon: Users, title: "Dificuldades de relacionamento" },
    { icon: Activity, title: "Distúrbios psicossomáticos" },
    { icon: Sparkles, title: "Autoconhecimento e fortalecimento emocional" }
  ];

  return (
    <section id="mente" className="py-20 px-4 bg-gray-50">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Tratamento da Mente</h2>
          <div className="w-24 h-1 bg-[var(--brand-teal)] mx-auto mb-6"></div>
          <p className="text-xl text-[var(--brand-teal)] font-semibold mb-2">Psicoterapia / Psicanálise em Goiânia</p>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Acompanhamento terapêutico para cuidado emocional e psicológico, com acolhimento à história do paciente 
            e atenção ao que cada pessoa vive e sente.
          </p>
        </div>

        <div className="grid md:grid-cols-[2fr_3fr] gap-12 items-start mb-12">
          {/* Image */}
          <div className="order-1 md:order-1">
            <div className="rounded-2xl overflow-hidden border border-[var(--brand-teal)]/20 shadow-lg h-full">
              <img 
                src={menteImage}
                alt="Bem-estar mental"
                className="w-full h-full min-h-[500px] object-cover object-top"
              />
            </div>
          </div>

          {/* Focos */}
          <div className="order-2 md:order-2">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Principais focos do acompanhamento</h3>
            <div className="space-y-4">
              {focos.map((foco, index) => (
                <div key={index} className="bg-white border border-[var(--brand-teal)]/20 p-5 rounded-xl hover:border-[var(--brand-teal)]/40 transition-all hover:shadow-md">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-[var(--brand-teal)]/20 flex items-center justify-center flex-shrink-0">
                      <foco.icon size={24} className="text-[var(--brand-teal)]" />
                    </div>
                    <p className="text-gray-700 leading-relaxed">{foco.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-[var(--brand-teal)] p-8 md:p-12 rounded-2xl text-white text-center relative overflow-hidden shadow-lg">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32"></div>
          <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">Pronto para cuidar da sua saúde emocional?</h3>
            <p className="text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
              Agende sua sessão de psicoterapia e inicie sua jornada de autoconhecimento e bem-estar emocional.
            </p>
            <a 
              href="https://wa.me/5562991581185" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white text-[var(--brand-teal)] px-8 py-4 rounded-lg hover:bg-gray-100 transition-all transform hover:scale-105 font-semibold shadow-md"
            >
              Agendar Consulta pelo WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}