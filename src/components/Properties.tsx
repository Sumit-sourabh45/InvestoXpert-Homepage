import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { matchesSearch, filters, type Search } from "../search";
import { projects, markets, email } from "../data";
import { Dialog, PropertySearch } from "./controls";
import { Contact, Photo, Logo } from "./ui";

export function Hero({ q, mode, type }: Search) {
  return (
    <>
      <section className="hero" id="home">
        <div className="heroPhoto">
          <Photo name="hero" priority sizes="100vw" />
        </div>
        <header>
          <Logo />
          <a href="#contact">Contact Us</a>
        </header>
        <div className="wrap">
          <div className="intro">
            <p>TRUSTED BY 10,000+ PROPERTY BUYERS</p>
            <h1>
              <strong>India’s</strong> <em>#1</em> Real Estate Partner
            </h1>
            <p>
              We don’t just help you find a property. From identifying
              high-potential opportunities to supporting you beyond the
              purchase, InvestoXpert brings the expertise needed to help you
              invest with confidence all across India.
            </p>
          </div>
          <PropertySearch
            key={JSON.stringify([q, mode, type])}
            mode={mode || "Buy"}
            query={q}
            type={type}
          />
        </div>
      </section>
      <div className="partners">
        <div className="wrap">
          <span>
            OUR TRUSTED
            <br /> DEVELOPERS
          </span>
          {["palm", "m3m", "lodha", "dlf", "sobha", "omaxe", "emaar"].map(
            (name) => (
              <Image
                key={name}
                src={"/images/" + name + ".png"}
                alt={name}
                width={102}
                height={58}
              />
            ),
          )}
          <Dialog trigger="& 50+ More" title="Our developer network">
            <p>
              Speak to an advisor about developers and projects in your
              preferred city.
            </p>
            <a
              className="button"
              href={`mailto:${email}?subject=Developer%20enquiry`}
            >
              Request developer list
            </a>
          </Dialog>
        </div>
      </div>
    </>
  );
}

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  const { name, area, price, rooms, tag, year, image, builder, score, logo } =
    project;
  return (
    <article className="card project">
      <div className="cover">
        <Photo name={image} alt={name} />
        <span>{tag}</span>
        <Image
          className="builder"
          src={"/images/" + logo + ".png"}
          alt={builder}
          width={43}
          height={21}
        />
      </div>
      <div className="body">
        <h3>{name}</h3>
        <p>{area}</p>
        <p>
          <strong>₹ {price}*</strong> Onwards
        </p>
        <p>{rooms}</p>
        <p>
          Possession: Dec {year}
          <small>Increment Score : {score}/10</small>
        </p>
        <Dialog
          className="button"
          trigger={
            <>
              View Details <ArrowRight size={14} />
            </>
          }
          title={name}
        >
          <div className="cover">
            <Photo name={image} />
          </div>
          <p>
            {area} · {rooms}
          </p>
          <p>
            From ₹ {price} · Possession Dec {year}
          </p>
          <a
            className="button"
            href={
              `mailto:${email}?subject=` +
              encodeURIComponent("Enquiry about " + name)
            }
          >
            Enquire about this project
          </a>
        </Dialog>
      </div>
    </article>
  );
}
export function Properties(search: Search) {
  const { q, mode, type, filter } = search;
  const matches = projects.filter((project) => matchesSearch(project, search));
  return (
    <section id="projects" className="wrap projects">
      <div className="row">
        <div>
          <span className="label">Feature Projects</span>
          <div className="projectHeading">
            <h2>Featured Project in</h2>
            <Dialog
              className="city"
              trigger={
                <>
                  {markets.find(
                    ([city]) => city.toLowerCase() === q.toLowerCase(),
                  )?.[0] || (q ? "All Cities" : "Gurgaon")}{" "}
                  <span>▼</span>
                </>
              }
              title="Explore markets"
            >
              {markets.map(([city]) => (
                <a
                  className="choice"
                  key={city}
                  href={"/?q=" + city + "#projects"}
                >
                  {city}
                </a>
              ))}
            </Dialog>
          </div>
        </div>
        <nav aria-label="Filter projects">
          {filters.map((f) => (
            <a
              aria-current={filter === f}
              key={f}
              href={
                "/?" +
                new URLSearchParams({ q, mode, type, filter: f }) +
                "#projects"
              }
            >
              {f}
            </a>
          ))}
          <a className="link" href="/#projects">
            View All Projects <ArrowRight size={15} />
          </a>
        </nav>
      </div>
      <p>
        {q || mode ? [mode, type, q].filter(Boolean).join(" · ") + " — " : ""}
        Current opportunities matching your search.
      </p>
      <div className="grid four">
        {matches.map((p) => (
          <ProjectCard project={p} key={p.name} />
        ))}
      </div>
      {!matches.length && (
        <div className="empty">
          <p>No matching listings in the sample catalogue.</p>
          <a href="/#projects">Clear search</a>{" "}
          <Contact>Ask an advisor</Contact>
        </div>
      )}
      <div className="markets">
        <div className="row">
          <div>
            <span className="label">Explore Market</span>
            <h2>Fastest Growing Real Estate Markets in India</h2>
          </div>
          <p>
            Explore high potential cities driving India’s real estate growth and
            investment returns.
          </p>
        </div>
        <div className="grid five">
          {markets.map(([name, price], i) => (
            <article className="card" key={name}>
              <div className="cover">
                <Photo name={"market" + i} alt={name} />
              </div>
              <div className="body">
                <h3>{name}</h3>
                <p>
                  Avg Price　<strong>₹ {price}/</strong> sq. ft.
                </p>
                <a className="outline" href={"/?q=" + name + "#projects"}>
                  Explore {name} <ArrowRight size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
