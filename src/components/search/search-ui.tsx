"use client";

import Link from "next/link";
import { ReactNode, useEffect, useRef, useState } from "react";
import {
  Badge,
  Pagination,
  TextInput,
  VerticalEmptyState,
} from "@/components/ui/pds-re-export";
import { RESULTS_PER_PAGE, useSearch } from "./search-provider";

/**
 * AddSearch marks the matches with <em>. Parse its HTML into an inert document
 * and rebuild it as React text and <em>, so no tag or entity is handled with
 * a regular expression and none of its markup is injected into the page.
 */
export const renderHighlight = (highlight: string): ReactNode => {
  const doc = new DOMParser().parseFromString(highlight, "text/html");
  const nodes: ReactNode[] = [];

  const walk = (parent: Node, inMatch: boolean) => {
    parent.childNodes.forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const text = child.textContent ?? "";
        if (!text) return;
        nodes.push(
          inMatch ? (
            <em key={nodes.length}>{text}</em>
          ) : (
            <span key={nodes.length}>{text}</span>
          ),
        );
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        const element = child as Element;
        // Text inside a script or style is code, not content.
        if (element.tagName === "SCRIPT" || element.tagName === "STYLE") return;
        walk(element, inMatch || element.tagName === "EM");
      }
    });
  };

  walk(doc.body, false);
  return nodes;
};

/** The page heading, the result count and the search box. */
export const SearchHeader = () => {
  const { query, status, hits, totalHits, setQuery } = useSearch();
  const [value, setValue] = useState(query);
  const [shownQuery, setShownQuery] = useState(query);
  const [sentQuery, setSentQuery] = useState(query);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const latestSetQuery = useRef(setQuery);

  useEffect(() => {
    latestSetQuery.current = setQuery;
  });
  useEffect(() => () => clearTimeout(timer.current), []);

  // Follow the URL when it changes under the box (the back button, a link with
  // a term), but not for the change the box itself just made: the URL then only
  // trails what the reader typed.
  if (query !== shownQuery) {
    setShownQuery(query);
    if (query !== sentQuery) {
      setSentQuery(query);
      setValue(query);
    }
  }

  const send = (next: string) => {
    setSentQuery(next.trim());
    latestSetQuery.current(next);
  };

  const change = (next: string) => {
    setValue(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => send(next), 500);
  };

  let message = "Enter a search term to find pages in the documentation";
  if (status === "loading") message = "Searching…";
  if (status === "error")
    message = "Something went wrong with the search. Please try again.";
  if (status === "done") {
    message =
      hits.length === 0
        ? `No results for “${query}”`
        : `${hits.length} result${hits.length === 1 ? "" : "s"} for “${query}”${
            hits.length < totalHits
              ? ` (the ${hits.length} best of ${totalHits} matches)`
              : ""
          }`;
  }

  return (
    <>
      <h1 className="pan-docs-page-header__title">Search results</h1>
      <p className="pan-docs-page-header__lede" role="status" aria-live="polite">
        {message}
      </p>
      <form
        className="pan-docs-page-search"
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          clearTimeout(timer.current);
          send(value);
        }}
      >
        <TextInput
          id="search-results-query"
          type="search"
          label="Search Pantheon documentation"
          showLabel={false}
          value={value}
          hasClearButton
          onClear={() => change("")}
          onChange={(event) => change(event.target.value)}
        />
      </form>
    </>
  );
};

/** The matches on this page and the pagination, or the no results state. */
export const SearchResultsList = () => {
  const { status, hits, pageHits, page, setPage } = useSearch();

  if (status !== "done") return null;

  return (
    <div className="pan-docs-list-page pan-docs-search-page">
      {hits.length === 0 ? (
        <VerticalEmptyState
          className="pan-docs-no-results"
          heading="Try a different search"
          headingLevel="h2"
          illustration="noResults"
          message="Check the spelling, or try fewer or more general words."
        />
      ) : (
        <div className="pan-docs-search-results">
          <ol className="pan-docs-results">
            {pageHits.map((hit) => (
              <li key={hit.id}>
                <div className="pan-docs-result__heading">
                  <h2 className="pan-docs-result__title">
                    {hit.isInternal ? (
                      <Link href={hit.href}>{hit.title}</Link>
                    ) : (
                      <a href={hit.href}>{hit.title}</a>
                    )}
                  </h2>
                  <Badge color="silver-muted" label={hit.contentType} size="s" />
                </div>
                {hit.highlight && <p>{renderHighlight(hit.highlight)}</p>}
              </li>
            ))}
          </ol>
          {hits.length > RESULTS_PER_PAGE && (
            <Pagination
              currentPage={page}
              totalItemCount={hits.length}
              itemsPerPage={RESULTS_PER_PAGE}
              headingText="Search results pages"
              onPageChange={setPage}
            />
          )}
        </div>
      )}
    </div>
  );
};
