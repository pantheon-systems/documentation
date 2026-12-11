"use client";

import Script from "next/script";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useRef } from "react";
import { TextInput } from "@/components/ui/pds-re-export";
import AddSearchWidget from "@/components/common/addsearch";

// The site search field, in the Navbar's `search` slot or in the home hero. The
// AddSearch widget attaches its suggestions dropdown to the input through
// data-addsearch-id, so only one can be on a page; submitting goes to the search
// results page. `slot` is read by the Navbar, which places this component in
// its search slot.
export const NavbarSearch = ({
  placement = "header",
}: {
  slot?: string;
  placement?: "header" | "hero";
}) => {
  const isHero = placement === "hero";
  const label = isHero ? "Search Pantheon documentation" : "Search docs";
  const router = useRouter();
  const container = useRef<HTMLFormElement>(null);

  // "/" focuses the search, as the shortcut hint in the field says.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }
      const target = event.target as HTMLElement | null;
      if (
        target?.closest("input, textarea, select, [contenteditable='true']")
      ) {
        return;
      }
      const input = container.current?.querySelector("input");
      if (input) {
        event.preventDefault();
        input.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // AddSearch marks the item under the mouse the same way as the arrow-key
  // choice, so the page records which one is in use for the panel's styles.
  useEffect(() => {
    const root = document.documentElement;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        root.dataset.searchNav = "keyboard";
      }
    };
    const onPointerMove = () => delete root.dataset.searchNav;
    window.addEventListener("keydown", onKeyDown, true);
    window.addEventListener("pointermove", onPointerMove);
    return () => {
      window.removeEventListener("keydown", onKeyDown, true);
      window.removeEventListener("pointermove", onPointerMove);
      delete root.dataset.searchNav;
    };
  }, []);

  // AddSearch lines the panel up with the inner <input>. Re-align it to the
  // field's border: right edge to right edge in the header, the field's full
  // width in the hero. The gap is in addsearch.css.
  useEffect(() => {
    let panel: HTMLElement | null = null;
    let panelObserver: MutationObserver | undefined;

    const align = () => {
      const field = container.current?.querySelector<HTMLElement>(
        ".pds-text-input__input-wrapper",
      );
      // AddSearch pins the panel to the viewport edge on phones; keep that.
      if (!panel || !field || window.innerWidth <= 480) return;
      const rect = field.getBoundingClientRect();
      const left = isHero
        ? `${window.scrollX + rect.left}px`
        : `${Math.max(rect.right - panel.offsetWidth, 15)}px`;
      const top = `${window.scrollY + rect.bottom}px`;
      if (panel.style.left !== left) panel.style.left = left;
      if (panel.style.top !== top) panel.style.top = top;
      if (isHero) {
        const width = `${rect.width}px`;
        if (panel.style.width !== width) panel.style.width = width;
      }
    };

    const attach = () => {
      panel = document.getElementById("addsWg-results-search");
      if (!panel) return false;
      panelObserver = new MutationObserver(align);
      panelObserver.observe(panel, {
        attributes: true,
        attributeFilter: ["style", "class"],
      });
      align();
      return true;
    };

    // The widget script adds the panel to <body> after it loads.
    const bodyObserver = new MutationObserver(() => {
      if (attach()) bodyObserver.disconnect();
    });
    if (!attach()) {
      bodyObserver.observe(document.body, { childList: true });
    }
    window.addEventListener("resize", align);
    return () => {
      bodyObserver.disconnect();
      panelObserver?.disconnect();
      window.removeEventListener("resize", align);
    };
  }, [isHero]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const term = (
      event.currentTarget.elements.namedItem("search") as HTMLInputElement
    )?.value.trim();
    if (term) router.push(`/search?search=${encodeURIComponent(term)}`);
  };

  return (
    <form
      ref={container}
      role="search"
      onSubmit={submit}
      className={isHero ? "pan-docs-hero__search" : "pan-docs-header-search"}
    >
      <TextInput
        id="search"
        type="search"
        label={label}
        showLabel={false}
        placeholder={label}
        hasSearchShortcut
        size={isHero ? "m" : "s"}
        data-addsearch-id="search"
      />
      <Script id="addsearch-settings">
        {`
            window.addsearch_settings = {
              "search": {
                "placeholder": "${label}",
                "show_search_suggestions": true,
                "widget_size": "M",
                "results_box_opening_direction_v2": "${isHero ? "center" : "left"}",
                "layout_theme_name": "light",
                "default_sortby": "relevance",
                "display_date": false,
                "display_meta_description": false,
                "display_result_image": false,
                "link_target": "_self",
                "hide_logo": true,
                "direction": "ltr",
                "api_throttle_time": 2000,
                "automatic_filter_results_by_site_language": false,
                "analytics_enabled": true
              }
            }`}
      </Script>
      <AddSearchWidget />
    </form>
  );
};
