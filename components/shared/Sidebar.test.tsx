import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import Sidebar from "@/components/shared/Sidebar";

const mockUsePathname = vi.fn();

vi.mock("next/navigation", () => ({
  usePathname: () => mockUsePathname(),
}));

const expectedLinks = [
  { name: "Dashboard", href: "/dashboard" },
  { name: "Metrics", href: "/metrics" },
  { name: "Inventory", href: "/inventory" },
  { name: "Procurement", href: "/procurement" },
  { name: "Staff", href: "/staff" },
  { name: "Loyalty", href: "/loyalty" },
];

function renderAt(pathname: string) {
  mockUsePathname.mockReturnValue(pathname);
  render(<Sidebar />);
  return screen.getByRole("navigation", { name: "Main navigation" });
}

describe("Sidebar", () => {
  beforeEach(() => {
    mockUsePathname.mockReset();
  });

  it("renders the main navigation landmark", () => {
    expect(renderAt("/dashboard")).toBeInTheDocument();
  });

  it("renders every nav link in order with its href", () => {
    const nav = renderAt("/dashboard");
    const links = within(nav).getAllByRole("link");

    expect(links).toHaveLength(expectedLinks.length);
    links.forEach((link, index) => {
      expect(link).toHaveAccessibleName(expectedLinks[index].name);
      expect(link).toHaveAttribute("href", expectedLinks[index].href);
    });
  });

  it("marks only the link for the current route as the current page", () => {
    const nav = renderAt("/staff");

    expect(within(nav).getByRole("link", { name: "Staff" })).toHaveAttribute(
      "aria-current",
      "page"
    );
    within(nav)
      .getAllByRole("link")
      .filter((link) => link.textContent !== "Staff")
      .forEach((link) => expect(link).not.toHaveAttribute("aria-current"));
  });

  it("marks no link as current on a route that isn't in the nav", () => {
    const nav = renderAt("/");

    within(nav)
      .getAllByRole("link")
      .forEach((link) => expect(link).not.toHaveAttribute("aria-current"));
  });

  it("renders the Plenty logo", () => {
    const nav = renderAt("/dashboard");

    expect(within(nav).getByRole("img", { name: "Plenty" })).toBeInTheDocument();
  });
});
