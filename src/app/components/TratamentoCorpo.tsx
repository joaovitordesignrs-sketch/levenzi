import { Activity, TrendingUp, Heart, Shield, Apple, Zap, FlaskConical } from "lucide-react";
import corpoImage from "../../assets/8a243352eadf6d655fa538169ac9a8987b4ef1b8.png";

export function TratamentoCorpo() {
  const focos = [
    { icon: TrendingUp, title: "Emagrecimento saudável" },
    { icon: Activity, title: "Ganho de massa muscular / hipertrofia" },
    { icon: Heart, title: "Melhora de saúde metabólica" },
    { icon: Shield, title: "Longevidade saudável e prevenção" },
    { icon: Apple, title: "Pós-bariátrico" },
    { icon: Zap, title: "Tratamento de déficit nutricional" },
    { icon: FlaskConical, title: "Energia, disposição e bem-estar com plano individualizado" },
    { icon: Heart, title: "Tratamento de questões ligadas ao climatério e menopausa" }
  ];

  const avaliacaoHormonal = [
    "Investigação de sintomas e queixas (energia, disposição, sono, composição corporal, bem-estar)",
    "Solicitação e leitura de exames",
    "Conduta médica personalizada e acompanhamento",
    "Reposição hormonal apenas quando há indicação clínica, com monitoramento"
  ];

  return (
    <section id="corpo" className="py-20 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Tratamento do Corpo</h2>
          <div className="w-24 h-1 bg-[var(--brand-teal)] mx-auto mb-6"></div>
          <p className="text-xl text-[var(--brand-teal)] font-semibold mb-2">Nutrologia e Medicina Generalista em Goiânia</p>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Acompanhamento nutricional e médico personalizado para saúde física, composição corporal e bem-estar metabólico.
          </p>
        </div>

        <div className="grid md:grid-cols-[2fr_3fr] gap-12 items-start mb-12">
          {/* Image */}
          <div>
            <div className="rounded-2xl overflow-hidden border border-[var(--brand-teal)]/20 shadow-lg h-full">
              <img 
                src={corpoImage}
                alt="Nutrição saudável"
                className="w-full h-full min-h-[500px] object-cover object-top"
              />
            </div>
          </div>

          {/* Focos */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Principais focos do acompanhamento</h3>
            <div className="space-y-4">
              {focos.map((foco, index) => (
                <div key={index} className="bg-[var(--bg-card)] border border-[var(--brand-teal)]/20 p-5 rounded-xl hover:border-[var(--brand-teal)]/40 transition-all hover:shadow-md">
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

        {/* Avaliação Hormonal */}
        <div className="bg-[var(--brand-teal)] p-8 md:p-12 rounded-2xl text-white relative overflow-hidden shadow-lg">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32"></div>
          <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-bold mb-6">
              Avaliação hormonal e reposição com responsabilidade
            </h3>
            <p className="text-lg mb-8 leading-relaxed">
              Se você busca <span className="font-semibold">reposição hormonal em Goiânia</span>, 
              aqui o processo é feito com responsabilidade e segurança, sempre baseado em avaliação médica individualizada:
            </p>
            
            <div className="space-y-4 mb-10">
              {avaliacaoHormonal.map((item, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white font-bold text-sm">{index + 1}</span>
                  </div>
                  <p className="leading-relaxed pt-1">{item}</p>
                </div>
              ))}
            </div>

            <div className="text-center">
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
      </div>
    </section>
  );
}