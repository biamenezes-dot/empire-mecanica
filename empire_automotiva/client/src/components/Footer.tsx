import { MessageCircle, Instagram, Phone, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

/**
 * Footer Component - Industrial Minimalist Design
 * Features:
 * - Contact information
 * - Social media links (WhatsApp, Instagram)
 * - Responsive layout
 */
export default function Footer() {
  const whatsappNumber = '79999727920';
  const instagramProfile = '@empiresolucoesautomotivas';
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=Olá! Gostaria de saber mais sobre os serviços da Empire Soluções Automotivas.`;
  const instagramLink = `https://instagram.com/${instagramProfile.replace('@', '')}`;

  return (
    <footer className="bg-card border-t border-border mt-16">
      <div className="container mx-auto px-4 py-12">
        {/* Contact Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* WhatsApp */}
          <div className="flex flex-col items-center text-center">
            <MessageCircle className="h-8 w-8 text-accent mb-3" />
            <h3 className="font-bold text-foreground mb-2">WhatsApp</h3>
            <Button
              variant="ghost"
              asChild
              className="text-secondary-foreground hover:text-accent"
            >
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                {whatsappNumber}
              </a>
            </Button>
          </div>

          {/* Instagram */}
          <div className="flex flex-col items-center text-center">
            <Instagram className="h-8 w-8 text-accent mb-3" />
            <h3 className="font-bold text-foreground mb-2">Instagram</h3>
            <Button
              variant="ghost"
              asChild
              className="text-secondary-foreground hover:text-accent"
            >
              <a href={instagramLink} target="_blank" rel="noopener noreferrer">
                {instagramProfile}
              </a>
            </Button>
          </div>

          {/* Phone */}
          <div className="flex flex-col items-center text-center">
            <Phone className="h-8 w-8 text-accent mb-3" />
            <h3 className="font-bold text-foreground mb-2">Telefone</h3>
            <Button
              variant="ghost"
              asChild
              className="text-secondary-foreground hover:text-accent"
            >
              <a href={`tel:${whatsappNumber}`}>
                ({whatsappNumber.slice(0, 2)}) {whatsappNumber.slice(2, 7)}-{whatsappNumber.slice(7)}
              </a>
            </Button>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-border my-8" />

        {/* Copyright */}
        <div className="text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Empire Soluções Automotivas. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
