import { cleanup, render, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import App from "../App";

vi.mock("../lib/analytics", () => ({ trackPageView: vi.fn() }));
vi.mock("../pages/DomainTransfer", () => ({ default: () => null }));
vi.mock("../components/ScrollToTop", () => ({ default: () => null }));

afterEach(cleanup);

describe("temporary homepage-only access", () => {
  it.each([
    "/about", "/embroidery", "/groups", "/brands", "/brands/barco",
    "/blog", "/blog/how-embroidery-makes-uniforms-look-professional-lakewood-nj",
    "/smith-warren-badges", "/new-customer-discount", "/news",
    "/news/old-article", "/tag/news", "/tag/pumpkins", "/tag/other",
    "/unknown-page", "/blog?search=scrubs#article",
  ])("redirects %s to the homepage", async (path) => {
    window.history.replaceState({}, "", path);
    render(<App />);
    await waitFor(() => expect(window.location.pathname).toBe("/"));
    expect(window.location.search).toBe("");
    expect(window.location.hash).toBe("");
  });

  it("keeps the homepage accessible", () => {
    window.history.replaceState({}, "", "/");
    render(<App />);
    expect(window.location.pathname).toBe("/");
  });
});