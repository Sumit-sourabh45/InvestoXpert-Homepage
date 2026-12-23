import { Hero, Properties } from "../components/Properties";
import { News, Events } from "../components/Media";
import { Stories } from "../components/Stories";
import { Benefits, Offices } from "../components/Company";
import { Journey } from "../components/Journey";
import { Connect, Footer } from "../components/Contact";
import { parseSearch, type Params } from "../search";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<Params>;
}) {
  const search = parseSearch(await searchParams);
  return (
    <>
      <main>
        <Hero {...search} />
        <Properties {...search} />
        <News />
        <Benefits />
        <Offices />
        <Stories />
        <Events />
        <Journey />
        <Connect />
      </main>
      <Footer />
    </>
  );
}
