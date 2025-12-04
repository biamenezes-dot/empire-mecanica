import { Clock, MapPin, Phone } from 'lucide-react';

/**
 * LocationSection Component - Industrial Minimalist Design
 * Displays business hours and location information
 */
export default function LocationSection() {
  const hours = [
    { day: 'Segunda a Sexta', time: '08:00 - 18:00' },
    { day: 'Sábado', time: '08:00 - 13:00' },
    { day: 'Domingo', time: 'Fechado' },
  ];

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Visite-nos
          </h2>
          <p className="text-lg text-secondary-foreground max-w-2xl mx-auto">
            Estamos localizados em um local estratégico e de fácil acesso
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Location Card */}
          <div className="group bg-card border border-border rounded-lg p-8 text-center transition-all duration-500 hover:shadow-2xl hover:border-accent hover:-translate-y-2">
            <div className="mb-6 inline-block p-4 bg-accent/10 rounded-full group-hover:bg-accent/20 transition-all duration-300">
              <MapPin className="h-8 w-8 text-accent" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-3">Localização</h3>
            <p className="text-secondary-foreground mb-2">
              Avenida Doutor Ayrton Teles, 1234
            </p>
            <p className="text-secondary-foreground">
              Aracaju, SE 49000-000
            </p>
            <a
              href="https://maps.google.com/?q=Avenida+Principal+1234+Aracaju"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-4 text-accent font-semibold hover:text-orange-600 transition-colors duration-300"
            >
              Ver no mapa →
            </a>
          </div>

          {/* Hours Card */}
          <div className="group bg-card border border-border rounded-lg p-8 transition-all duration-500 hover:shadow-2xl hover:border-accent hover:-translate-y-2">
            <div className="mb-6 inline-block p-4 bg-accent/10 rounded-full group-hover:bg-accent/20 transition-all duration-300">
              <Clock className="h-8 w-8 text-accent" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-4">Horário de Funcionamento</h3>
            <div className="space-y-3">
              {hours.map((hour, index) => (
                <div key={index} className="flex justify-between items-center pb-2 border-b border-border last:border-b-0">
                  <p className="text-secondary-foreground">{hour.day}</p>
                  <p className="font-semibold text-foreground">{hour.time}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Card */}
          <div className="group bg-card border border-border rounded-lg p-8 text-center transition-all duration-500 hover:shadow-2xl hover:border-accent hover:-translate-y-2">
            <div className="mb-6 inline-block p-4 bg-accent/10 rounded-full group-hover:bg-accent/20 transition-all duration-300">
              <Phone className="h-8 w-8 text-accent" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-3">Contato Direto</h3>
            <p className="text-secondary-foreground mb-4">
              Ligue ou envie uma mensagem
            </p>
            <div className="space-y-2">
              <a
                href="tel:79999727920"
                className="block text-accent font-semibold hover:text-orange-600 transition-colors duration-300"
              >
                (79) 99972-7920
              </a>
              <a
                href="mailto:contato@empiresolucoesautomotivas.com"
                className="block text-accent font-semibold hover:text-orange-600 transition-colors duration-300"
              >
                contato@empire.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
