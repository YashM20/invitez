/** The sections below the hero, split into their own chunk so the hero paints first. */
import { CountdownRoundel } from "./CountdownRoundel";
import { Couple } from "./Couple";
import { Events } from "./Events";
import { Footer } from "./Footer";
import { GallerySection } from "./GallerySection";
import { Rsvp } from "./Rsvp";
import { Story } from "./Story";
import { Venue } from "./Venue";
import "./sections.css";

export default function Below() {
  return (
    <>
      <Couple />
      <Story />
      <Events />
      <CountdownRoundel />
      <Venue />
      <GallerySection />
      <Rsvp />
      <Footer />
    </>
  );
}
