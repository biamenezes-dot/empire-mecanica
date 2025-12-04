import { CheckCircle2 } from 'lucide-react';

/**
 * AboutSection Component - Industrial Minimalist Design
 * Displays company information and differentials
 */
export default function AboutSection() {
  const differentials = [
    'Empresa 100% qualificada',
    'Equipe de mecânicos certificados e qualificados',
    'Equipamentos de diagnóstico de última geração',
    'Garantia em todos os serviços realizados',
    'Atendimento personalizado e consultivo',
    'Peças originais e de qualidade garantida',
  ];

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative overflow-hidden rounded-lg shadow-2xl group">
            <img
              src="/images/hero-banner.jpg"
              alt="Empire Soluções Automotivas - Sobre Nós"
              className="w-full h-96 object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>

          {/* Content */}
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Sobre a <span className="text-accent">Empire</span>
              </h2>
              <p className="text-lg text-secondary-foreground leading-relaxed">
                Somos uma oficina mecânica sergipana, que contamos com profissionais com mais de 15 anos de experiência no mercado. Nosso compromisso é oferecer serviços de qualidade superior, utilizando técnicas modernas e equipamentos de ponta.
              </p>
            </div>

            
            <div className="space-y-3">
              <h3 className="text-xl font-bold text-foreground mb-4">Por que escolher a Empire?</h3>
              {differentials.map((differential, index) => (
                <div key={index} className="flex items-start gap-3 group">
                  <CheckCircle2 className="h-6 w-6 text-accent flex-shrink-0 mt-0.5 transition-transform duration-300 group-hover:scale-110" />
                  <p className="text-secondary-foreground group-hover:text-foreground transition-colors duration-300">
                    {differential}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
