import { describe, it, expect } from "vitest";
import { render, screen } from "@/test/test-utils";
import { PrefillForm } from "./PrefillForm";
import { mockBlueprint, mockFieldMappings } from "@/test/mockData";

describe("PrefillForm", () => {
  it("should render fields for selected node", () => {
    render(
      <PrefillForm selectedNodeId="form-47c61d17-62b0-4c42-8ca2-0eff641c9d88" />,
      {
        blueprintContextValue: {
          blueprint: mockBlueprint,
        },
      },
    );

    expect(screen.getByRole("button", { name: "button" })).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "dynamic_checkbox_group" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "dynamic_object" }),
    ).toBeInTheDocument();
  });

  it("should show mapped values", () => {
    render(
      <PrefillForm selectedNodeId="form-47c61d17-62b0-4c42-8ca2-0eff641c9d88" />,
      {
        blueprintContextValue: {
          blueprint: mockBlueprint,
          fieldMappings: mockFieldMappings,
        },
      },
    );

    expect(
      screen.getByRole("button", { name: "dynamic_object" }),
    ).toBeInTheDocument();
  });
});
