import { describe, it, expect, vi } from "vitest";
import { render, screen, userEvent } from "@/test/test-utils";
import { PrefillFormField } from "./PrefillFormField";

describe("PrefillFormField", () => {
  const props = {
    selectedNodeId: "form-bad163fd-09bd-4710-ad80-245f31b797d5",
    fieldName: "email",
    setIsOpen: vi.fn(),
  };

  it("should render filed name with no mapped value", () => {
    render(<PrefillFormField {...props} />);
    expect(screen.getByRole("button")).toBeInTheDocument();
  });

  it("should render field name with mapped value", () => {
    render(<PrefillFormField {...props} mappedValue="Form A.email" />);
    expect(screen.getByRole("button", { name: "Form A.email" }));
  });

  it("should clear mapped value", async () => {
    const clearMappingMock = vi.fn();

    render(<PrefillFormField {...props} mappedValue="Form A.email" />, {
      blueprintContextValue: {
        clearMapping: clearMappingMock,
      },
    });

    await userEvent.setup().click(screen.getByTestId("ClearIcon"));

    expect(clearMappingMock).toHaveBeenCalledWith(
      "email",
      "form-bad163fd-09bd-4710-ad80-245f31b797d5",
    );
  });
});
