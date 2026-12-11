import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BOOKING_URL, ATTACHMENT_ALCHEMY_URL } from '@/lib/links';

// Menu items. Items with `href` go to another website and open in a new tab.
const navItems: { name: string; path?: string; href?: string }[] = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Modalities', path: '/modalities' },
  { name: 'Coaching', path: '/coaching' },
  { name: 'Offerings', path: '/offerings' },
  { name: 'Events', path: '/events' },
  { name: 'Attachment Alchemy', href: ATTACHMENT_ALCHEMY_URL },
  { name: 'Contact', path: '/contact' },
];

const linkBase = 'transition-colors hover:text-accent';

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const close = () => setIsMobileMenuOpen(false);

  const renderItem = (item: (typeof navItems)[number], mobile: boolean) => {
    const size = mobile ? 'text-lg' : 'text-[0.95rem]';
    if (item.href) {
      return (
        <a
          key={item.name}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={close}
          className={`${linkBase} ${size} text-foreground inline-flex items-center gap-0.5 ${mobile ? '' : 'pb-1 border-b-2 border-transparent'}`}
        >
          {item.name}
          <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden />
        </a>
      );
    }
    return (
      <NavLink
        key={item.name}
        to={item.path!}
        end
        onClick={close}
        className={({ isActive }) =>
          `${linkBase} ${size} ${
            mobile
              ? isActive ? 'font-semibold text-primary' : 'text-foreground'
              : `pb-1 border-b-2 ${isActive ? 'font-semibold text-primary border-accent' : 'text-foreground border-transparent'}`
          }`
        }
      >
        {item.name}
      </NavLink>
    );
  };

  return (
    <header className="bg-[#FBF7F0]/85 backdrop-blur-md sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-6">
          <Link to="/" onClick={close} className="text-2xl font-serif font-bold text-primary hover:text-primary/80 transition-colors shrink-0">
            Chloe Good
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => renderItem(item, false))}
          </nav>

          <div className="hidden lg:block shrink-0">
            <Button asChild className="rounded-full px-6 bg-accent text-accent-foreground hover:bg-accent/90 shadow-md">
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">Book a Call</a>
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <Button
              variant="ghost"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile navigation menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-20 left-0 right-0 bg-[#FBF7F0] shadow-lg z-40 animate-fade-in">
          <nav className="flex flex-col items-center gap-4 py-6">
            {navItems.map((item) => renderItem(item, true))}
            <Button asChild className="rounded-full px-8 mt-2 bg-accent text-accent-foreground hover:bg-accent/90 shadow-md" onClick={close}>
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">Book a Call</a>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
