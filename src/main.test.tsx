import { describe, it, expect, vi, beforeEach } from "vitest";
import { StrictMode } from "react";

const { mockCreateRoot, mockRender } = vi.hoisted(() => {
  const mockRender = vi.fn();
  return {
    mockCreateRoot: vi.fn(() => ({ render: mockRender })),
    mockRender,
  };
});

vi.mock("react-dom/client", () => ({
  createRoot: mockCreateRoot,
}));

describe("main", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    document.body.innerHTML = '<div id="root"></div>';
  });

  it("should calls createRoot with the root element and renders the app tree", async () => {
    await import("./main");

    const rootEl = document.getElementById("root");
    expect(mockCreateRoot).toHaveBeenCalledTimes(1);
    expect(mockCreateRoot).toHaveBeenCalledWith(rootEl);
    expect(mockRender).toHaveBeenCalledTimes(1);

    const [renderedElement] = mockRender.mock.calls[0];
    expect(renderedElement.type).toBe(StrictMode);
    expect(renderedElement.props.children).toBeDefined();
  });
});
