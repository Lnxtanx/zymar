import {
  ArrowRight,
  Building2,
  Crown,
  Handshake,
  Home,
  Images,
  MapPin,
  Package,
  ShieldCheck,
  Star,
  Truck,
  Zap,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import { HeroContact } from "./ContactActions";

const services = [
  { icons: [Home], label: "House Shifting", description: "Packers & movers" },
  { icons: [MapPin], label: "Local Shifting", description: "Within your city" },
  { icons: [Building2], label: "Office Relocation", description: "Move your workspace" },
  { icons: [Truck], label: "Intercity Moving", description: "India-wide relocation" },
  { icons: [Package], label: "Packing Only", description: "Fragile-safe packing" },
  { icons: [Handshake], label: "Loading & Unloading", description: "Trained labour crew" },
];

export function Hero() {
  return (
    <section id="home" className="home-hero">
      <div className="home-corner home-corner-top" aria-hidden="true" />
      <div className="home-corner home-corner-bottom" aria-hidden="true" />
      <div className="home-hero-layout">
        <div className="home-hero-copy">
          <div className="home-hero-eyebrow">
            <span>
              India&apos;s Premiu
              <span className="home-premium-letter">
                m<Crown aria-hidden="true" />
              </span>
            </span>
          </div>
          <h1>
            Packers &amp; Movers
            <span className="home-headline-accent">
              Across <em>India</em>
            </span>
          </h1>
          <p className="home-hero-tagline">Your reliable movers &amp; packers partner.</p>
          <ul className="home-benefits">
            <li>
              <ShieldCheck aria-hidden="true" /> Safe &amp; Secure
            </li>
            <li>
              <Zap aria-hidden="true" /> Fast Delivery
            </li>
            <li>
              <Handshake aria-hidden="true" /> Reliable Service
            </li>
          </ul>

          <div className="home-hero-actions">
            <a href="/enquiry" className="glossy-button home-quote">
              Get Instant Quote <ArrowRight aria-hidden="true" />
            </a>
            <Link to="/" hash="recent-moves" className="home-moves-link">
              <span>
                <Images aria-hidden="true" />
              </span>{" "}
              See Recent Moves
            </Link>
          </div>
          <HeroContact />
          <Link to="/" hash="reviews" className="home-review-link">
            <div className="home-stars" aria-hidden="true">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} />
              ))}
            </div>
            <span>See what customers say</span>
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <section className="home-service-panel" aria-labelledby="home-service-title">
          <h2 id="home-service-title">What do you need today?</h2>
          <p className="home-location">
            <MapPin aria-hidden="true" />
            Move anything, anywhere in India and beyond.
          </p>
          <div className="home-service-links">
            {services.map(({ icons, label, description }) => (
              <Link key={label} to="/enquiry" search={{ service: label }}>
                <span className="home-service-icons">
                  {icons.map((Icon, index) => (
                    <Icon key={index} aria-hidden="true" />
                  ))}
                </span>
                <span className="home-service-name">{label}</span>
                <span className="home-service-description">{description}</span>
              </Link>
            ))}
          </div>
          <a href="/enquiry" className="glossy-button home-quote home-panel-quote">
            Get Instant Quote <ArrowRight aria-hidden="true" />
          </a>
        </section>
      </div>
    </section>
  );
}
