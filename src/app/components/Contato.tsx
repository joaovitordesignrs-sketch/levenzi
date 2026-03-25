import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";

export function Contato() {
  return (
    <section id="contato" className="py-20 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Entre em Contato</h2>
          <div className="w-24 h-1 bg-[var(--brand-teal)] mx-auto mb-6"></div>
          <p className="text-lg text-gray-700">Estamos prontos para atendê-lo</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Informações de Contato */}
          <div className="space-y-6">
            <div className="bg-[var(--bg-card)] border border-[var(--brand-teal)]/20 p-6 rounded-xl shadow-sm">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-[var(--brand-teal)]/20 flex items-center justify-center flex-shrink-0">
                  <MapPin size={24} className="text-[var(--brand-teal)]" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">Endereço</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Rua 72, Nº 2515, Quadra C-14, Lote 10/13<br />
                    Condomínio Trend Office Home, Sala 905<br />
                    Jardim Goiás, Goiânia-GO<br />
                    CEP 74.805-48
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-[var(--bg-card)] border border-[var(--brand-teal)]/20 p-6 rounded-xl shadow-sm">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-[var(--brand-teal)]/20 flex items-center justify-center flex-shrink-0">
                  <Phone size={24} className="text-[var(--brand-teal)]" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">WhatsApp</h3>
                  <a 
                    href="https://wa.me/5562991581185" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-[var(--brand-teal)] hover:underline font-semibold"
                  >
                    +55 62 99158-1185
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-[var(--bg-card)] border border-[var(--brand-teal)]/20 p-6 rounded-xl shadow-sm">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-[var(--brand-teal)]/20 flex items-center justify-center flex-shrink-0">
                  <Mail size={24} className="text-[var(--brand-teal)]" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">E-mail</h3>
                  <a 
                    href="mailto:institutolevenzi@gmail.com"
                    className="text-[var(--brand-teal)] hover:underline font-semibold"
                  >
                    institutolevenzi@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-[var(--bg-card)] border border-[var(--brand-teal)]/20 p-6 rounded-xl shadow-sm">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-[var(--brand-teal)]/20 flex items-center justify-center flex-shrink-0">
                  <Clock size={24} className="text-[var(--brand-teal)]" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">Horário de Atendimento</h3>
                  <p className="text-gray-700">
                    Segunda a Sexta<br />
                    Consultar horários disponíveis pelo WhatsApp
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Mapa e CTA */}
          <div className="space-y-6">
            {/* Mapa do Google */}
            <div className="rounded-xl overflow-hidden border border-[var(--brand-teal)]/20 h-80 shadow-md">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3821.7677385686684!2d-49.2386!3d-16.7072!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTbCsDQyJzI2LjAiUyA0OcKwMTQnMTkuMCJX!5e0!3m2!1spt-BR!2sbr!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização Instituto Levenzi"
              ></iframe>
            </div>

            {/* CTA Card */}
            <div className="bg-[var(--brand-teal)] p-8 rounded-xl text-white relative overflow-hidden shadow-lg">
              <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full -mr-24 -mt-24"></div>
              <div className="relative z-10">
                <MessageCircle size={48} className="mb-4" />
                <h3 className="text-2xl font-bold mb-3">Pronto para começar?</h3>
                <p className="mb-6 leading-relaxed">
                  Agende sua consulta agora mesmo pelo WhatsApp e dê o primeiro passo 
                  para uma vida mais saudável e equilibrada.
                </p>
                <a 
                  href="https://wa.me/5562991581185" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-white text-[var(--brand-teal)] px-6 py-3 rounded-lg hover:bg-gray-100 transition-all transform hover:scale-105 font-semibold w-full shadow-md"
                >
                  <MessageCircle size={20} />
                  Agendar Consulta
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}