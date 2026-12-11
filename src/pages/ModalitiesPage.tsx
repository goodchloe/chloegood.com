import React from 'react';
import SectionWrapper from "@/components/SectionWrapper";
import PageHero from "@/components/PageHero";
import CallToActionButton from "@/components/CallToActionButton";
import { BOOKING_URL } from "@/lib/links";

// Modalities page (/modalities): the approaches Chloe draws on, led by the
// Adult Attachment Repair Model (stick work). The stick-work steps follow
// Chloe's "Attachment Repair Stick Work" handout.

const stickSignals: [string, string][] = [
  ['Push', 'when you need space, feel frustration or anger, or feel stuck or trapped.'],
  ['Pull', 'when you want connection or closeness, or feel anxious or lonely.'],
  ['Rest', 'when you start to feel safe and secure, a restful connection.'],
];

const steps: [string, string][] = [
  ['Offering the stick', 'We begin gently. You can push, pull or rest with the stick, following your body rather than your thoughts.'],
  ['Welcoming everything', 'Whatever you feel is normal. No part of you needs to change.'],
  ['Feeling it together', 'We turn toward the strongest sensation in your chest or belly and stay with it together, without rushing to fix it.'],
  ['Letting go', 'When you are ready, you release the stick. Any feelings or urges that come with letting go are welcome too.'],
];

const ModalitiesPage: React.FC = () => (
  <>
  <PageHero
    eyebrow="Modalities"
    title="Building secure attachment from the body up"
    subtitle="Stick work, Hakomi and Internal Family Systems"
  />
  <SectionWrapper>
    <div className="text-center max-w-3xl mx-auto">
      <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
        Attachment patterns live in the body, in the way we brace, reach, pull away or hold our breath around
        other people. So that's where we work. I weave together three approaches: the Adult Attachment Repair
        Model, Hakomi and Internal Family Systems.
      </p>
    </div>

    {/* Adult Attachment Repair Model */}
    <div className="max-w-6xl mx-auto mt-12 bg-white/80 organic-card soft-warm-shadow overflow-hidden">
      <div>
        <figure className="relative">
          <img
            src="/images/stick-work-chloe.jpg"
            alt="Chloe sitting on a floor cushion facing a client, each holding one end of a wooden stick between them"
            className="w-full aspect-[3/2] lg:aspect-[2/1] object-cover object-center"
          />
          <figcaption className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/60 to-transparent text-white/95 text-sm px-6 pt-10 pb-4">
            Stick work: we each hold one end of the stick and let the body lead.
          </figcaption>
        </figure>
        <div className="p-8 md:p-12 text-muted-foreground text-lg leading-relaxed space-y-5 max-w-4xl mx-auto">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-accent">The heart of my work</p>
          <h3 className="font-serif text-2xl md:text-3xl font-bold text-primary !mt-2">The Adult Attachment Repair Model</h3>
          <p>
            Often called "stick work," the Adult Attachment Repair Model (AARM) lets you feel your attachment
            patterns in real time instead of only talking about them. You and I sit facing each other, each holding
            one end of a simple wooden stick. There's no touch; we connect through the stick.
          </p>
          <ul className="space-y-3">
            {stickSignals.map(([word, text]) => (
              <li key={word} className="flex gap-3 items-baseline">
                <span className="shrink-0 inline-flex justify-center min-w-[4.25rem] rounded-full bg-primary text-primary-foreground text-sm font-semibold px-3 py-1">
                  {word}
                </span>
                <span>{text}</span>
              </li>
            ))}
          </ul>
          <p>
            The push and pull of relationship, which is usually invisible and tangled up in shame, becomes something
            we can both see and feel. And because it's happening right here between us, it can change right here.
          </p>
        </div>
      </div>
    </div>

    {/* Bottom-up processing */}
    <div className="max-w-6xl mx-auto mt-8 grid md:grid-cols-[1fr_1.4fr] gap-8 items-stretch">
      <div className="bg-primary text-primary-foreground organic-card soft-warm-shadow p-8 md:p-10 flex flex-col justify-center">
        <h3 className="font-serif text-2xl md:text-3xl font-bold">Bottom-up, not top-down</h3>
        <p className="mt-4 text-lg leading-relaxed text-primary-foreground/90">
          Many approaches work top-down: we understand our patterns and hope the body catches up. Stick work
          goes the other way. We start with sensation, the tightening, the reaching, the urge to let go, and let
          insight rise from there. Your nervous system learns what secure connection feels like by experiencing it,
          not by being told about it.
        </p>
      </div>
      <ol className="grid sm:grid-cols-2 gap-4">
        {steps.map(([title, text], i) => (
          <li key={title} className="bg-white/80 rounded-3xl soft-warm-shadow p-6">
            <div className="flex items-center gap-3 mb-2">
              <span className="h-8 w-8 rounded-full bg-accent text-accent-foreground font-semibold flex items-center justify-center text-sm" aria-hidden>
                {i + 1}
              </span>
              <h4 className="font-serif text-lg font-bold text-primary">{title}</h4>
            </div>
            <p className="text-muted-foreground leading-relaxed">{text}</p>
          </li>
        ))}
      </ol>
    </div>

    {/* Hakomi and IFS */}
    <div className="max-w-6xl mx-auto mt-8 grid md:grid-cols-2 gap-8">
      <div className="bg-[#FBF7F0]/85 watercolor-blur organic-card soft-warm-shadow p-8 md:p-10">
        <h3 className="font-serif text-2xl font-bold text-primary mb-3">Hakomi</h3>
        <p className="text-lg text-muted-foreground leading-relaxed">
          A mindfulness-based somatic approach. We slow right down and study your present-moment experience with
          curiosity and loving presence. Small gestures, postures and sensations reveal the core beliefs about
          safety and love that quietly shape how you relate, and in that gentle attention they can soften.
        </p>
      </div>
      <div className="bg-[#FBF7F0]/85 watercolor-blur organic-card soft-warm-shadow p-8 md:p-10">
        <h3 className="font-serif text-2xl font-bold text-primary mb-3">Internal Family Systems</h3>
        <p className="text-lg text-muted-foreground leading-relaxed">
          IFS sees each of us as a family of parts, every one of them trying to protect us. Rather than fighting the
          anxious part that clings or the part that shuts down, we get to know them from your calm, compassionate
          core Self. Held that way, they can finally set down burdens they've carried for years.
        </p>
      </div>
    </div>
    <p className="max-w-3xl mx-auto text-center font-serif italic text-xl md:text-2xl text-accent mt-10 leading-snug">
      In a session these flow together: Hakomi's mindful presence, IFS's welcome for every part, and the stick
      giving your body a way to show us what it needs.
    </p>
    <div className="text-center mt-10">
      <CallToActionButton href={BOOKING_URL}>Book a free discovery call</CallToActionButton>
    </div>
  </SectionWrapper>
  </>
);

export default ModalitiesPage;
