import React from 'react';
import { CheckCircle, ArrowUpRight } from 'lucide-react';
import SectionWrapper from '@/components/SectionWrapper';
import CallToActionButton from '@/components/CallToActionButton';
import PageHero from '@/components/PageHero';
import { BOOKING_URL, ATTACHMENT_ALCHEMY_URL } from '@/lib/links';

const OfferingsPage: React.FC = () => {
  return (
    <>
      <PageHero
        eyebrow="Offerings"
        title="Reclaim Your Aliveness: Healing Attachment, Embodying Safety"
        subtitle="You can live a full, embodied life."
      >
        <CallToActionButton href={BOOKING_URL}>Book a discovery call</CallToActionButton>
      </PageHero>

      {/* Brief intro to Chloe */}
      <SectionWrapper>
        <div className="text-center max-w-3xl mx-auto">
          <img src="/images/chloe-portrait.jpg" alt="Chloe Good, smiling warmly" className="w-44 h-44 rounded-full mx-auto mb-8 object-cover soft-warm-shadow ring-4 ring-white/70" />
          <h2 className="section-title font-serif text-3xl md:text-4xl font-bold text-primary">Hi, I'm Chloe. I've Been There.</h2>
          <p className="text-lg text-muted-foreground mt-8 mb-6 leading-relaxed">My journey through complex trauma and into profound healing has equipped me with many tools and a deep passion for guiding others towards their own "embodied secure attachment." I know what it's like to search for safety and aliveness, and I'm here to walk that path with you.</p>
          <CallToActionButton to="/about" variant="link" className="text-accent hover:text-primary">
            Learn more about my journey
          </CallToActionButton>
        </div>
      </SectionWrapper>

      {/* Inner light */}
      <SectionWrapper className="!pt-0">
        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto items-center">
          <img src="/images/golden-light-crystal-ball.jpg" alt="Woman in golden light holding a crystal ball" className="w-full h-80 object-cover organic-photo-soft soft-warm-shadow" />
          <div className="space-y-4 text-center md:text-left">
            <h2 className="font-serif text-3xl font-bold text-primary">Embracing Your Inner Light</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Through somatic practices and embodied healing, we reconnect you with your natural radiance and wisdom. This work isn't just about healing wounds—it's about reclaiming the brilliant essence that is uniquely yours.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              When we feel safe in our bodies, we naturally open to deeper connection, clearer purpose, and authentic aliveness.
            </p>
          </div>
        </div>
      </SectionWrapper>

      {/* Are you experiencing...? */}
      <SectionWrapper>
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="section-title font-serif text-3xl md:text-4xl font-bold text-primary mb-10">Are You Experiencing...?</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-5 text-left text-lg text-muted-foreground">
            {[
              'Struggles in relationships, feeling misunderstood or disconnected?',
              'A sense of not feeling safe in your own body or with others?',
              'Feeling disconnected from your emotions or physical sensations?',
              "A cycle of anxiety, depression, or overwhelm that therapy hasn't fully resolved?",
              "Tired of traditional talk therapy that doesn't seem to create lasting change?",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 p-5 bg-white/80 rounded-3xl soft-warm-shadow">
                <CheckCircle className="h-6 w-6 text-accent shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-10 font-serif italic text-xl md:text-2xl text-accent">If any of this resonates, you're in the right place. Healing is possible.</p>
        </div>
      </SectionWrapper>

      {/* Connection and support */}
      <SectionWrapper className="!pt-0">
        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto items-center">
          <div className="order-2 md:order-1 space-y-4 text-center md:text-left">
            <h2 className="font-serif text-3xl font-bold text-primary">Deep Connection & Support</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Healing happens in relationship. Whether through our group programs or 1-on-1 work, you'll experience the power of being truly seen, held, and supported as you navigate your transformation.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our community creates a safe container where vulnerability becomes strength and authentic connection flourishes.
            </p>
          </div>
          <img src="/images/hands-connecting.jpg" alt="Hands connecting in support" className="order-1 md:order-2 w-full h-80 object-cover organic-photo-soft soft-warm-shadow" />
        </div>
      </SectionWrapper>

      {/* The two offerings */}
      <SectionWrapper>
        <h2 className="section-title font-serif text-3xl md:text-4xl font-bold text-primary text-center mb-12">Ways to Work Together</h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="bg-white/80 organic-card soft-warm-shadow p-8 md:p-10 flex flex-col">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-2">Group program</p>
            <h3 className="font-serif text-3xl font-bold text-primary">Attachment Alchemy</h3>
            <p className="text-muted-foreground mt-1 mb-4">Attachment Alchemy Relational Practitioner Training</p>
            <p className="text-muted-foreground mb-5 text-lg leading-relaxed">
              Attachment Alchemy is a transformative group program designed to help you heal attachment wounds, cultivate deep self-awareness, and build a thriving, securely attached community. Experience profound shifts in how you relate to yourself and others.
            </p>
            <ul className="space-y-2 text-muted-foreground mb-8 flex-grow">
              {[
                'Feel safe and at home in your body.',
                'Build nourishing, authentic connections.',
                "Develop resilience to navigate life's challenges.",
                'Deepen the intimacy and connection in your romantic relationship by healing insecure attachment patterns.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2"><CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" /> {item}</li>
              ))}
            </ul>
            <div>
              <CallToActionButton href={ATTACHMENT_ALCHEMY_URL} variant="outline">
                Visit attachmentalchemy.org <ArrowUpRight className="ml-1 h-4 w-4" />
              </CallToActionButton>
            </div>
          </div>

          <div className="bg-primary text-primary-foreground organic-card soft-warm-shadow p-8 md:p-10 flex flex-col">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/75 mb-2">1:1</p>
            <h3 className="font-serif text-3xl font-bold">Personalized Somatic Coaching</h3>
            <p className="text-lg leading-relaxed mt-4 mb-8 flex-grow text-primary-foreground/90">
              For those seeking deep, individualized support, my 1-on-1 somatic coaching offers a tailored approach to "get into your source code," reprogram limiting patterns, and cultivate lasting change from the nervous system up.
            </p>
            <div>
              <CallToActionButton to="/coaching">Explore 1-on-1 coaching</CallToActionButton>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Newsletter signup (Beehiiv, the same list as the homepage popup) */}
      <SectionWrapper id="contact-cta" className="!pt-0">
        <div className="max-w-xl mx-auto bg-white/85 p-6 md:p-8 organic-card soft-warm-shadow text-center">
          <h2 className="font-serif text-2xl md:text-3xl font-bold mb-3 text-primary">Stay Connected & Inspired</h2>
          <p className="text-muted-foreground mb-4">
            Receive insights, resources, and updates on upcoming programs and offerings directly to your inbox.
          </p>
          <iframe
            src="https://subscribe-forms.beehiiv.com/c67a5af1-d12a-4d90-9a7b-2fb422daba82"
            title="Email newsletter signup"
            className="w-full h-[30rem] sm:h-80 border-0 rounded-2xl"
            frameBorder="0"
            scrolling="auto"
            loading="lazy"
            style={{ backgroundColor: 'transparent' }}
          />
        </div>
      </SectionWrapper>
    </>
  );
};

export default OfferingsPage;
