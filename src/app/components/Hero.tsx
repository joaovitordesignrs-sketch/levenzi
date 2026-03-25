import { MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import heroBackground from "../../assets/5256f07cb4a9e585786a33c61d8263d43cc419e7.png";

// Updated: Nova imagem de background e gradiente escuro
export function Hero() {
  const [scrollY, setScrollY] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    // Initial check
    handleResize();

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <section className="relative md:min-h-screen flex items-end md:items-center justify-center overflow-hidden" style={{ height: isMobile ? '873px' : 'auto', minHeight: isMobile ? '873px' : '100vh' }}>
      {/* Background Image with Parallax */}
      <div 
        className="absolute inset-0"
        style={{
          transform: isMobile ? 'none' : `translateY(${scrollY * 0.5}px)`,
          transition: "transform 0.1s ease-out"
        }}
      >
        {/* Mobile: Image shifted left to show right side (professionals) */}
        {/* Desktop: Centered image with parallax */}
        <div className={isMobile ? "absolute overflow-hidden" : "absolute inset-0"} style={{ height: isMobile ? '629px' : 'auto', width: isMobile ? '100vw' : 'auto', top: 0, left: 0 }}>
          <img 
            src={heroBackground}
            alt="Instituto Levenzi"
            className={isMobile ? "absolute object-cover" : "w-full h-[120vh] object-cover object-center"}
            style={{
              height: isMobile ? '629px' : 'auto',
              width: isMobile ? 'auto' : 'auto',
              minWidth: isMobile ? '233%' : 'auto',
              left: isMobile ? '-116%' : 'auto',
              objectPosition: isMobile ? 'center' : 'center center'
            }}
          />
        </div>
      </div>

      {/* Dark gradient - stronger on mobile to ensure text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent via-40% to-[rgba(0,0,0,0.95)] to-[61.538%] md:from-transparent md:via-transparent md:via-40% md:to-black pointer-events-none" style={{ height: isMobile ? '873px' : 'auto' }}></div>

      <div className="container mx-auto max-w-6xl relative z-10 px-4 md:pb-0 md:pt-0" style={{ paddingTop: isMobile ? '364px' : '0', paddingBottom: isMobile ? '0' : '0' }}>
        <div className="max-w-2xl">
          {/* Text Content */}
          <div className="text-left">
            <div className="inline-block mb-4 md:mb-6 px-4 py-2 bg-white/20 backdrop-blur-md border border-white/40 rounded-lg">
              <span className="text-sm text-white font-medium drop-shadow-lg">📍 Jardim Goiás, Goiânia</span>
            </div>
            
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6 leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
              Nutrologia e Psicoterapia em <span className="text-[#D0B14B] drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">Goiânia</span>
            </h1>
            
            <p className="text-base md:text-xl text-white mb-3 md:mb-4 leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
              Consultas para <span className="text-[#D0B14B] font-semibold">emagrecimento</span>, <span className="text-[#D0B14B] font-semibold">implantes hormonais</span> e <span className="text-[#D0B14B] font-semibold">saúde emocional</span>.
            </p>
            
            <p className="text-sm md:text-lg text-white/95 mb-6 md:mb-8 leading-relaxed drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)]">
              Nutrologia e Medicina Generalista para emagrecimento, hipertrofia, longevidade saudável, pós-bariátrico, déficits nutricionais e avaliação hormonal + Psicoterapia/Psicanálise para identificar e resolver medos inconscientes e angústias que podem se manifestar como ansiedade generalizada ou fobias específicas, traumas, depressões, crises emocionais, conflitos familiares e de relacionamento, transtornos obsessivo-compulsivos, distúrbios psicossomáticos e demais causas de sofrimento psíquico, que podem, inclusive, promover reflexos no corpo.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
              <a 
                href="https://wa.me/5562991581185" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#D0B14B] text-[#004256] font-semibold px-6 md:px-8 py-3 md:py-4 rounded-lg hover:bg-[#D0B14B]/90 transition-all transform hover:scale-105 shadow-lg text-sm md:text-base"
              >
                <MessageCircle size={20} />
                Agendar pelo WhatsApp
              </a>
              
              <button 
                onClick={() => document.getElementById("quem-somos")?.scrollIntoView({ behavior: "smooth" })}
                className="inline-flex items-center justify-center gap-2 bg-white/20 backdrop-blur-md text-white font-medium px-6 md:px-8 py-3 md:py-4 rounded-lg border-2 border-white/40 hover:bg-white/30 transition-all shadow-lg text-sm md:text-base"
              >
                Conheça o Instituto
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}