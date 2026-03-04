import { describe, it, expect } from "vitest";
import { render, screen } from "@/test/test-utils";
import { NodeTable } from "./NodeTable";
import { mockBlueprint } from "@/test/mockData";

describe("NodeTable", () => {
  it("should show loading spinner when loading", () => {
    render(<NodeTable />, {
      blueprintContextValue: {
        loading: true,
        blueprint: undefined,
      },
    });

    expect(screen.getByRole("progressbar")).toBeInTheDocument();
  });

  it("should show error", () => {
    render(<NodeTable />, {
      blueprintContextValue: {
        error: new Error("Failed to load"),
        loading: false,
        blueprint: undefined,
      },
    });

    expect(screen.getByText("Failed to load")).toBeInTheDocument();
  });

  it("should render table", () => {
    render(<NodeTable />, {
      blueprintContextValue: {
        loading: false,
        blueprint: mockBlueprint,
      },
    });

    expect(screen.getByText("Form A")).toBeInTheDocument();
    expect(screen.getByText("Form F")).toBeInTheDocument();
    expect(screen.getByText("Form D")).toBeInTheDocument();
  });
});
