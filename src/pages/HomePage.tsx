import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import SectionWrapper from '@/components/SectionWrapper';
import CallToActionButton from '@/components/CallToActionButton';
import EmailPopup from '@/components/EmailPopup';
import { BOOKING_URL, ATTACHMENT_ALCHEMY_URL } from '@/lib/links';

// chloegood.com homepage: a short welcome and the two ways to work with Chloe
// (1:1 coaching and Attachment Alchemy). More about her is on /about and
// /modalities. The full Attachment Alchemy program lives on
// attachmentalchemy.org.
const HomePage: React.FC = () => {
  return (
    <>
      <EmailPopup />

      {/* Opening: photo and welcome */}
      <SectionWrapper className="!pb-6">
        <div className="organic-card overflow-hidden bg-[#FBF7F0]/80 watercolor-blur soft-warm-shadow">
          <div className="grid md:grid-cols-[1.1fr_1fr] items-center gap-10 px-6 py-12 md:px-14 md:py-16">
            <div className="text-center md:text-left order-2 md:order-1">
              <p className="font-sans text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-accent mb-4">
                Somatic attachment coaching
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] text-primary">
                Reclaim your aliveness.
              </h1>
              <p className="font-serif italic text-xl md:text-2xl mt-5 leading-snug text-accent">
                You can feel safe in your body and alive in your relationships.
              </p>
              <p className="text-lg text-muted-foreground mt-6 leading-relaxed max-w-xl mx-auto md:mx-0">
                I'm Chloe Good. I help people shift their attachment patterns from the body up, so they can
                feel at home in themselves and connect deeply with the people they love.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <CallToActionButton href={BOOKING_URL}>Book a free discovery call</CallToActionButton>
                <CallToActionButton to="/about" variant="outline">My story</CallToActionButton>
              </div>
            </div>
            <div className="order-1 md:order-2 flex justify-center">
              <img
                src="/images/chloe-bio.jpg"
                alt="Chloe Good, smiling softly in front of green leaves"
                className="w-64 h-64 sm:w-80 sm:h-80 md:w-full md:h-auto md:max-w-md aspect-square object-cover organic-photo soft-warm-shadow"
              />
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Ways to work together */}
      <SectionWrapper>
        <h2 className="section-title font-serif text-3xl md:text-4xl font-bold text-primary text-center">Ways to work together</h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mt-12">
          <div className="bg-white/80 organic-card soft-warm-shadow overflow-hidden flex flex-col">
            <img src="/images/stick-work-chloe.jpg" alt="Chloe sitting facing a client, each holding one end of a wooden stick between them" className="w-full h-56 object-cover object-center" />
            <div className="p-8 flex flex-col flex-grow">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-2">1:1</p>
              <h3 className="font-serif text-2xl font-bold text-primary mb-3">Somatic Attachment Repair Coaching</h3>
              <p className="text-muted-foreground leading-relaxed flex-grow">
                Deep, personalized work to rewire your nervous system, feel safe in your body, and
                transform your relationships from the inside out. Ongoing sessions and day-longs in nature.
              </p>
              <Link to="/coaching" className="inline-flex items-center gap-2 mt-6 font-semibold text-accent hover:text-primary transition-colors">
                Explore coaching <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>

          <div className="bg-white/80 organic-card soft-warm-shadow overflow-hidden flex flex-col">
            <img src="/images/community-circle.jpg" alt="A circle of people sharing warmly together" className="w-full h-56 object-cover" />
            <div className="p-8 flex flex-col flex-grow">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-2">Group program · Jan 20 – Jun 9, 2027</p>
              <h3 className="font-serif text-2xl font-bold text-primary mb-3">Attachment Alchemy</h3>
              <p className="text-muted-foreground leading-relaxed flex-grow">
                A five-month relational practitioner training with Spencer Jacobson, combining somatic
                practice, attachment repair and a skilled, loving community.
              </p>
              <a href={ATTACHMENT_ALCHEMY_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-6 font-semibold text-accent hover:text-primary transition-colors">
                Visit attachmentalchemy.org <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </SectionWrapper>

    </>
  );
};

export default HomePage;
