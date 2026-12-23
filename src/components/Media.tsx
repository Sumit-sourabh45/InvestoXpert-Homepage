import { ArrowRight, Users } from "lucide-react";
import { press, awards } from "../data";
import { Heading, Photo } from "./ui";
import { Dialog, Rotate } from "./controls";

function articles(kind: "award" | "press") {
  const isAward = kind === "award";
  return (isAward ? awards : press).map(([title, copy, source], i) => (
    <article className="card article" key={title}>
      <div className="cover">
        <Photo name={kind + i} />
      </div>
      <div>
        <span className="badge">
          {isAward ? (i === 3 ? "Media Coverage" : "Award") : "Market Insights"}
        </span>
        <h3>{title}</h3>
        <p>{copy}</p>
        <div className="row">
          <Dialog trigger="Read more..." title={title}>
            <p>{copy}</p>
            <div className="full">
              <Photo name={kind + i} alt={source} sizes="600px" />
            </div>
          </Dialog>
          {isAward ? (
            source
          ) : (
            <div className="publisher">
              <Photo name={"source" + i} alt={source} sizes="100px" />
            </div>
          )}
        </div>
      </div>
    </article>
  ));
}
export function News() {
  return (
    <>
      <section className="news" id="news">
        <div className="wrap">
          <Heading
            label="MARKET INTELLIGENCE"
            title="Insights That Move Markets"
            copy="Stay ahead with expert perspectives, industry developments, and market analysis shaping the future of real estate."
          />
          <Rotate
            label="market insight"
            items={articles("press")}
            className="insights"
          />
        </div>
      </section>
      <section className="awards">
        <div className="wrap">
          <Heading
            label="AWARD & RECOGNITION"
            title="A Decade of Trust. A Legacy of Excellence."
            copy="Our achievements are a reflection of the trust of our clients, the strength of our partnerships, and our commitment to raising industry standards."
          />
          <div className="slides">{articles("award")}</div>
          <Dialog
            className="button all"
            trigger="Click here To View All"
            title="Awards & Recognition"
          >
            {awards.map(([title, copy], i) => (
              <div key={title}>
                <div className="cover">
                  <Photo name={"award" + i} />
                </div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            ))}
          </Dialog>
        </div>
      </section>
      <section className="consult">
        <div className="wrap">
          <span>YOUR JOURNEY START HERE</span>
          <h2>Schedule a Free Consultation</h2>
          <p>
            A home is more than just a place. It’s where your story begins.
            We’re here to listen, guide, and make your dream home a reality,
            step by step.
          </p>
          <a href="#contact" className="button">
            Contact Us
          </a>
        </div>
      </section>
    </>
  );
}
const events = [
  ["MAPIC 2025", "Delhi"],
  ["InvestoXpert Property Expo", "Noida"],
  ["Dubai Property Show 2024", "Noida"],
  ["Max Property Day", "Noida"],
];
function gallery() {
  return events.map(([title, city], i) => (
    <div key={title}>
      <div className="cover">
        <Photo name={"event" + i} />
      </div>
      <h3>{title}</h3>
      <p>{city}</p>
    </div>
  ));
}
export function Events() {
  return (
    <section className="events wide">
      <div>
        <Heading
          label="PAST EVENTS"
          title="Meet, Learn & Grow Together"
          copy="We bring homebuyers, investors, and experts together through events that help you learn, connect, and make better property decisions."
        />
        <Dialog
          title="Past Events"
          className="button"
          trigger={
            <>
              View All Events <ArrowRight size={14} />
            </>
          }
        >
          {gallery()}
        </Dialog>
      </div>
      <Rotate
        label="event"
        className="eventList"
        items={events.map(([title, city], i) => (
          <Dialog
            key={title}
            title={title}
            className="event"
            trigger={
              <>
                <Photo name={"event" + i} />
                <span>
                  <span>
                    {title}
                    <br />
                    {city}
                    <br />
                    <Users size={12} /> 500+ Attendees
                  </span>
                </span>
              </>
            }
          >
            <div className="full">
              <Photo name={"event" + i} />
            </div>
            <p>{city}</p>
          </Dialog>
        ))}
      />
    </section>
  );
}
