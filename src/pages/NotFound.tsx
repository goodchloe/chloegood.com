import PageHero from "@/components/PageHero";
import CallToActionButton from "@/components/CallToActionButton";

const NotFound = () => (
  <PageHero
    eyebrow="Page not found"
    title="This page has wandered off."
    subtitle="The link may be old or mistyped."
  >
    <CallToActionButton to="/">Back to the homepage</CallToActionButton>
  </PageHero>
);

export default NotFound;
