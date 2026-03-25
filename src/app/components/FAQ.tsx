import { useState } from "react";
import { ChevronDown } from "lucide-react";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "A Nutrologia atende emagrecimento?",
      answer: "Sim. O acompanhamento médico em nutrologia pode ser direcionado ao emagrecimento saudável, com estratégia individualizada, acompanhamento clínico e laboratorial contínuo."
    },
    {
      question: "Atende ganho de massa muscular e hipertrofia?",
      answer: "Sim. O acompanhamento pode ser direcionado para performance, saúde e ganho de massa muscular com segurança, por meio de orientação nutricional e avaliação médica."
    },
    {
      question: "Vocês atendem pós-bariátrico?",
      answer: "Sim. Oferecemos acompanhamento voltado para ajustes nutricionais, suplementação e suporte clínico no pós-bariátrico, visando qualidade de vida e prevenção de deficiências nutricionais."
    },
    {
      question: "Vocês fazem avaliação e reposição hormonal?",
      answer: "Sim — quando indicada, após avaliação médica criteriosa e exames laboratoriais, com acompanhamento regular e segurança clínica."
    },
    {
      question: "A psicoterapia ajuda em casos de ansiedade e compulsões?",
      answer: "Sim. A psicoterapia/psicanálise trabalha questões emocionais, padrões inconscientes e sofrimento psíquico, incluindo ansiedade, fobias, compulsões, traumas, luto e distúrbios psicossomáticos."
    },
    {
      question: "O tratamento do corpo e da mente são o mesmo atendimento?",
      answer: "Não. São acompanhamentos diferentes, conduzidos por profissionais distintos. Porém, a atuação conjunta entre nutrologia e psicoterapia pode potencializar os resultados, tratando o paciente de forma integral."
    },
    {
      question: "Atendem questões ligadas ao climatério e menopausa?",
      answer: "Sim. O acompanhamento em nutrologia inclui avaliação e manejo de sintomas relacionados ao climatério e à menopausa, com abordagem individualizada."
    }
  ];

  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Perguntas Frequentes</h2>
          <div className="w-24 h-1 bg-[var(--brand-teal)] mx-auto mb-6"></div>
          <p className="text-lg text-gray-700">Tire suas dúvidas sobre nossos atendimentos</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white border border-[var(--brand-teal)]/20 rounded-xl overflow-hidden hover:border-[var(--brand-teal)]/40 transition-all shadow-sm">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-gray-900 pr-4">{faq.question}</span>
                <ChevronDown 
                  size={24} 
                  className={`text-[var(--brand-teal)] flex-shrink-0 transition-transform ${openIndex === index ? 'rotate-180' : ''}`}
                />
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-5">
                  <p className="text-gray-700 leading-relaxed border-t border-[var(--brand-teal)]/20 pt-4">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-700 mb-6">Ainda tem dúvidas? Entre em contato conosco!</p>
          <a 
            href="https://wa.me/5562991581185" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[var(--brand-teal)] text-white px-8 py-4 rounded-lg hover:bg-[var(--brand-teal-light)] transition-all transform hover:scale-105 shadow-md"
          >
            Falar no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}