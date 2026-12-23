"use client";
import { useState } from "react";
import { Play } from "lucide-react";
import { Photo } from "./ui";
import { Dialog } from "./controls";
const stories = [
  ["Rahul & Nisha Malhotra", "Noida"],
  ["Vikram Mehta", "Mumbai"],
  ["Rahul Sharma", "Gurugram"],
  ["Rajeev Mehta", "Pune"],
];
const quote =
  "“Buying a home seemed difficult at first, but the InvestoXpert team made everything easy to understand. They guided us at every step and helped us make the right decision without any pressure.”";
export function Stories() {
  const [index, setIndex] = useState(0);
  const [name, city] = stories[index];
  return (
    <section className="stories">
      <div className="wrap">
        <div>
          VIDEO TESTIMONIALS
          <h2>
            Their Stories
            <br />
            Say It Best
          </h2>
          <p>
            Hear from the families and investors who trusted us with one of
            life’s most important decisions.
          </p>
          <Dialog
            title="Homeowner stories"
            className="watch"
            trigger={
              <>
                <Play />
                Watch All Stories
              </>
            }
          >
            {stories.map(([title, place], i) => (
              <div key={title}>
                <div className="cover">
                  <Photo name={"story" + i} />
                </div>
                <h3>
                  {title} · {place}
                </h3>
                {!i && <p>{quote}</p>}
              </div>
            ))}
            <p>Video recordings are unavailable.</p>
          </Dialog>
        </div>
        <div>
          <div className="feature">
            <Dialog
              className="video"
              trigger={
                <>
                  <Photo
                    name={"story" + index}
                    alt={"View story of " + name}
                    sizes="550px"
                  />
                  <Play />
                </>
              }
              title={name}
            >
              <div className="cover">
                <Photo name={"story" + index} />
              </div>
              {!index && <p>{quote}</p>}
              <p>Homebuyer, {city}. Video recording unavailable.</p>
            </Dialog>
            <div>
              {!index && <p>{quote}</p>}
              <strong>— {name},</strong>
              <br />
              Homebuyers, {city}
            </div>
          </div>
          <div className="dots">
            {stories.map(([title], i) => (
              <button
                key={title}
                aria-label={title}
                aria-pressed={index === i}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
        </div>
        <div className="thumbs">
          {stories.map(
            ([title, place], i) =>
              i !== index && (
                <button key={title} onClick={() => setIndex(i)}>
                  <span>
                    <Photo name={"story" + i} sizes="110px" />
                    <Play />
                  </span>
                  <span>
                    {title}
                    <small>
                      InvestoXpert in <em>{place}</em>
                    </small>
                  </span>
                </button>
              ),
          )}
        </div>
      </div>
    </section>
  );
}
