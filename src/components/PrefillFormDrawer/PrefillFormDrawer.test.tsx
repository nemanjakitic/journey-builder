import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@/test/test-utils";
import { mockBlueprint } from "@/test/mockData";
import { PrefillFormDrawer } from "./PrefillFormDrawer";

describe("PrefillFormDrawer", () => {
  const props = {
    open: true,
    setOpen: vi.fn(),
    selectedNodeId: "form-bad163fd-09bd-4710-ad80-245f31b797d5",
    fieldName: "test",
  };

  it("should render when open is true", () => {
    render(<PrefillFormDrawer {...props} />, {
      blueprintContextValue: {
        blueprint: mockBlueprint,
      },
    });

    expect(screen.getByPlaceholderText("Search")).toBeInTheDocument();
  });

  it("should show data sources", () => {
    render(<PrefillFormDrawer {...props} />, {
      blueprintContextValue: {
        blueprint: mockBlueprint,
      },
    });

    expect(screen.getByText("Action Properties")).toBeInTheDocument();
  });
});
