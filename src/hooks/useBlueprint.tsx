import { useContext } from "react";
import { BlueprintContext } from "../context/BlueprintContext";

export const useBlueprints = () => {
  const context = useContext(BlueprintContext);
  if (context === undefined) {
    throw new Error('useBlueprints must be used within a BlueprintProvider');
  }
  return context;
};