import { useEffect, useState, type ReactNode } from "react";
import { getBlueprint } from "../services/blueprintService";
import type { BlueprintGraphType } from "../types/blueprintType";
import { BlueprintContext } from "./BlueprintContext";

const tenantId = import.meta.env.VITE_TENANT_ID;
const blueprintId = import.meta.env.VITE_BLUEPRINT_ID;

type BlueprintProviderProps = {
  children: ReactNode;
};

export const BlueprintProvider = ({ children }: BlueprintProviderProps) => {
  const [blueprint, setBlueprint] = useState<BlueprintGraphType>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [fieldMappings, setFieldMappings] = useState<
    Record<string, Record<string, string>>
  >({});

  const setFieldMapping = (
    fieldKey: string,
    sourcePath: string,
    selectedNodeId?: string,
  ) => {
    if (!selectedNodeId) return;

    setFieldMappings((prev) => ({
      ...prev,
      [selectedNodeId]: {
        ...(prev[selectedNodeId] || {}),
        [fieldKey]: sourcePath,
      },
    }));
  };

  const clearMapping = (fieldKey: string, selectedNodeId?: string) => {
    if (!selectedNodeId) return;
    setFieldMappings((prev) => {
      const newMappings = { ...prev };
      if (newMappings[selectedNodeId]) {
        delete newMappings[selectedNodeId][fieldKey];
      }
      return newMappings;
    });
  };

  const fetchBlueprints = async () => {
    try {
      setLoading(true);
      const response = await getBlueprint({ tenantId, blueprintId });
      setBlueprint(response.data);
      setError(null);
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlueprints();
  }, []);

  return (
    <BlueprintContext.Provider
      value={{
        blueprint,
        loading,
        error,
        setFieldMapping,
        clearMapping,
        fieldMappings,
      }}
    >
      {children}
    </BlueprintContext.Provider>
  );
};
