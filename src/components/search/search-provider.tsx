"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  ReactNode,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

// The site search results page. AddSearch finds the matches; the paging is done
// here, over the first few hundred matches.

const ADDSEARCH_KEY = "a7b957b7a8f57f4cc544c54f289611c6";
const FETCH_SIZE = 100;
const MAX_FETCH_PAGES = 5;
export const RESULTS_PER_PAGE = 10;

type RawHit = {
  id: string;
  url: string;
  title: string;
  meta_description?: string;
  highlight?: string;
};

export type SearchHit = {
  id: string;
  /** An internal path, or the full URL for another site (P1 docs). */
  href: string;
  isInternal: boolean;
  title: string;
  /** Text with the matches wrapped in <em>, as AddSearch returns it. */
  highlight: string;
  contentType: string;
};

type Status = "idle" | "loading" | "done" | "error";

type SearchContextValue = {
  query: string;
  status: Status;
  /** Matches AddSearch reports, which can be more than were fetched. */
  totalHits: number;
  hits: SearchHit[];
  pageHits: SearchHit[];
  page: number;
  setQuery: (query: string) => void;
  setPage: (page: number) => void;
};

const SearchContext = createContext<SearchContextValue | null>(null);

export const useSearch = () => {
  const context = useContext(SearchContext);
  if (!context) throw new Error("useSearch must be used inside SearchProvider");
  return context;
};

const normalizePath = (path: string) =>
  path.length > 1 ? path.replace(/\/$/, "") : path;

const CONTENT_TYPES: [prefix: string, label: string][] = [
  ["/release-notes", "Release note"],
  ["/vulnerability-tracker", "Vulnerability"],
  ["/terminus/commands", "Terminus reference"],
];

const contentTypeFor = (url: URL) => {
  if (url.host === "docs.p1.pantheon.io") return "P1 docs";
  const path = normalizePath(url.pathname);
  const match = CONTENT_TYPES.find(
    ([prefix]) => path === prefix || path.startsWith(`${prefix}/`)
  );
  return match ? match[1] : "Guide";
};

export const toHit = (raw: RawHit): SearchHit => {
  const url = new URL(raw.url);
  const isInternal = url.host === "docs.pantheon.io";

  return {
    id: raw.id,
    // Another site's page links out as it is, but only over http(s): never a
    // javascript: or data: URL from the index.
    href: isInternal
      ? `${url.pathname}${url.hash}`
      : url.protocol === "https:" || url.protocol === "http:"
        ? url.href
        : "#",
    isInternal,
    title: raw.title,
    highlight:
      cleanHighlight(raw.highlight ?? "", raw.title) ||
      raw.meta_description ||
      "",
    contentType: contentTypeFor(url),
  };
};

// AddSearch's highlight starts with the page title, the site name and the
// search box's label, so cut that off to leave the text from the page itself.
export const cleanHighlight = (highlight: string, title: string) => {
  let text = highlight.replace(/^.*?\|\s*Pantheon Docs\s*/, "");
  text = text.replace(/^Search Pantheon Documentation\s*/, "");
  const plainTitle = title.trim();
  if (plainTitle && text.toLowerCase().startsWith(plainTitle.toLowerCase())) {
    text = text.slice(plainTitle.length).trim();
  }
  return text.trim();
};

const fetchPage = async (term: string, page: number) => {
  const response = await fetch(
    `https://api.addsearch.com/v1/search/${ADDSEARCH_KEY}?term=${encodeURIComponent(
      term
    )}&limit=${FETCH_SIZE}&page=${page}&sort=relevance`
  );
  if (!response.ok) throw new Error(`AddSearch responded ${response.status}`);
  return (await response.json()) as { total_hits: number; hits: RawHit[] };
};

export const SearchProvider = ({ children }: { children: ReactNode }) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const query = searchParams?.get("search")?.trim() ?? "";
  const page = Math.max(1, parseInt(searchParams?.get("page") ?? "1", 10) || 1);

  // What was fetched, and for which term. The status follows from comparing it
  // with the current term, so the effect below only sets state once a request
  // has finished.
  const [result, setResult] = useState<{
    query: string;
    hits: RawHit[];
    total: number;
  } | null>(null);
  const [failedQuery, setFailedQuery] = useState<string | null>(null);
  const status: Status = !query
    ? "idle"
    : result?.query === query
      ? "done"
      : failedQuery === query
        ? "error"
        : "loading";
  const raw = useMemo(
    () => (result?.query === query ? result.hits : []),
    [result, query]
  );
  const totalHits = result?.query === query ? result.total : 0;
  // Fetch the matches whenever the term changes (not for paging).
  useEffect(() => {
    if (!query) return;

    let cancelled = false;

    (async () => {
      try {
        const first = await fetchPage(query, 1);
        const pages = Math.min(
          MAX_FETCH_PAGES,
          Math.ceil(first.total_hits / FETCH_SIZE)
        );
        const rest = await Promise.all(
          Array.from({ length: Math.max(0, pages - 1) }, (_, i) =>
            fetchPage(query, i + 2)
          )
        );
        if (cancelled) return;
        setResult({
          query,
          hits: [first, ...rest].flatMap((page) => page.hits),
          total: first.total_hits,
        });
      } catch {
        if (!cancelled) setFailedQuery(query);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [query]);

  const hits = useMemo(() => raw.map(toHit), [raw]);

  const pageHits = useMemo(
    () => hits.slice((page - 1) * RESULTS_PER_PAGE, page * RESULTS_PER_PAGE),
    [hits, page]
  );

  const update = useCallback(
    (
      change: (params: URLSearchParams) => void,
      options?: { scroll?: boolean }
    ) => {
      const params = new URLSearchParams(searchParams?.toString() ?? "");
      change(params);
      const queryString = params.toString();
      router.push(queryString ? `${pathname}?${queryString}` : pathname, {
        scroll: options?.scroll ?? false,
      });
    },
    [router, pathname, searchParams]
  );

  const value: SearchContextValue = {
    query,
    status,
    totalHits,
    hits,
    pageHits,
    page,
    setQuery: (next) =>
      update((params) => {
        params.delete("page");
        if (next.trim()) params.set("search", next.trim());
        else params.delete("search");
      }),
    setPage: (next) =>
      update(
        (params) => {
          if (next > 1) params.set("page", String(next));
          else params.delete("page");
        },
        { scroll: true }
      ),
  };

  return (
    <SearchContext.Provider value={value}>{children}</SearchContext.Provider>
  );
};
