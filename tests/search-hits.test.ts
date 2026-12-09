import { describe, it, expect } from "vitest";
import { cleanHighlight, toHit } from "@/components/search/search-provider";

describe("cleanHighlight", () => {
  it("drops the title, site name and search box label AddSearch puts first", () => {
    expect(
      cleanHighlight(
        "Use the <em>Redis</em> CLI | Pantheon Docs Search Pantheon Documentation connect to the <em>Redis</em> server",
        "Use the Redis CLI"
      )
    ).toBe("connect to the <em>Redis</em> server");
  });
});

describe("toHit", () => {
  const base = {
    id: "1",
    title: "Use the Redis CLI",
    highlight: "x <em>y</em>",
  };
  const typeOf = (url: string) => toHit({ ...base, url }).contentType;

  it("turns a docs URL into an internal link", () => {
    expect(
      toHit({ ...base, url: "https://docs.pantheon.io/object-cache/cli" })
    ).toMatchObject({
      href: "/object-cache/cli",
      isInternal: true,
      contentType: "Guide",
    });
  });

  it("names the content type from the path", () => {
    expect(typeOf("https://docs.pantheon.io/release-notes/2019/05/x")).toBe(
      "Release note"
    );
    expect(typeOf("https://docs.pantheon.io/vulnerability-tracker/cve-1")).toBe(
      "Vulnerability"
    );
    expect(typeOf("https://docs.pantheon.io/terminus/commands/env-wake")).toBe(
      "Terminus reference"
    );
    expect(typeOf("https://docs.pantheon.io/release-notes-guide")).toBe(
      "Guide"
    );
  });

  it("keeps the P1 docs as an external link", () => {
    expect(
      toHit({ ...base, url: "https://docs.p1.pantheon.io/guide" })
    ).toMatchObject({
      isInternal: false,
      href: "https://docs.p1.pantheon.io/guide",
      contentType: "P1 docs",
    });
  });
});
