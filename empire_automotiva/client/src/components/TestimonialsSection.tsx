import { Star } from 'lucide-react';

/**
 * TestimonialsSection Component - Industrial Minimalist Design
 * Displays customer testimonials and reviews
 */
export default function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Carlos Silva',
      role: 'Proprietário de Veículo',
      text: 'Excelente atendimento! A equipe é muito profissional e o serviço foi realizado com qualidade. Recomendo!',
      rating: 5,
    },
    {
      name: 'Marina Santos',
      role: 'Gerente de Frota',
      text: 'Parceria confiável há 5 anos. Sempre entregam no prazo e com excelência. Muito satisfeito com os resultados.',
      rating: 5,
    },
    {
      name: 'Roberto Costa',
      role: 'Empresário',
      text: 'Serviço de diagnóstico muito preciso. Resolveu o problema do meu carro rapidamente. Voltarei com certeza!',
      rating: 5,
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-card border-y border-border">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            O que nossos clientes dizem
          </h2>
          <p className="text-lg text-secondary-foreground max-w-2xl mx-auto">
            Confira os depoimentos de clientes satisfeitos com nossos serviços
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group bg-background border border-border rounded-lg p-6 transition-all duration-500 hover:shadow-2xl hover:border-accent hover:-translate-y-2"
            >
              {/* Rating Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 fill-accent text-accent transition-transform duration-300 group-hover:scale-110"
                  />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-secondary-foreground mb-6 italic leading-relaxed">
                "{testimonial.text}"
              </p>

              {/* Author Info */}
              <div className="border-t border-border pt-4">
                <p className="font-bold text-foreground group-hover:text-accent transition-colors duration-300">
                  {testimonial.name}
                </p>
                <p className="text-sm text-muted-foreground">
                  {testimonial.role}
                </p>
              </div>

              {/* Decorative Line */}
              <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-accent to-transparent transition-all duration-500 group-hover:w-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
