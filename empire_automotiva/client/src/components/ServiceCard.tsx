import { LucideIcon } from 'lucide-react';

/**
 * ServiceCard Component - Industrial Minimalist Design
 * Displays service information with image and icon
 */
interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  image: string;
}

export default function ServiceCard({ icon: Icon, title, description, image }: ServiceCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-lg bg-card border border-border transition-all duration-500 hover:shadow-2xl hover:border-accent">
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden bg-muted">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>

      {/* Content Container */}
      <div className="relative p-6">
        {/* Icon */}
        <div className="mb-4 inline-block p-3 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-all duration-300 group-hover:scale-110">
          <Icon className="h-6 w-6 text-accent" />
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-accent transition-colors duration-300">
          {title}
        </h3>

        {/* Description */}
        <p className="text-sm text-secondary-foreground leading-relaxed">
          {description}
        </p>

        {/* Decorative Line */}
        <div className="absolute bottom-0 left-0 h-1 w-0 bg-accent transition-all duration-500 group-hover:w-full" />
      </div>
    </div>
  );
}
