"use client";

// A client component: the links are next/link elements, which a server
// component can't pass to the PDS client components.
import Link from "next/link";
import { NavbarSearch } from "@/components/header/navbar-search";
import { ButtonLink, Illustration } from "@/components/ui/pds-re-export";

type HeroLink = { text: string; url: string };

/**
 * The home page hero: the docs illustration, then the title, lede, actions and
 * the site search with a few popular pages. The illustration drops when the
 * hero is too narrow for two columns.
 */
export const HomeHero = ({
  title,
  lede,
  guide,
  popular,
}: {
  title: string;
  lede: string;
  guide: HeroLink;
  popular: HeroLink[];
}) => (
  <section className="pan-docs-hero pan-docs-hero--split pan-docs-hero--reversed">
    <div className="pds-container pds-container--wide pan-docs-home__container pan-docs-hero__inner">
      <div className="pan-docs-hero__text">
        <h1 className="pan-docs-hero__title">{title}</h1>
        <p className="pan-docs-hero__lede">
          {/* One sentence per line. */}
          {lede.split(/(?<=[.?!])\s+/).map((sentence) => (
            <span key={sentence}>{sentence}</span>
          ))}
        </p>
        <div className="pan-docs-hero__actions">
          <ButtonLink
            linkContent={<Link href={guide.url}>{guide.text}</Link>}
            size="m"
            variant="primary"
          />
          <ButtonLink
            linkContent={<Link href="/release-notes">What’s new</Link>}
            size="m"
            variant="secondary"
          />
        </div>
        <div className="pan-docs-hero__find">
          <NavbarSearch placement="hero" />
          <p className="pan-docs-hero__popular pds-link-content">
            <span className="pan-docs-muted">Popular:</span>
            {popular.map((link) => (
              <Link key={link.url} href={link.url}>
                {link.text}
              </Link>
            ))}
          </p>
        </div>
      </div>
      <div className="pan-docs-hero__art">
        <Illustration name="docs" width="100%" />
      </div>
    </div>
  </section>
);
