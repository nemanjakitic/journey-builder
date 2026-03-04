import { describe, it, expect } from "vitest";
import { render, screen } from "@/test/test-utils";
import App from "./App";
import { mockBlueprint } from "@/test/mockData";

describe("App", () => {
  it("should renders without crashing", () => {
    render(<App />, {
      blueprintContextValue: {
        blueprint: mockBlueprint,
      },
    });

    expect(screen.getByText("Form A")).toBeInTheDocument();
  });

  it("should renders NodeTable as main content", () => {
    render(<App />, {
      blueprintContextValue: {
        blueprint: mockBlueprint,
      },
    });

    expect(screen.getByText("Form D")).toBeInTheDocument();
    expect(screen.getByText("Form F")).toBeInTheDocument();
  });
});
