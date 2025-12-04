import { Wrench, Zap, Shield, Gauge, MessageCircle, Instagram, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ServiceCard from '@/components/ServiceCard';
import AboutSection from '@/components/AboutSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import LocationSection from '@/components/LocationSection';

/**
 * Home Page - Industrial Minimalist Design with Professional Enhancements
 * Features:
 * - Professional hero section with high-quality banner
 * - Service showcase with images and animations
 * - About section with company differentials
 * - Customer testimonials
 * - Location and business hours information
 * - Smooth scroll animations and visual effects
 */
export default function Home() {
  const whatsappNumber = '79999727920';
  const instagramProfile = '@empiresolucoesautomotivas';
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=Olá! Gostaria de saber mais sobre os serviços da Empire Soluções Automotivas.`;
  const instagramLink = `https://instagram.com/${instagramProfile.replace('@', '')}`;

  const services = [
    {
      icon: Wrench,
      title: 'Manutenção Geral',
      description: 'Serviços completos de manutenção preventiva e corretiva para seu veículo, garantindo seu funcionamento perfeito.',
      image: '/images/maintenance-service.jpg',
    },
    {
      icon: Zap,
      title: 'Elétrica Automotiva',
      description: 'Diagnóstico e reparo de sistemas elétricos, baterias, alternadores e componentes eletrônicos com precisão.',
      image: '/images/electrical-service.jpg',
    },
    {
      icon: Shield,
      title: 'Freios e Suspensão',
      description: 'Inspeção, reparo e substituição de componentes de segurança com equipamento de ponta.',
      image: '/images/suspension-service.jpg',
    },
    {
      icon: Gauge,
      title: 'Diagnóstico Computadorizado',
      description: 'Leitura de códigos de erro e diagnóstico avançado com equipamento de última geração.',
      image: '/images/diagnostic-service.jpg',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />

      <main className="flex-1">
        {/* Hero Section with Image */}
        <section className="relative min-h-screen flex items-center overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <img
              src="/images/hero-banner.jpg"
              alt="Empire Soluções Automotivas"
              className="w-full h-full object-cover"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
          </div>

          {/* Content */}
          <div className="container mx-auto px-4 relative z-10 py-20">
            <div className="max-w-2xl">
              <div className="space-y-6 animate-fade-in">
                <div>
                  <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
                    Empire <span className="text-accent">Soluções</span> Automotivas
                  </h1>
                  <p className="text-xl md:text-2xl text-gray-200 leading-relaxed">
                    Expertise técnica e confiabilidade em cada serviço. Sua oficina de confiança para manutenção e reparo automotivo de qualidade superior.
                  </p>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Button
                    asChild
                    className="bg-accent hover:bg-orange-600 text-white font-bold py-6 px-8 rounded-lg transition-all hover:shadow-2xl hover:scale-105 group"
                  >
                    <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                      Fale Conosco no WhatsApp
                      <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    asChild
                    className="border-white text-white hover:bg-white hover:text-black font-bold py-6 px-8 rounded-lg transition-all"
                  >
                    <a href={instagramLink} target="_blank" rel="noopener noreferrer">
                      <Instagram className="mr-2 h-5 w-5" />
                      Siga no Instagram
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
            <div className="text-white text-center">
              <p className="text-sm mb-2">Deslize para explorar</p>
              <svg className="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Nossos Serviços
              </h2>
              <p className="text-lg text-secondary-foreground max-w-2xl mx-auto">
                Oferecemos uma ampla gama de serviços automotivos com qualidade, profissionalismo e garantia em todos os trabalhos realizados.
              </p>
            </div>

            {/* Services Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service, index) => (
                <div key={index} className="animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                  <ServiceCard
                    icon={service.icon}
                    title={service.title}
                    description={service.description}
                    image={service.image}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <AboutSection />

        {/* Testimonials Section */}
        <TestimonialsSection />

        {/* Location Section */}
        <LocationSection />

        {/* Final CTA Section */}
        <section className="py-16 md:py-24 bg-gradient-to-r from-accent via-orange-500 to-accent relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -mr-48 -mt-48" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full -ml-48 -mb-48" />

          <div className="container mx-auto px-4 relative z-10 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Pronto para cuidar do seu veículo?
            </h2>
            <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
              Entre em contato conosco agora mesmo e agende seu atendimento. Nossa equipe está pronta para oferecer a melhor solução para seu veículo!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                className="bg-white text-accent hover:bg-gray-100 font-bold py-6 px-8 rounded-lg transition-all hover:shadow-2xl group"
              >
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                  Agende Agora
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button
                variant="outline"
                asChild
                className="border-white text-white hover:bg-white hover:text-accent font-bold py-6 px-8 rounded-lg transition-all"
              >
                <a href={instagramLink} target="_blank" rel="noopener noreferrer">
                  <Instagram className="mr-2 h-5 w-5" />
                  Siga no Instagram
                </a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
