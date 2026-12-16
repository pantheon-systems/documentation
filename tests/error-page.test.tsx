/// <reference types="vitest-fetch-mock/types" />
import { describe, it, expect, beforeEach, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { ErrorPage } from "@/components/error-page";

// The error page only mounts when rendering fails, so render it here to make
// sure it still works. The shell around it is not what's under test.
vi.mock("next/navigation", () => ({ usePathname: () => "/broken" }));
vi.mock("@/components/footer", () => ({ Footer: () => <footer /> }));
vi.mock("@/components/header/site-header", () => ({
  default: () => <header />,
}));

beforeEach(() => {
  fetchMock.resetMocks();
});

describe("ErrorPage", () => {
  it("offers to try again and a link to support", () => {
    const reset = vi.fn();
    render(<ErrorPage error={new Error("boom")} reset={reset} />);

    expect(
      screen.getByRole("heading", { name: "Something went wrong on our end" })
    ).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(reset).toHaveBeenCalled();
    expect(
      screen.getByRole("link", { name: "Contact support" }).getAttribute("href")
    ).toBe("https://pantheon.io/support");
  });

  it("leaves out the header and footer when bare", () => {
    const { container } = render(
      <ErrorPage bare error={new Error("boom")} reset={() => {}} />
    );
    expect(container.querySelector("header, footer")).toBeNull();
    expect(screen.getByRole("button", { name: "Try again" })).toBeTruthy();
  });

  it("logs the error", () => {
    render(<ErrorPage error={new Error("boom")} reset={() => {}} />);
    expect(fetchMock).toHaveBeenCalledWith(
      "/api/utils/logs",
      expect.objectContaining({ method: "POST" })
    );
  });
});
