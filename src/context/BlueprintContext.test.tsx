import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  render,
  screen,
  waitFor,
  renderHook,
  act,
} from "@testing-library/react";
import { BlueprintProvider } from "./BlueprintContext.tsx";
import { useBlueprints } from "@/hooks/useBlueprint";
import { mockBlueprint } from "@/test/mockData";

const mockGetBlueprint = vi.fn();
vi.mock("@/services/blueprintService", () => ({
  getBlueprint: (...args: unknown[]) => mockGetBlueprint(...args),
}));

describe("BlueprintProvider", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockGetBlueprint.mockResolvedValue({ data: mockBlueprint });
  });

  it("shows loading then provides blueprint after fetch", async () => {
    const TestConsumer = () => {
      const { loading, blueprint } = useBlueprints();
      if (loading) return <span>Loading...</span>;
      return <span>Loaded: {blueprint?.name ?? "none"}</span>;
    };

    render(
      <BlueprintProvider>
        <TestConsumer />
      </BlueprintProvider>,
    );

    expect(screen.getByText("Loading...")).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText(/Loaded:/)).toBeInTheDocument();
    });
    expect(
      screen.getByText(`Loaded: ${mockBlueprint.name}`),
    ).toBeInTheDocument();
  });

  it("sets error when fetch fails", async () => {
    const fetchError = new Error("Network error");
    mockGetBlueprint.mockRejectedValueOnce(fetchError);

    const TestConsumer = () => {
      const { loading, error } = useBlueprints();
      if (loading) return <span>Loading...</span>;
      return <span>Error: {error?.message ?? "none"}</span>;
    };

    render(
      <BlueprintProvider>
        <TestConsumer />
      </BlueprintProvider>,
    );

    await waitFor(() => {
      expect(screen.getByText(/Error:/)).toBeInTheDocument();
    });
    expect(
      screen.getByText(`Error: ${fetchError.message}`),
    ).toBeInTheDocument();
  });

  it("setFieldMapping updates fieldMappings when selectedNodeId is provided", async () => {
    const { result } = renderHook(() => useBlueprints(), {
      wrapper: ({ children }) => (
        <BlueprintProvider>{children}</BlueprintProvider>
      ),
    });

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    act(() => {
      result.current.setFieldMapping("fieldKey", "sourcePath", "node-123");
    });

    expect(result.current.fieldMappings).toEqual({
      "node-123": { fieldKey: "sourcePath" },
    });
  });

  it("setFieldMapping does nothing when selectedNodeId is undefined", async () => {
    const { result } = renderHook(() => useBlueprints(), {
      wrapper: ({ children }) => (
        <BlueprintProvider>{children}</BlueprintProvider>
      ),
    });

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    act(() => {
      result.current.setFieldMapping("fieldKey", "sourcePath", undefined);
    });

    expect(result.current.fieldMappings).toEqual({});
  });

  it("clearMapping removes field when selectedNodeId is provided", async () => {
    const { result } = renderHook(() => useBlueprints(), {
      wrapper: ({ children }) => (
        <BlueprintProvider>{children}</BlueprintProvider>
      ),
    });

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    act(() => {
      result.current.setFieldMapping("fieldKey", "sourcePath", "node-123");
    });
    expect(result.current.fieldMappings["node-123"]).toEqual({
      fieldKey: "sourcePath",
    });

    act(() => {
      result.current.clearMapping("fieldKey", "node-123");
    });
    expect(result.current.fieldMappings["node-123"]).not.toHaveProperty(
      "fieldKey",
    );
  });

  it("clearMapping does nothing when selectedNodeId is undefined", async () => {
    const { result } = renderHook(() => useBlueprints(), {
      wrapper: ({ children }) => (
        <BlueprintProvider>{children}</BlueprintProvider>
      ),
    });

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    act(() => {
      result.current.setFieldMapping("fieldKey", "sourcePath", "node-123");
    });
    act(() => {
      result.current.clearMapping("fieldKey", undefined);
    });

    expect(result.current.fieldMappings["node-123"]).toEqual({
      fieldKey: "sourcePath",
    });
  });
});
