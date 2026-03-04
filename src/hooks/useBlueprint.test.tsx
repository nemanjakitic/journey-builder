import { describe, it, expect, vi } from "vitest";
import { renderHook } from "@testing-library/react";
import { useBlueprints } from "./useBlueprint";
import { BlueprintContext } from "@/context/BlueprintContext";
import type { BlueprintContextType } from "@/types/blueprintType";
import { mockBlueprint } from "@/test/mockData";

const createWrapper = (value: BlueprintContextType) => {
  return function Wrapper({ children }: { children: React.ReactNode }) {
    return (
      <BlueprintContext.Provider value={value}>
        {children}
      </BlueprintContext.Provider>
    );
  };
};

describe("useBlueprints", () => {
  const defaultContextValue: BlueprintContextType = {
    blueprint: mockBlueprint,
    loading: false,
    error: null,
    fieldMappings: {},
    setFieldMapping: vi.fn(),
    clearMapping: vi.fn(),
  };

  it("should returns context when used within BlueprintProvider", () => {
    const { result } = renderHook(() => useBlueprints(), {
      wrapper: createWrapper(defaultContextValue),
    });

    expect(result.current.blueprint).toEqual(mockBlueprint);
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeNull();
    expect(result.current.fieldMappings).toEqual({});
    expect(result.current.setFieldMapping).toBe(
      defaultContextValue.setFieldMapping,
    );
    expect(result.current.clearMapping).toBe(defaultContextValue.clearMapping);
  });

  it("should throws when used outside BlueprintProvider", () => {
    expect(() => {
      renderHook(() => useBlueprints());
    }).toThrow("useBlueprints must be used within a BlueprintProvider");
  });
});
