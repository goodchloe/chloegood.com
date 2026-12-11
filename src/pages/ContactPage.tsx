import React from 'react';
import { Mail, Calendar } from 'lucide-react';
import SectionWrapper from '@/components/SectionWrapper';
import CallToActionButton from '@/components/CallToActionButton';
import PageHero from '@/components/PageHero';
import { BOOKING_URL, EMAIL } from '@/lib/links';

// The old message form relied on Netlify, which this site no longer uses, so
// messages never arrived. Email and the booking link both reach Chloe directly.
const ContactPage: React.FC = () => {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's Connect"
        subtitle="I'm here to support your journey. Reach out to learn more, book a call, or ask any questions you may have."
      />

      <SectionWrapper>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <div id="contact-cta" className="bg-primary text-primary-foreground p-8 md:p-10 organic-card soft-warm-shadow text-center flex flex-col items-center">
            <Calendar className="h-12 w-12 mb-5 text-primary-foreground/85" aria-hidden />
            <h2 className="font-serif text-2xl md:text-3xl font-bold mb-4">Book a Free Discovery Call</h2>
            <p className="text-primary-foreground/90 mb-8 leading-relaxed flex-grow">
              Ready to explore how we can work together? Schedule your complimentary call to discuss your needs and see if we're a good fit.
            </p>
            <CallToActionButton href={BOOKING_URL}>Schedule your call</CallToActionButton>
          </div>

          <div className="bg-white/80 p-8 md:p-10 organic-card soft-warm-shadow text-center flex flex-col items-center">
            <Mail className="h-12 w-12 mb-5 text-accent" aria-hidden />
            <h2 className="font-serif text-2xl md:text-3xl font-bold mb-4 text-primary">Send Me a Message</h2>
            <p className="text-muted-foreground mb-8 leading-relaxed flex-grow">
              Have a question first? Email me and I'll get back to you.
            </p>
            <CallToActionButton href={`mailto:${EMAIL}`} variant="outline">Email Chloe</CallToActionButton>
            <a href={`mailto:${EMAIL}`} className="mt-4 text-sm text-muted-foreground hover:text-accent transition-colors break-all">{EMAIL}</a>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
};

export default ContactPage;
