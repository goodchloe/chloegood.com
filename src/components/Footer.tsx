import React from 'react';
import { Link } from 'react-router-dom';
import { BOOKING_URL, ATTACHMENT_ALCHEMY_URL, EMAIL } from '@/lib/links';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-primary text-primary-foreground/85 pt-14 pb-10 mt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3 text-center md:text-left">
          <div>
            <p className="font-serif text-2xl font-bold text-primary-foreground mb-2">Chloe Good</p>
            <p className="text-sm leading-relaxed max-w-xs mx-auto md:mx-0">
              Somatic attachment coaching for feeling safe in your body and alive in your relationships.
            </p>
          </div>
          <nav className="flex flex-col gap-2 text-sm">
            <Link to="/about" className="hover:text-white transition-colors">About</Link>
            <Link to="/modalities" className="hover:text-white transition-colors">Modalities</Link>
            <Link to="/coaching" className="hover:text-white transition-colors">1:1 Coaching</Link>
            <Link to="/events" className="hover:text-white transition-colors">Events</Link>
            <a href={ATTACHMENT_ALCHEMY_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Attachment Alchemy</a>
            <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
          </nav>
          <div className="flex flex-col gap-2 text-sm">
            <a href={`mailto:${EMAIL}`} className="hover:text-white transition-colors">{EMAIL}</a>
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Book a free discovery call</a>
          </div>
        </div>
        <p className="text-xs leading-relaxed text-primary-foreground/70 max-w-3xl mx-auto text-center mt-10">
          Coaching is not therapy or mental health treatment. I don't diagnose or treat any medical or psychological condition, and coaching isn't a substitute for care from a licensed professional. If you're in crisis, call or text 988 (US).
        </p>
        <div className="border-t border-primary-foreground/20 mt-10 pt-6 flex flex-col sm:flex-row gap-3 justify-between items-center text-xs">
          <p>&copy; {currentYear} Chloe Good Coaching. All rights reserved.</p>
          <div className="space-x-4">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
