import { describe, it, expect, vi, beforeEach } from "vitest";
import { Routes } from "@/routes/route.constants";
import type { BlueprintGraphType } from "@/types/blueprintType";
import { mockBlueprint } from "@/test/mockData";

const { mockGet } = vi.hoisted(() => ({
  mockGet: vi.fn(),
}));

vi.mock("axios", () => ({
  default: {
    create: vi.fn(() => ({ get: mockGet })),
  },
}));

import { getBlueprint } from "./blueprintService";

describe("blueprintService", () => {
  beforeEach(() => {
    mockGet.mockClear();
  });

  it("calls API with correct endpoint for given tenantId and actionBlueprintId", async () => {
    const tenantId = "tenant-123";
    const blueprintId = "bp-456";
    const expectedPath = Routes.BLUEPRINT_ENDPOINT(tenantId, blueprintId);
    const mockResponse = { data: { id: "bp-456" } };
    mockGet.mockResolvedValue(mockResponse);

    const result = getBlueprint({ tenantId, blueprintId });

    await expect(result).resolves.toEqual(mockResponse);
    expect(mockGet).toHaveBeenCalledTimes(1);
    expect(mockGet).toHaveBeenCalledWith(expectedPath);
  });

  it("returns the axios response promise", async () => {
    const tenantId = "1";
    const blueprintId = "bp_01jk766tckfwx84xjcxazggzyc";
    const mockData = { id: blueprintId, nodes: [] };
    mockGet.mockResolvedValue({ data: mockData });

    const result = getBlueprint({ tenantId, blueprintId });

    const resolved = await result;
    expect(resolved.data).toEqual(mockData);
  });

  it("uses BLUEPRINT_ENDPOINT path format", () => {
    const tenantId = "t1";
    const blueprintId = "bp1";
    mockGet.mockResolvedValue({ data: {} });

    getBlueprint({ tenantId, blueprintId });

    const expectedPath = `/api/v1/${tenantId}/actions/blueprints/${blueprintId}/graph`;
    expect(mockGet).toHaveBeenCalledWith(expectedPath);
  });

  it("returns response in blueprint graph format (data with $schema, id, nodes, edges, forms)", async () => {
    mockGet.mockResolvedValue({ data: mockBlueprint });

    const result = getBlueprint({
      tenantId: mockBlueprint.tenantId,
      blueprintId: mockBlueprint.id,
    });

    const response = await result;
    const data = response.data as BlueprintGraphType;

    expect(data).toHaveProperty("$schema");
    expect(data).toHaveProperty("id");
    expect(data).toHaveProperty("tenantId");
    expect(data).toHaveProperty("name");
    expect(data).toHaveProperty("description");
    expect(data).toHaveProperty("category");
    expect(data).toHaveProperty("nodes");
    expect(data).toHaveProperty("edges");
    expect(data).toHaveProperty("forms");
    expect(data).toHaveProperty("branches");
    expect(data).toHaveProperty("triggers");

    expect(Array.isArray(data.nodes)).toBe(true);
    expect(Array.isArray(data.edges)).toBe(true);
    expect(Array.isArray(data.forms)).toBe(true);
    expect(data.id).toBe(mockBlueprint.id);
    expect(data.tenantId).toBe(mockBlueprint.tenantId);
  });
});
