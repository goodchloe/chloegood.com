import React from 'react';
import SectionWrapper from '@/components/SectionWrapper';
import CallToActionButton from '@/components/CallToActionButton';
import PageHero from '@/components/PageHero';
import { BOOKING_URL } from '@/lib/links';

const principles: [string, string][] = [
  ['Safety First', 'Creating a profoundly safe space is paramount for healing to occur.'],
  ['Embodiment', 'True change happens when we connect with the wisdom of our bodies, not just our minds.'],
  ['Secure Attachment', 'Helping you develop the felt sense of secure attachment within yourself and in your relationships.'],
  ['Aliveness', 'Guiding you to reclaim your vitality, joy, and full expression of self.'],
  ['Community', 'Recognizing the healing power of genuine, supportive connection.'],
  ['Anti-Pathologizing Stance', 'Moving away from labels and focusing on your inherent strengths and resources.'],
  ['Somatic Experience', 'Prioritizing felt experience and nervous system regulation over intellectual understanding alone.'],
];

const AboutPage: React.FC = () => {
  return (
    <>
      <PageHero
        eyebrow="About Chloe"
        title="I understand because I've walked a similar path."
        subtitle="My journey to healing can inform yours."
      />

      {/* My story */}
      <SectionWrapper>
        <div className="max-w-5xl mx-auto bg-white/80 organic-card soft-warm-shadow p-8 md:p-12">
          <h2 className="section-title font-serif text-3xl md:text-4xl font-bold text-primary text-center mb-10">My Story: The "Why"</h2>
          <div className="md:flex md:gap-10 items-start text-lg text-muted-foreground leading-relaxed">
            <img
              src="/images/chloe-bio.jpg"
              alt="Chloe Good, smiling softly in front of green leaves"
              className="w-full max-w-sm mx-auto md:w-1/3 h-auto organic-photo-soft soft-warm-shadow mb-8 md:mb-0 object-cover aspect-[3/4]"
            />
            <div className="md:w-2/3 space-y-5">
              <p>
                My path to becoming a somatic coach wasn't linear; it was forged in the fires of personal adversity. The catalyzing event was my father's suicide when I was 18. This profound loss sent me on a long search for healing, a search that initially led me through traditional therapy models that often felt cold and pathologizing. I found more solace and understanding in friends than in many clinical settings.
              </p>
              <p>
                Driven by a deep need for something more, I embarked on a journey of seeking – through travel, meditation, and eventually, somatic therapy. It was in meditation that "colors started changing," and I began to uncover layers of pain I hadn't known I carried. The true breakthrough came with somatic therapy. When a therapist asked, "Have you ever felt safe?" my answer was a stark, "No. Never felt safe." This was a pivotal moment.
              </p>
              <p>
                This realization, coupled with understanding Complex PTSD (C-PTSD), illuminated the power of somatic work. For me, "this is the gold" – the key to genuine, embodied healing that goes beyond talk. It's about feeling safe in your body, processing unfelt emotions, and connecting with an inner wisdom. My work was featured in Forbes magazine. I earned my BA from Columbia University in the City of New York. This profound personal transformation ignited my passion to train in these modalities and guide others on their own paths to "embodied secure attachment" and aliveness.
              </p>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Philosophy */}
      <SectionWrapper className="!pt-0">
        <div className="max-w-5xl mx-auto bg-[#FBF7F0]/85 watercolor-blur organic-card soft-warm-shadow p-8 md:p-12">
          <h2 className="section-title font-serif text-3xl md:text-4xl font-bold text-primary text-center mb-10">My Philosophy & Approach</h2>
          <div className="md:flex md:gap-10 items-start text-lg text-muted-foreground leading-relaxed">
            <div className="md:w-2/3 mb-8 md:mb-0">
              <p className="mb-6">My work is rooted in the belief that everyone has an innate capacity for healing and wholeness. I focus on:</p>
              <ul className="space-y-4">
                {principles.map(([name, text]) => (
                  <li key={name} className="flex gap-3">
                    <span className="mt-2.5 h-2 w-2 rounded-full bg-accent shrink-0" aria-hidden />
                    <span><strong className="text-primary">{name}:</strong> {text}</span>
                  </li>
                ))}
              </ul>
            </div>
            <img
              src="/images/chloe-arms-outstretched.jpg"
              alt="Chloe Good with arms outstretched, exuding joy and openness, embodying aliveness"
              className="w-full max-w-sm mx-auto md:w-1/3 h-auto organic-photo-soft soft-warm-shadow object-cover aspect-[3/4]"
            />
          </div>
          <p className="mt-8 text-lg text-muted-foreground leading-relaxed">
            I believe in "getting into the source code," working at the level of the nervous system to create lasting shifts. It's about helping you feel the unfelt, nurture your inner "wise parent," and ultimately, to "live alive and full embodied."
          </p>
        </div>
      </SectionWrapper>

      <SectionWrapper className="!pt-0">
        <div className="text-center">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-primary mb-6">Ready to start your journey?</h2>
          <CallToActionButton href={BOOKING_URL}>Book a free discovery call</CallToActionButton>
        </div>
      </SectionWrapper>
    </>
  );
};

export default AboutPage;
