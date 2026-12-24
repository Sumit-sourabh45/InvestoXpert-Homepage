import { getProjects, getCities, getProject } from "../lib/api";
import {
  projectPhoto,
  builderLogo,
  type Project,
  type Listings,
} from "../lib/catalogue";
import { ProjectDetails } from "./CatalogueControls";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { projectQuery, resultsUrl, filters, type Search } from "../search";
import { diffprojects, markets, email } from "../data";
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

function ProjectCard({ project }: { project: Project }) {
  const {
    name,
    location,
    priceLabel,
    configLabel,
    possessionLabel,
    tagLabel,
    image,
    builder,
    roiScore,
    id,
  } = project;
  return (
    <article className="card project">
      <div className="cover">
        <Photo name={projectPhoto(image)} alt={name} />
        {tagLabel && <span>{tagLabel}</span>}
        <Image
          className="builder"
          src={`/images/${builderLogo(builder.id)}.png`}
          alt={builder.name}
          width={43}
          height={21}
        />
      </div>
      <div className="body">
        <h3>{name}</h3>
        <p>{location}</p>
        <p>
          <strong>{priceLabel}*</strong> Onwards
        </p>
        <p>{configLabel}</p>
        <p>
          Possession: {possessionLabel}
          <small>ROI Score : {roiScore}/10</small>
        </p>
        <ProjectDetails name={name} id={id} />
      </div>
    </article>
  );
}
async function loadListings(search: Search): Promise<Listings> {
  if (!search.id && search.mode !== "Rent")
    return getProjects(projectQuery(search));
  const project = search.id ? await getProject(search.id) : null;
  return {
    data: project ? [project] : [],
    meta: {
      page: 1,
      total: project ? 1 : 0,
      totalPages: 1,
      hasNextPage: false,
    },
  };
}
export async function Properties(search: Search) {
  const { q, mode, type, filter, city, page } = search;
  const [listings, locations] = await Promise.allSettled([
    loadListings(search),
    getCities(),
  ]);
  const cities =
    locations.status === "fulfilled"
      ? locations.value.data
      : markets.map(([name, price]) => ({
          slug: name.toLowerCase(),
          name,
          avgPricePerSqft: Number(price.replaceAll(",", "")),
        }));

  const result = listings.status === "fulfilled" ? listings.value : null;
  const activeCity = search.id
    ? result?.data[0]?.citySlug
    : (city || q).toLowerCase();
  const cityLabel =
    cities.find((c) => c.slug === activeCity)?.name ?? "All Cities";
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
                  {cityLabel} <span>▼</span>
                </>
              }
              title="Explore markets"
            >
              {cities.map(({ name, slug }) => (
                <a
                  className="choice"
                  key={slug}
                  href={resultsUrl({ city: slug })}
                >
                  {name}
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
              href={resultsUrl({
                q,
                mode,
                type,
                city,
                filter: f,
                all: search.all,
              })}
            >
              {f}
            </a>
          ))}
          <a className="link" href={resultsUrl({ all: true })}>
            View All Projects <ArrowRight size={15} />
          </a>
        </nav>
      </div>
      <p>
        {q || mode ? [mode, type, q].filter(Boolean).join(" · ") + " — " : ""}
        Current opportunities matching your search.
      </p>
      {!result ? (
        <div className="empty" role="alert">
          <p>
            Live listings unavailable. <a href={resultsUrl(search)}>Retry</a>
          </p>
          {!q && !city && !type && !search.id && filter === "Newest" && (
            <>
              <p>Saved examples</p>
              {diffprojects.map((p) => (
                <p key={p.name}>
                  {p.name} · {p.area} · ₹ {p.price}
                </p>
              ))}
            </>
          )}
        </div>
      ) : result.data.length ? (
        <div className="grid four">
          {result.data.map((project) => (
            <ProjectCard project={project} key={project.id} />
          ))}
        </div>
      ) : (
        <div className="empty">
          <p>
            {mode === "Rent"
              ? "Rental listings are unavailable in this catalogue."
              : "No matching projects found."}
          </p>
          <a href="/#projects">Clear search</a>{" "}
          <Contact>Ask an advisor</Contact>
        </div>
      )}
      {result && result.meta.totalPages > 1 && (
        <div className="pagination">
          {page > 1 && (
            <a href={resultsUrl({ ...search, page: page - 1 })}>← Previous</a>
          )}
          <span>
            Page {page} of {result.meta.totalPages} · {result.meta.total}{" "}
            projects
          </span>
          {result.meta.hasNextPage && (
            <a href={resultsUrl({ ...search, page: page + 1 })}>Next →</a>
          )}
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
          {cities.map(({ name, slug, avgPricePerSqft }) => (
            <article className="card" key={name}>
              <div className="cover">
                <Photo
                  name={
                    "market" +
                    markets.findIndex(([cityName]) => cityName === name)
                  }
                  alt={name}
                />
              </div>
              <div className="body">
                <h3>{name}</h3>
                <p>
                  Avg Price　
                  <strong>
                    ₹ {avgPricePerSqft.toLocaleString("en-IN")}/
                  </strong>{" "}
                  sq. ft.
                </p>
                <a className="outline" href={resultsUrl({ city: slug })}>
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
