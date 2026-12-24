"use client";
import { useEffect, useState } from "react";
import { ArrowRight, Search, Sparkles } from "lucide-react";
import { Dialog } from "./Dialog";
import { Photo } from "./ui";
import { email } from "../data";
import { projectPhoto, type Project, type Suggestion } from "../lib/catalogue";
import { resultsUrl } from "../search";

export function Suggestions({
  initial,
  ai,
  mode,
  type,
}: {
  initial: string;
  ai: boolean;
  mode: string;
  type: string;
}) {
  const [input, setInput] = useState(initial);
  const [open, setOpen] = useState(false);
  const [options, setOptions] = useState<Suggestion[]>([]);
  const [message, setMessage] = useState("");
  const query = input.trim();
  useEffect(() => {
    if (!open || query.length < 2) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(
          "/api/suggest?" + new URLSearchParams({ q: query, limit: "6" }),
          { signal: controller.signal },
        );
        if (!res.ok) throw new Error();
        const { data } = await res.json();
        if (controller.signal.aborted) return;
        setOptions(data);
        setMessage(data.length ? "" : "No suggestions found");
      } catch {
        if (!controller.signal.aborted)
          setMessage("Suggestions unavailable. You can still search.");
      }
    }, 280);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, open]);
  return (
    <div
      className="autocomplete"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <label htmlFor="location-search">
        {ai ? "Ask about a property" : "Where"}
      </label>
      <span>
        <Search size={20} />
        <input
          id="location-search"
          name="q"
          type="search"
          autoComplete="off"
          value={input}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setInput(e.target.value);
            setOpen(true);
            setOptions([]);
            setMessage("Searching…");
          }}
          placeholder={
            ai
              ? "Try “Show me a 3 BHK in Gurgaon”"
              : "Search by location, project, or builder…"
          }
        />
        <Sparkles size={17} />
      </span>
      {open && query.length >= 2 && (
        <div className="suggestions" aria-live="polite">
          {message ||
            options.map((item) => (
              <a
                key={item.type + item.id}
                href={resultsUrl(
                  item.params.id
                    ? { id: item.params.id }
                    : { city: item.params.city, q: item.params.q, mode, type },
                )}
              >
                {item.label}
                <span>{item.sublabel}</span>
              </a>
            ))}
        </div>
      )}
    </div>
  );
}

function Details({ id }: { id: string }) {
  const [project, setProject] = useState<Project>();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/projects/" + encodeURIComponent(id), {
      signal: controller.signal,
    })
      .then(async (res) => {
        if (!res.ok) throw new Error();
        setProject((await res.json()).data);
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, [id]);
  if (failed)
    return <p role="alert">Details unavailable. Close and reopen to retry.</p>;
  if (!project) return <p role="status">Loading project details…</p>;
  return (
    <>
      <div className="cover">
        <Photo name={projectPhoto(project.image)} sizes="550px" />
      </div>
      <p>
        {project.builder.name} · {project.location}
      </p>
      <p>
        {project.configLabel} · From {project.priceLabel}
      </p>
      <p>Possession: {project.possessionLabel}</p>
      <p>
        ROI score: {project.roiScore}/10{" "}
        {project.reraRegistered && " · RERA registered"}
      </p>
      <a
        className="button"
        href={`mailto:${email}?subject=${encodeURIComponent("Enquiry about " + project.name)}`}
      >
        Enquire about this project
      </a>
    </>
  );
}
export function ProjectDetails({ name, id }: { name: string; id: string }) {
  return (
    <Dialog
      title={name}
      className="button"
      trigger={
        <>
          View Details <ArrowRight size={14} />
        </>
      }
    >
      <Details id={id} />
    </Dialog>
  );
}
