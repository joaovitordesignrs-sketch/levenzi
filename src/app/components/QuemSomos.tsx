import { Heart, Stethoscope, Brain } from "lucide-react";
import fotoRenato from "../../assets/8319fa07910e3af7346cc0033f6188bbaad16682.png";
import fotoMarco from "../../assets/a900c089ae8045f79edc4c5cfd25be180723e38e.png";

export function QuemSomos() {
  return (
    <section id="quem-somos" className="py-20 px-4 bg-gray-50">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Quem Somos</h2>
          <div className="w-24 h-1 bg-[var(--brand-teal)] mx-auto mb-6"></div>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
            O Instituto Levenzi é a junção dos ideais de dois profissionais que atuam no cuidado, saúde, bem-estar e longevidade saudável. 
            Ambos com histórias e caminhos profissionais distintos, mas que se cruzam na associação entre mente e corpo, tratando cada pessoa 
            de forma individual e com um propósito único: <span className="text-[var(--brand-teal)] font-semibold">melhorar a qualidade de vida respeitando a singularidade de cada paciente</span>.
          </p>
        </div>

        {/* Professionals */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Dr. Marco Aurélio */}
          <div className="bg-white border border-[var(--brand-teal)]/20 rounded-2xl overflow-hidden hover:border-[var(--brand-teal)]/40 transition-all shadow-md group">
            <div className="relative h-[600px]">
              <img 
                src={fotoMarco} 
                alt="Dr. Marco Aurélio Carvalho Silva"
                className="w-full h-full object-cover object-top"
              />
            </div>
            
            <div className="p-8 space-y-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-14 h-14 rounded-lg bg-[var(--brand-teal)] flex items-center justify-center flex-shrink-0">
                  <Stethoscope size={28} className="text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Marco Aurélio Carvalho Silva</h3>
                  <p className="text-[var(--brand-teal)] font-semibold">Médico Nutrólogo</p>
                  <p className="text-xs text-gray-600">CRM 26115</p>
                </div>
              </div>
              
              <div className="text-gray-700">
                <h4 className="font-semibold text-gray-900 mb-2">Formação:</h4>
                <p className="text-sm leading-relaxed">
                  Médico (PUC GO), Pós-graduado em Nutrologia (IPEMED), Pós-graduando em Hormonologia (Italo Rachid) 
                  e Medicina de Saúde da Família (UNB).
                </p>
              </div>
              
              <div className="text-gray-700">
                <h4 className="font-semibold text-gray-900 mb-2">Características Profissionais:</h4>
                <p className="text-sm leading-relaxed">
                  Médico clínico que prioriza a conversa e a anamnese detalhada para uma prática criteriosa. 
                  Busca entender o paciente de forma integral, não apenas o recorte da queixa. É comunicativo e 
                  estabelece conexões genuínas, considerando que atingiu seu propósito quando o paciente se sente 
                  melhor ao sair da consulta. Determinado na profissão e na vida, não desiste de ajudar o paciente 
                  a alcançar seus objetivos.
                </p>
              </div>
            </div>
          </div>

          {/* Renato Bernardi */}
          <div className="bg-white border border-[var(--brand-teal)]/20 rounded-2xl overflow-hidden hover:border-[var(--brand-teal)]/40 transition-all shadow-md group">
            <div className="relative h-[600px]">
              <img 
                src={fotoRenato} 
                alt="Renato Bernardi"
                className="w-full h-full object-cover object-top"
              />
            </div>
            
            <div className="p-8 space-y-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-14 h-14 rounded-lg bg-[var(--brand-teal)] flex items-center justify-center flex-shrink-0">
                  <Brain size={28} className="text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Renato Bernardi</h3>
                  <p className="text-[var(--brand-teal)] font-semibold">Psicólogo e Psicanalista</p>
                </div>
              </div>
              
              <div className="text-gray-700">
                <h4 className="font-semibold text-gray-900 mb-2">Formação:</h4>
                <p className="text-sm leading-relaxed">
                  Direito e Psicologia, com pós-graduação em Direito Civil e Processo Civil, Direito do Trabalho e 
                  Previdenciário, Psicanálise (Freud/Lacan), e Neuropsicologia. Pós-graduando em Avaliação Psicológica. 
                  Participante da Escola Brasileira de Psicanálise (EBP) e em formação contínua pelo Instituto de 
                  Psicanálise Leste-Oeste (vinculado à EBP e à AMP).
                </p>
              </div>
              
              <div className="text-gray-700">
                <h4 className="font-semibold text-gray-900 mb-2">Características Profissionais:</h4>
                <p className="text-sm leading-relaxed">
                  Atua como psicanalista de orientação lacaniana, integrando grupos de estudo e pesquisa. Sua prática 
                  inclui a clínica psicanalítica e a perícia judicial psicológica em varas de família. A psicanálise, 
                  sua lente de condução, foca na elaboração de conteúdos inconscientes que afetam a vida do paciente, 
                  visando maior autonomia, satisfação do desejo e independência psíquica/emocional, tratando cada 
                  paciente com singularidade e acolhimento.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Diferencial */}
        <div className="bg-[var(--brand-teal)] p-8 md:p-12 rounded-2xl text-white relative overflow-hidden shadow-lg">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32"></div>
          <div className="flex flex-col md:flex-row items-center gap-6 relative z-10">
            <div className="w-20 h-20 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
              <Heart size={40} className="text-white" />
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-4">Nosso Diferencial</h3>
              <p className="text-lg leading-relaxed">
                Foco no <span className="font-bold">tratamento individualizado</span>, respeitando a realidade e as necessidades 
                de cada paciente, sem imposição de tempo. Priorizamos o acolhimento da história e do conteúdo de cada pessoa como única. 
                Nossa atuação se baseia em <span className="font-bold">expertise e constante atualização profissional</span>, garantindo 
                as formas de tratamento mais avançadas, com segurança e referencial científico.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}