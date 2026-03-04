import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook } from "@testing-library/react";
import { useBlueprintTraverser } from "./useBlueprintTraverser";
import { useBlueprints } from "./useBlueprint";
import {
  mockBlueprint,
  createMockBlueprint,
  createMockNode,
} from "@/test/mockData";

vi.mock("./useBlueprint");

describe("useBlueprintTraverser", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  const mockBlueprintsReturn = (blueprint = mockBlueprint) => {
    vi.mocked(useBlueprints).mockReturnValue({
      blueprint,
      loading: false,
      error: null,
      fieldMappings: {},
      setFieldMapping: vi.fn(),
      clearMapping: vi.fn(),
    });
  };

  it("should return global data sources", () => {
    mockBlueprintsReturn();

    const { result } = renderHook(() => useBlueprintTraverser());
    const globalData = result.current.getGlobalData();

    expect(globalData).toHaveLength(2);
  });

  it("should return direct prerequisites for a node", () => {
    const customBlueprint = createMockBlueprint({
      nodes: [
        createMockNode({
          id: "node-1",
          data: {
            ...createMockNode().data,
            prerequisites: ["node-2"],
          },
        }),
        createMockNode({ id: "node-2" }),
      ],
    });

    mockBlueprintsReturn(customBlueprint);

    const { result } = renderHook(() => useBlueprintTraverser());
    const prerequisites = result.current.getDirectPrerequisites("node-1");

    expect(prerequisites).toHaveLength(1);
    expect(prerequisites[0].id).toBe("node-2");
  });

  it("should return empty array when node has no prerequisites", () => {
    mockBlueprintsReturn();

    const { result } = renderHook(() => useBlueprintTraverser());
    const prerequisites = result.current.getDirectPrerequisites(
      "form-47c61d17-62b0-4c42-8ca2-0eff641c9d88",
    );

    expect(prerequisites).toEqual([]);
  });

  it("should return all transitive prerequisites", () => {
    const customBlueprint = createMockBlueprint({
      nodes: [
        createMockNode({
          id: "form-0f58384c-4966-4ce6-9ec2-40b96d61f745",
          data: {
            ...createMockNode().data,
            prerequisites: ["form-a4750667-d774-40fb-9b0a-44f8539ff6c4"],
          },
        }),
        createMockNode({
          id: "form-a4750667-d774-40fb-9b0a-44f8539ff6c4",
          data: {
            ...createMockNode().data,
            prerequisites: ["form-47c61d17-62b0-4c42-8ca2-0eff641c9d88"],
          },
        }),
        createMockNode({ id: "form-47c61d17-62b0-4c42-8ca2-0eff641c9d88" }),
      ],
    });

    mockBlueprintsReturn(customBlueprint);

    const { result } = renderHook(() => useBlueprintTraverser());
    const prerequisites = result.current.getTransitivePrerequisites(
      "form-0f58384c-4966-4ce6-9ec2-40b96d61f745",
    );

    expect(prerequisites).toHaveLength(1);
    expect(prerequisites.map((n) => n.id)).toContain(
      "form-47c61d17-62b0-4c42-8ca2-0eff641c9d88",
    );
  });

  it("should return all data sources", () => {
    mockBlueprintsReturn();

    const { result } = renderHook(() => useBlueprintTraverser());
    const allData = result.current.getAllDataSources(
      "form-47c61d17-62b0-4c42-8ca2-0eff641c9d88",
    );

    expect(allData).toHaveProperty("global");
    expect(allData).toHaveProperty("direct");
    expect(allData).toHaveProperty("transitive");
    expect(allData.global).toHaveLength(2);
  });

  it("should return form fields for a valid node", () => {
    mockBlueprintsReturn();

    const { result } = renderHook(() => useBlueprintTraverser());
    const fields = result.current.getFieldsForForm(
      "form-47c61d17-62b0-4c42-8ca2-0eff641c9d88",
    );

    expect(fields).toContain("button");
    expect(fields).toContain("dynamic_checkbox_group");
    expect(fields).toContain("dynamic_object");
  });

  it("should return empty array when node not found", () => {
    mockBlueprintsReturn();

    const { result } = renderHook(() => useBlueprintTraverser());
    const fields = result.current.getFieldsForForm("non-existent-node");

    expect(fields).toEqual([]);
  });
});
