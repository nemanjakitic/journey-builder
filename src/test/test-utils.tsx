import { BlueprintContext } from "@/context/BlueprintContext";
import type { BlueprintContextType } from "@/types/blueprintType";
import { render, type RenderOptions } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactElement, ReactNode } from "react";
import { vi } from "vitest";
import { mockBlueprint } from "./mockData";

const defaultBlueprintContextValue: BlueprintContextType = {
  blueprint: mockBlueprint,
  loading: false,
  error: null,
  fieldMappings: {},
  setFieldMapping: vi.fn(),
  clearMapping: vi.fn(),
};

interface CustomRenderOptions extends Omit<RenderOptions, "wrapper"> {
  blueprintContextValue?: Partial<BlueprintContextType>;
}

function customRender(ui: ReactElement, options?: CustomRenderOptions) {
  const { blueprintContextValue, ...renderOptions } = options || {};

  const mergedBlueprintValue: BlueprintContextType = {
    ...defaultBlueprintContextValue,
    ...blueprintContextValue,
  };

  function Wrapper({ children }: { children: ReactNode }) {
    return (
      <BlueprintContext.Provider value={mergedBlueprintValue}>
        {children}
      </BlueprintContext.Provider>
    );
  }

  return render(ui, { wrapper: Wrapper, ...renderOptions });
}

export {
  act,
  cleanup,
  fireEvent,
  renderHook,
  screen,
  waitFor,
  waitForElementToBeRemoved,
  within,
} from "@testing-library/react";

export { customRender as render, userEvent };
