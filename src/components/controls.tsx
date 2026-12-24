"use client";
import { useRef, useState, type ReactNode } from "react";
import { ArrowRight, ArrowLeft, Sparkles, ChevronDown } from "lucide-react";
import { Suggestions } from "./CatalogueControls";
import { email } from "../data";

import { Dialog } from "./Dialog";
export { Dialog };
export function Appointment({
  office = "",
  children = "Book Appointment",
}: {
  office?: string;
  children?: ReactNode;
}) {
  return (
    <Dialog
      className="button"
      trigger={children}
      title={"Schedule a Free Consultation" + (office ? " · " + office : "")}
    >
      <form
        className="booking"
        onSubmit={(e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          const details = Array.from(data.entries())
            .map(([field, value]) => field + ": " + value)
            .join("\n");
          window.location.href =
            "mailto:" +
            email +
            "?subject=" +
            encodeURIComponent("Consultation request " + office) +
            "&body=" +
            encodeURIComponent(details);
        }}
      >
        <label>
          Name
          <input name="Name" required autoComplete="name" />
        </label>
        <label>
          Phone
          <input name="Phone" required type="tel" autoComplete="tel" />
        </label>
        <label>
          Preferred date
          <input name="Date" type="date" required />
        </label>
        <label>
          Property or location
          <input name="Interest" />
        </label>
        <p>
          Review and send your request in your email app. The team will confirm
          availability.
        </p>
        <button className="button">
          Continue to email <ArrowRight size={16} />
        </button>
      </form>
    </Dialog>
  );
}

export function PropertySearch({
  query,
  mode,
  type,
}: {
  query: string;
  mode: string;
  type: string;
}) {
  const [tab, setTab] = useState(mode);
  const [selected, setSelected] = useState(type || "Residential");
  return (
    <form action="/#projects" className="search">
      <div className="modes">
        {["Buy", "Rent", "AI"].map((item) => (
          <button
            type="button"
            key={item}
            aria-pressed={tab === item}
            onClick={() => setTab(item)}
          >
            {item}
            {item === "AI" && <Sparkles />}
          </button>
        ))}
      </div>
      <input type="hidden" name="mode" value={tab} />
      <div className="fields">
        <label>
          Type
          <span>
            <select
              name="type"
              value={selected}
              onChange={(e) => setSelected(e.target.value)}
            >
              <option>Residential</option>
              <option>Commercial</option>
              <option>Plot</option>
            </select>
            <ChevronDown />
          </span>
        </label>
        <Suggestions
          initial={query}
          ai={tab === "AI"}
          mode={tab}
          type={selected}
        />
        <button className="button">Browse Properties</button>
      </div>
      {tab === "AI" && <small>Search by city and BHK using keywords.</small>}
    </form>
  );
}

export function Rotate({
  items,
  label,
  className,
}: {
  items: ReactNode[];
  label: string;
  className: string;
}) {
  const [start, setStart] = useState(0);
  function move(by: number) {
    setStart((i) => (i + by + items.length) % items.length);
  }
  return (
    <div className={"slider " + className}>
      <button
        aria-label={"Previous " + label}
        className="round prev"
        onClick={() => move(-1)}
      >
        <ArrowLeft />
      </button>
      <div className="slides" aria-live="polite">
        {items.slice(start)}
        {items.slice(0, start)}
      </div>
      <button
        aria-label={"Next " + label}
        className="round next"
        onClick={() => move(1)}
      >
        <ArrowRight />
      </button>
    </div>
  );
}
export function FaqList({ questions }: { questions: string[][] }) {
  const [all, setAll] = useState(false);
  const list = useRef<HTMLDivElement>(null);
  return (
    <section className="faq wide">
      <div className="question">?</div>
      <div>
        <h3>Still have questions?</h3>
        <p>
          Explore Answers To Some Of The Most Common Queries From Investors Like
          You.
        </p>
        <button
          className="link"
          onClick={() => {
            list.current
              ?.querySelectorAll("details")
              .forEach((el) => (el.open = !all));
            setAll(!all);
          }}
        >
          {all ? "Close all" : "VIEW ALL FAQs"} <ArrowRight size={14} />
        </button>
      </div>
      <div ref={list}>
        {questions.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
