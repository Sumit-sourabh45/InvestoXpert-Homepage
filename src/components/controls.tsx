"use client";
import { useRef, useState, type ReactNode } from "react";
import {
  X,
  ArrowRight,
  ArrowLeft,
  Search,
  Sparkles,
  ChevronDown,
} from "lucide-react";
import { email } from "../data";

export function Dialog({
  trigger,
  title,
  children,
  className = "",
}: {
  trigger: ReactNode;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button className={className} onClick={() => ref.current?.showModal()}>
        {trigger}
      </button>
      <dialog
        ref={ref}
        aria-label={title}
        onClick={(e) => {
          if (e.target === e.currentTarget) ref.current?.close();
        }}
      >
        <div className="modal">
          <button
            className="close"
            aria-label="Close"
            onClick={() => ref.current?.close()}
          >
            <X />
          </button>
          <h2>{title}</h2>
          {children}
        </div>
      </dialog>
    </>
  );
}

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
            <select name="type" defaultValue={type}>
              <option>Residential</option>
              <option>Commercial</option>
            </select>
            <ChevronDown />
          </span>
        </label>
        <label>
          {tab === "AI" ? "Ask about a property" : "Where"}
          <span>
            <Search size={20} />
            <input
              name="q"
              type="search"
              defaultValue={query}
              placeholder={
                tab === "AI"
                  ? "Try “Show me a 3 BHK in Gurgaon”"
                  : "Search by location, project, builder, PIN code, or ask AI..."
              }
            />
            <Sparkles size={17} />
          </span>
        </label>
        <button className="button">Browse Properties</button>
      </div>
      {tab === "AI" && (
        <small>Demo search matches local listing keywords.</small>
      )}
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
