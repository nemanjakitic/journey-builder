import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@/test/test-utils";
import { PrefillModal } from "./PrefillModal";
import { mockBlueprint } from "@/test/mockData";

describe("PrefillModal", () => {
  const props = {
    selectedNodeId: "form-47c61d17-62b0-4c42-8ca2-0eff641c9d88",
    onClose: vi.fn(),
  };

  it("should render modal when node is selected", () => {
    render(<PrefillModal {...props} />, {
      blueprintContextValue: {
        blueprint: mockBlueprint,
      },
    });

    expect(screen.getByText("Prefill:")).toBeInTheDocument();
  });

  it("should render selected node form fields", () => {
    render(<PrefillModal {...props} />, {
      blueprintContextValue: {
        blueprint: mockBlueprint,
      },
    });

    expect(screen.getByRole("button", { name: "button" })).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "dynamic_object" }),
    ).toBeInTheDocument();
  });
});
