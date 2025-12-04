import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/button';

/**
 * Header Component - Industrial Minimalist Design
 * Features:
 * - Logo and branding
 * - Theme toggle button (light/dark mode)
 * - Responsive navigation
 */
export default function Header() {
  const { theme, toggleTheme, switchable } = useTheme();

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border shadow-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo Section */}
        <div className="flex items-center gap-3">
          <img
            src="/images/logo.png"
            alt="Empire Soluções Automotivas"
            className="h-12 w-12 object-contain"
          />
          <div className="hidden sm:block">
            <h1 className="text-xl font-bold text-foreground">Empire</h1>
            <p className="text-xs text-secondary-foreground">Soluções Automotivas</p>
          </div>
        </div>

        {/* Theme Toggle Button */}
        {switchable && (
          <Button
            variant="outline"
            size="icon"
            onClick={toggleTheme}
            className="rounded-full hover:bg-accent hover:text-accent-foreground transition-colors"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? (
              <Moon className="h-5 w-5" />
            ) : (
              <Sun className="h-5 w-5" />
            )}
          </Button>
        )}
      </div>
    </header>
  );
}
