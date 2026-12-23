import {
  BadgeCheck,
  IndianRupee,
  TrendingUp,
  Handshake,
  MapPin,
  Clock,
  Mail,
  Phone,
  Building2,
  Users,
  ArrowRight,
} from "lucide-react";
import { email, phone, offices } from "../data";
import { Appointment } from "./controls";
import { Photo, Heading } from "./ui";

const benefits = [
  [
    "Verified Network",
    "We only partner with trusted, Grade A developers, so you can choose from reliable residential and commercial projects.",
    BadgeCheck,
  ],
  [
    "Strategic Advisory",
    "We give personalized guidance for your goals so that you can identify opportunities that align with your investment plans.",
    IndianRupee,
  ],
  [
    "Research-Led Insights",
    "Our recommendations are backed by market research, data analysis, and local expertise to support smarter investment guidance.",
    TrendingUp,
  ],
  [
    "End-to-End Assistance",
    "From property selection to post-sales support, we stay with you throughout your investment journey.",
    Handshake,
  ],
] as const;
export function Benefits() {
  return (
    <section className="benefits">
      <div className="wrap">
        <div>
          <Heading
            label="WHY INVESTOXPERT"
            title="Why Thousands Trust InvestoXpert"
            copy="Backed by market expertise, trusted partnerships, and a client-first approach, we help investors make informed real estate decisions with confidence."
          />
          <a href="#about">
            Know more about us <ArrowRight size={15} />
          </a>
        </div>
        {benefits.map(([title, copy, Icon]) => (
          <article className="card" key={title}>
            <Icon />
            <h3>{title}</h3>
            <p>{copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
export function Offices() {
  return (
    <section className="wrap offices" id="offices">
      <div className="row">
        <Heading
          label="OUR PRESENCE"
          title="Across Cities. United by Expertise."
        />
        <p>
          Our growing presence across India allows us to deliver local market
          insights and personalized support wherever your real estate journey
          takes you.
        </p>
      </div>
      <div className="grid four">
        {offices.map(([name, address], i) => (
          <article key={name} className="card">
            <div className="cover">
              <Photo name={"office" + i} alt={name} />
              <span className="badge">
                {i > 0 && i < 4 ? "Experience Centre" : "Head Office"}
              </span>
            </div>
            <div className="body">
              <h3>{name}</h3>
              <p>
                <MapPin />
                {address}
              </p>
              <p>
                <Clock />
                Mon - Fri: 9:30 AM - 6:30 PM
              </p>
              <a href={"tel:" + phone}>
                <Phone />
                +91 98800 83870
              </a>
              <a href={"mailto:" + email}>
                <Mail />
                {email}
              </a>
              <div className="actions">
                <a
                  className="outline"
                  href={
                    "https://www.google.com/maps/search/?api=1&query=" +
                    encodeURIComponent(address)
                  }
                  target="_blank"
                  rel="noreferrer"
                >
                  View On Maps <MapPin />
                </a>
                <Appointment office={name} />
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="stats">
        {(
          [
            [
              Building2,
              "8",
              "Experience Centres",
              "Across India’s key markets",
            ],
            [
              Users,
              "200+",
              "Investment Advisors",
              "Certified real estate experts",
            ],
            [
              Handshake,
              "5,000+",
              "Client Meetings",
              "Successful consultations",
            ],
            [
              MapPin,
              "",
              "Pan India Presence",
              "Strong footprint. Local expertise. National reach.",
            ],
          ] as const
        ).map(([Icon, count, label, copy]) => (
          <div key={label}>
            <Icon />
            <div>
              <strong>{count}</strong>
              {label}
              <small>{copy}</small>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
