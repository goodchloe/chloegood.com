import React from 'react';
import SectionWrapper from '@/components/SectionWrapper';
import CallToActionButton from '@/components/CallToActionButton';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowRight, ArrowUpRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import { BOOKING_URL, ATTACHMENT_ALCHEMY_URL } from "@/lib/links";

const EventsPage: React.FC = () => {
  return (
    <>
      <PageHero
        eyebrow="Events & Programs"
        title="Attachment Alchemy Events & Programs"
        subtitle="In-person immersions, group journeys, and workshops for embodied secure attachment"
      />

      {/* The Training (5-month program) */}
      <SectionWrapper className="bg-transparent">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-white/80 border-none shadow-lg overflow-hidden organic-card">
            <div className="md:flex">
              <div className="md:w-full">
                <CardHeader className="text-center">
                  <p className="font-sans text-xs md:text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                    Five-month training
                  </p>
                  <CardTitle className="font-serif text-2xl md:text-3xl" style={{ color: '#3A4A2E' }}>
                    Attachment Alchemy Relational Practitioner Training
                  </CardTitle>
                  <CardDescription className="font-serif italic text-lg md:text-xl" style={{ color: '#B5643D' }}>
                    Deepen your capacity to connect, be present, and guide others.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 text-center">
                  <p className="text-muted-foreground text-lg">
                    A five-month transformational journey combining somatic practice, attachment repair, nervous system regulation, and community support.
                    <br />
                    January 20 - June 9, 2027.
                  </p>
                  <div className="pt-4">
                    <CallToActionButton
                      href={ATTACHMENT_ALCHEMY_URL}
                    >
                      Learn more at attachmentalchemy.org <ArrowUpRight className="ml-1 h-4 w-4 inline" />
                    </CallToActionButton>
                  </div>
                </CardContent>
              </div>
            </div>
          </Card>
        </div>
      </SectionWrapper>

      {/* One Day Immersions */}
      <SectionWrapper className="bg-transparent">
        <div className="max-w-4xl mx-auto text-center">
          <p className="font-serif text-xl md:text-2xl mb-4" style={{ color: '#B5643D' }}>
            An Introduction to Attachment Alchemy
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold mb-6" style={{ color: '#3A4A2E' }}>
            One Day Immersions
          </h2>

          <div className="max-w-3xl mx-auto mb-10 organic-photo-soft overflow-hidden soft-warm-shadow">
            <img
              src="/images/community-circle.jpg"
              alt="Participants gathered in a circle during an Attachment Alchemy workshop"
              className="w-full h-72 md:h-96 object-cover"
            />
          </div>

          <div className="space-y-8">
            <Card className="bg-white/80 border-none shadow-lg overflow-hidden organic-card">
              <div className="md:flex">
                <div className="md:w-full">
                  <CardHeader className="text-center">
                    <CardTitle className="font-serif text-2xl md:text-3xl" style={{ color: '#3A4A2E' }}>
                      Berkeley, CA — Saturday, December 12th, 2026
                    </CardTitle>
                    <CardDescription className="text-lg" style={{ color: '#B5643D' }}>
                      An Introduction to Attachment Alchemy
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4 text-center">
                    <p className="text-muted-foreground">Berkeley, California</p>
                    <div className="pt-4">
                      <CallToActionButton
                        href="https://buytickets.at/attachmentalchemy1/2309408"
                      >
                        Register for Berkeley Immersion
                      </CallToActionButton>
                    </div>
                  </CardContent>
                </div>
              </div>
            </Card>

            <Card className="bg-white/80 border-none shadow-lg overflow-hidden organic-card">
              <CardHeader className="text-center">
                <CardTitle className="font-serif text-2xl md:text-3xl" style={{ color: '#3A4A2E' }}>
                  For Therapists — Sunday, December 13th, 2026
                </CardTitle>
                <CardDescription className="text-lg" style={{ color: '#B5643D' }}>
                  Relational and Somatic Practices for Healing Attachment Wounds
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 text-center">
                <p className="text-muted-foreground text-lg">
                  A day-long, in-person CE course near Berkeley, CA (5.5 clinical CE credits), the day after the December 12th Berkeley Immersion.
                </p>
                <div className="pt-4">
                  <CallToActionButton
                    href="https://attachmentalchemy.org/ce-for-therapists"
                  >
                    Learn More About the CE Course <ArrowRight className="ml-2 h-4 w-4 inline" />
                  </CallToActionButton>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </SectionWrapper>

      {/* Past Events */}
      <SectionWrapper className="bg-transparent">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-semibold mb-6" style={{ color: '#3A4A2E' }}>
            Past Events
          </h2>
          <div className="space-y-6">
            <Card className="bg-white/60 border-none shadow-md rounded-3xl">
              <CardHeader className="text-center">
                <CardTitle className="font-serif text-xl md:text-2xl" style={{ color: '#3A4A2E' }}>
                  Berkeley, CA — Saturday, September 26th, 2026
                </CardTitle>
                <CardDescription className="text-base">
                  One Day Immersion · Berkeley, California
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="bg-white/60 border-none shadow-md rounded-3xl">
              <CardHeader className="text-center">
                <CardTitle className="font-serif text-xl md:text-2xl" style={{ color: '#3A4A2E' }}>
                  Boulder, CO — Sunday, October 18th, 2026
                </CardTitle>
                <CardDescription className="text-base">
                  One Day Immersion · Boulder, Colorado
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </SectionWrapper>

      {/* CTA */}
      <SectionWrapper className="bg-transparent">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-semibold mb-4" style={{ color: '#3A4A2E' }}>
            Not sure which offering is right for you?
          </h2>
          <p className="text-lg mb-8" style={{ color: '#3A4A2E' }}>
            Book a complimentary Clarity Call to explore which program fits your journey.
          </p>
          <CallToActionButton
            href={BOOKING_URL}
          >
            Book a Clarity Call
          </CallToActionButton>
        </div>
      </SectionWrapper>
    </>
  );
};

export default EventsPage;
