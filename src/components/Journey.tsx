import {
  Search,
  UserRound,
  MapPinned,
  HandCoins,
  Handshake,
  Headset,
  ShieldCheck,
  ClipboardList,
  Trophy,
} from "lucide-react";
import { steps } from "../data";
import { Photo } from "./ui";
const stepIcons = [Search, UserRound, MapPinned, HandCoins, Handshake, Headset];
const values = [
  [
    "Integrity",
    "We believe every relationship begins with trust. That’s why transparency guides every recommendation we make.",
    ShieldCheck,
  ],
  [
    "Accountability",
    "We take responsibility for outcomes, approaching every challenge with initiative, and a solutions-first mindset.",
    ClipboardList,
  ],
  [
    "Client Commitment",
    "Our clients always come first. We listen carefully, understand their needs, and act with their best interests in mind.",
    Handshake,
  ],
  [
    "Excellence",
    "We continuously raise our standards and strive for exceptional execution in everything we do.",
    Trophy,
  ],
] as const;
export function Journey() {
  return (
    <section className="journey wrap">
      <div className="journeyBanner">
        <div>
          <span className="label">OUR INVESTMENT JOURNEY</span>
          <h2>Buy Your Dream Home with Confidence</h2>
          <p>
            Finding the right home doesn’t have to be complicated. Our team
            guides you from property search to home ownership.
          </p>
        </div>
        <div>
          <Photo name="journey" sizes="600px" />
        </div>
      </div>
      <div className="commitment">
        OUR COMMITMENT. YOUR GROWTH.
        <p>
          Our experts guide you through every stage with clear advice, honest
          support, and complete transparency.
        </p>
      </div>
      <ol>
        {steps.map(([title, subtitle, copy], i) => {
          const Icon = stepIcons[i];
          return (
            <li key={title}>
              <div className="stepImage">
                <Photo name={"step" + i} sizes="480px" />
              </div>
              <div className="step">
                <Icon />
                <span>0{i + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <strong>{subtitle}</strong>
                  <p>{copy}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
      <div className="about" id="about">
        <div>
          <h2>What We Stand For</h2>
          <p>Guiding every interaction, every relationship, every outcome.</p>
        </div>
        <div>
          <Photo name="team" alt="InvestoXpert team" sizes="650px" />
        </div>
      </div>
      <div className="values card">
        {values.map(([title, copy, Icon]) => (
          <article key={title}>
            <Icon />
            <h3>{title}</h3>
            <p>{copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
