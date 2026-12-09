import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Reveal } from '../../components/ui/Reveal';
import { PageHero, SectionHead } from '../../components/ui/PageHero';
import { SEO } from '../../components/ui/SEO';
import { FinalCTA } from '../../components/home/FinalCTA';
import { CITIES, COUNTRIES, SECTOR_LABEL } from '../../data/geo';
import { site } from '../../lib/site';

export default function LocationsIndex() {
  return (
    <div className="bg-canvas text-fg">
      <SEO
        title="Locations: Serving Businesses Across India and Worldwide"
        description={`Qevnaro works remotely with businesses in ${CITIES.map((c) => c.name).join(', ')}, and in the US, UAE, UK, Australia and Canada.`}
        path="/locations"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Qevnaro locations',
          itemListElement: CITIES.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, url: `${site.url}/locations/${c.slug}` })),
        }}
      />
      <PageHero
        crumbs={[{ label: 'Locations' }]}
        eyebrow="Where we work"
        title="Remote-first team, clients everywhere."
        accent="everywhere."
        lead="We work remotely with businesses across India's major cities and serve clients across five international markets."
        actions={<Button to="/contact">Talk to us</Button>}
      />

      <section className="section-y border-b border-line bg-canvas">
        <div className="container-x">
          <SectionHead eyebrow="India" title="Cities we serve across India" accent="India" />
          <ul className="mt-10 grid gap-x-10 border-t border-line-strong sm:grid-cols-2 lg:grid-cols-3">
            {CITIES.map((c, i) => (
              <Reveal as="li" key={c.slug} delay={(i % 3) * 0.04} className="h-full border-b border-line">
                  <Link to={`/locations/${c.slug}`} className="group block py-6">
                    <span className="flex items-center justify-between">
                      <span className="t-h3 text-fg">{c.name}</span>
                      <ArrowUpRight className="h-4 w-4 text-fg-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-blue" />
                    </span>
                    <span className="mt-2 block text-[13px] leading-snug text-fg-muted">{c.sectors.slice(0, 3).map((s) => SECTOR_LABEL[s]).join(' · ')}</span>
                  </Link>
                </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-y border-b border-line bg-surface">
        <div className="container-x">
          <SectionHead eyebrow="Global" title="Outside India" />
          <ul className="mt-10 flex flex-wrap gap-3">
            {COUNTRIES.map((c) => (
              <li key={c.slug}>
                <Link to={`/global/${c.slug}`} className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-canvas px-5 py-2.5 text-[15px] text-fg transition-colors hover:border-fg">
                  {c.name} <ArrowUpRight className="h-3.5 w-3.5 text-fg-muted" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCTA />
    </div>
  );
}
