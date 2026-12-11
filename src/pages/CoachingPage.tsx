import React from 'react';
import SectionWrapper from '@/components/SectionWrapper';
import CallToActionButton from '@/components/CallToActionButton';
import PageHero from '@/components/PageHero';
import { BOOKING_URL } from '@/lib/links';

const Bullet: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <li className="flex gap-3">
    <span className="mt-2.5 h-2 w-2 rounded-full bg-accent shrink-0" aria-hidden />
    <span>{children}</span>
  </li>
);

const CoachingPage: React.FC = () => {
  return (
    <>
      <PageHero
        eyebrow="1:1 Coaching"
        title="Attachment Repair Somatic Coaching"
        subtitle="Deep, personalized somatic coaching to help you rewire your nervous system, feel safe in your body, and transform your life from the inside out."
      >
        <CallToActionButton href={BOOKING_URL}>Book a free discovery call</CallToActionButton>
      </PageHero>

      {/* Introduction */}
      <SectionWrapper>
        <div className="max-w-3xl mx-auto bg-primary text-primary-foreground organic-card soft-warm-shadow px-8 py-12 md:px-14 md:py-14 text-center space-y-6 text-lg leading-relaxed">
          <p className="font-serif italic text-2xl md:text-3xl leading-snug">
            “My work is about getting into the source code, the mainframe of your psychology and nervous system.”
          </p>
          <p className="text-primary-foreground/90">
            Many of my clients have done, or are doing, trauma work in therapy, and come to me to build the life and relationships they want now. Somatic coaching, as I practice it, works with the body's wisdom: we notice your attachment patterns as they happen and practice new ways of connecting. It's about feeling the unfelt, nurturing your inner "wise parent," and cultivating a profound sense of safety and aliveness within.
          </p>
          <p className="text-primary-foreground/90">
            Clients typically experience significant shifts within the first 3 months, though many choose to continue this transformative work longer-term, viewing me as a trusted life advisor.
          </p>
        </div>
      </SectionWrapper>

      {/* Clarity */}
      <SectionWrapper className="!pt-0">
        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto items-center">
          <img src="/images/coaching-crystal-ball.jpg" alt="Woman holding a crystal ball in golden light" className="w-full h-80 md:h-96 object-cover organic-photo-soft soft-warm-shadow" />
          <div className="space-y-4 text-center md:text-left">
            <h2 className="font-serif text-3xl font-bold text-primary">Clarity Through Embodied Presence</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              When we cultivate safety in our nervous system and presence in our body, clarity naturally emerges.
              This work helps you access your inner wisdom and make decisions from a place of deep knowing rather than fear or reactivity.
            </p>
          </div>
        </div>
      </SectionWrapper>

      {/* Offerings */}
      <SectionWrapper>
        <h2 className="section-title font-serif text-3xl md:text-4xl font-bold text-primary text-center mb-12">My 1-on-1 Offerings</h2>
        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="bg-white/80 organic-card soft-warm-shadow p-8 md:p-10 text-muted-foreground space-y-4 leading-relaxed">
            <h3 className="font-serif text-2xl font-bold text-primary">Ongoing Somatic Attachment Repair Coaching</h3>
            <p>This is my core 1-on-1 offering. We meet regularly (weekly or 3x/month initially, tapering as you integrate) to:</p>
            <ul className="space-y-2">
              <Bullet>Gently explore what your body is holding and practice new responses.</Bullet>
              <Bullet>Develop skills for nervous system regulation and resilience.</Bullet>
              <Bullet>Rewire attachment patterns towards security and connection.</Bullet>
              <Bullet>Cultivate self-compassion and a strong inner "wise parent."</Bullet>
              <Bullet>Integrate somatic awareness into your daily life.</Bullet>
            </ul>
            <p>This journey is tailored to your unique needs and pace, creating a safe container for deep growth and change.</p>
          </div>
          <div className="bg-white/80 organic-card soft-warm-shadow p-8 md:p-10 text-muted-foreground space-y-4 leading-relaxed">
            <h3 className="font-serif text-2xl font-bold text-primary">Day-Longs in Nature</h3>
            <p>For a more immersive experience, I offer personalized day-long intensives set in the restorative embrace of nature. These extended sessions allow for:</p>
            <ul className="space-y-2">
              <Bullet>Deeper dives into specific themes or challenges.</Bullet>
              <Bullet>Extended somatic practices and nature-based practices.</Bullet>
              <Bullet>Profound connection with the natural world as a co-regulator.</Bullet>
              <Bullet>Dedicated time for integration and reflection.</Bullet>
            </ul>
            <p>Day-longs are powerful catalysts for breakthroughs and deep resourcing. (Details and availability discussed during a discovery call.)</p>
          </div>
        </div>
      </SectionWrapper>

      {/* Nature */}
      <SectionWrapper className="!pt-0">
        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto items-center">
          <div className="space-y-4 text-center md:text-left order-2 md:order-1">
            <h2 className="font-serif text-3xl font-bold text-primary">Grounding in Nature's Embrace</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Nature is one of our most powerful co-regulators. When we ground ourselves in the natural world, our nervous systems naturally soften and find safety. This creates the perfect container for deep somatic work.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              My day-long intensives harness this restorative power, combining somatic practices with the restorative energy of forests, mountains, and open spaces.
            </p>
          </div>
          <img src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" alt="Forest path with sunlight streaming through trees" className="w-full h-80 md:h-96 object-cover organic-photo-soft soft-warm-shadow order-1 md:order-2" />
        </div>
      </SectionWrapper>

      {/* What to expect */}
      <SectionWrapper>
        <div className="max-w-3xl mx-auto bg-[#FBF7F0]/85 watercolor-blur organic-card soft-warm-shadow p-8 md:p-12 text-center text-lg text-muted-foreground leading-relaxed space-y-4">
          <h2 className="section-title font-serif text-3xl md:text-4xl font-bold text-primary mb-8">What to Expect in a Session</h2>
          <p>Our sessions are a collaborative exploration. We start by checking in with your present experience – sensations, emotions, thoughts.</p>
          <p>Guided by your nervous system's cues, we may incorporate gentle movement, breathwork, focused awareness, or reflective dialogue to help you connect with and explore what arises in a safe and supported way.</p>
          <p>The emphasis is always on your felt sense and building resources for self-regulation and inner safety. There's no pressure, only curiosity and compassion.</p>
        </div>
      </SectionWrapper>

      {/* Closing invitation */}
      <SectionWrapper className="!pt-0">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="section-title font-serif text-3xl md:text-4xl font-bold text-primary">Ready to Explore 1-on-1 Work?</h2>
          <p className="text-lg text-muted-foreground mt-8 mb-8 leading-relaxed">
            If you're feeling called to this deep, personalized work, I invite you to schedule a complimentary discovery call. We'll discuss your aspirations, answer your questions, and explore if we're a good fit to embark on this journey together.
          </p>
          <CallToActionButton href={BOOKING_URL}>Schedule your free discovery call</CallToActionButton>
        </div>
      </SectionWrapper>
    </>
  );
};

export default CoachingPage;
