import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import PageDescription from "@/components/shared/PageDescription";

const defaultText = "This page is under construction.";

describe("PageDescription", () => {
  it("shows the default text when given no children", () => {
    render(<PageDescription />);

    expect(screen.getByText(defaultText)).toBeInTheDocument();
  });

  it("shows its children instead of the default text", () => {
    render(<PageDescription>Manage your team.</PageDescription>);

    expect(screen.getByText("Manage your team.")).toBeInTheDocument();
    expect(screen.queryByText(defaultText)).not.toBeInTheDocument();
  });
});
