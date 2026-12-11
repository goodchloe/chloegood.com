import React from 'react';
import { Link } from 'react-router-dom';
import { Button, ButtonProps } from '@/components/ui/button'; // Using shadcn Button
import { cn } from '@/lib/utils';

interface CallToActionButtonProps extends ButtonProps {
  to?: string;
  href?: string;
  children: React.ReactNode;
  className?: string;
}

// Shared look for every call-to-action on the site: a soft terracotta pill.
// `variant="outline"` gives the quieter green-outlined version for secondary
// actions; `variant="link"` gives a plain text link.
const variantClasses: Partial<Record<NonNullable<ButtonProps['variant']>, string>> = {
  default: 'bg-accent text-accent-foreground hover:bg-accent/90 shadow-md hover:shadow-lg',
  outline: 'border-2 border-primary/70 bg-white/60 text-primary hover:bg-white/90 hover:text-primary',
};

const CallToActionButton: React.FC<CallToActionButtonProps> = ({ to, href, children, className, variant = 'default', size = 'lg', ...props }) => {
  const buttonClasses = cn(
    'font-semibold',
    variant !== 'link' && 'rounded-full px-8 transition-all',
    variant && variantClasses[variant],
    className
  );

  if (to) {
    return (
      <Button asChild variant={variant} size={size} className={buttonClasses} {...props}>
        <Link to={to}>{children}</Link>
      </Button>
    );
  }

  if (href) {
    // Links to other sites open in a new tab; links within the page don't.
    const external = /^https?:/.test(href);
    return (
      <Button asChild variant={variant} size={size} className={buttonClasses} {...props}>
        <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{children}</a>
      </Button>
    );
  }

  return (
    <Button variant={variant} size={size} className={buttonClasses} {...props}>
      {children}
    </Button>
  );
};

export default CallToActionButton;
