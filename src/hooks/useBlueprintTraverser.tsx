import { actionProperties } from "../constants/ActionProperties";
import { clientOrganizationProperties } from "../constants/ClientOrganizationProperties";
import type {
  AllDataSourcesResult,
  BlueprintForm,
  BlueprintNode,
} from "../types/blueprintType";
import { useBlueprints } from "./useBlueprint";

export const useBlueprintTraverser = () => {
  const { blueprint } = useBlueprints();

  const getNodesById = (): Map<string, BlueprintNode> | null => {
    if (!blueprint?.nodes?.length) return null;
    return new Map(
      blueprint.nodes.map((n: BlueprintNode) => [n.id, n] as const),
    );
  };

  const getGlobalData = (): BlueprintNode[] => {
    return [actionProperties, clientOrganizationProperties];
  };

  const getDirectPrerequisites = (selectedNodeId?: string): BlueprintNode[] => {
    const nodesById = getNodesById();
    if (!nodesById || !selectedNodeId) return [];

    const selectedNode = nodesById.get(selectedNodeId);
    const prerequisiteIds = selectedNode?.data.prerequisites ?? [];

    return prerequisiteIds
      .map((id) => nodesById.get(id))
      .filter((node): node is BlueprintNode => node !== undefined);
  };

  const getTransitivePrerequisites = (
    selectedNodeId?: string,
  ): BlueprintNode[] => {
    const nodesById = getNodesById();
    if (!nodesById || !selectedNodeId) return [];

    const selectedNode = nodesById.get(selectedNodeId);
    const directPrerequisites = new Set(selectedNode?.data.prerequisites ?? []);
    const stack = [...directPrerequisites];
    const visitedIds = new Set<string>();

    while (stack.length > 0) {
      const id = stack.pop();
      if (!id || visitedIds.has(id)) continue;

      visitedIds.add(id);
      const node = nodesById.get(id);
      if (node?.data.prerequisites?.length) {
        stack.push(...node.data.prerequisites);
      }
    }

    directPrerequisites.forEach((id) => visitedIds.delete(id));

    return Array.from(visitedIds)
      .map((id) => nodesById.get(id))
      .filter((node): node is BlueprintNode => node !== undefined);
  };

  const getAllDataSources = (selectedNodeId?: string): AllDataSourcesResult => {
    return {
      global: getGlobalData(),
      direct: getDirectPrerequisites(selectedNodeId),
      transitive: getTransitivePrerequisites(selectedNodeId),
    };
  };

  const getFieldsForForm = (selectedNodeId?: string): string[] => {
    if (!selectedNodeId || !blueprint) return [];

    const node = blueprint.nodes.find(
      (n: BlueprintNode) => n.id === selectedNodeId,
    );
    if (!node) return [];

    const form = blueprint.forms.find(
      (f: BlueprintForm) => f.id === node.data.component_id,
    );
    return form ? Object.keys(form.field_schema.properties) : [];
  };

  return {
    getDirectPrerequisites,
    getFieldsForForm,
    getGlobalData,
    getTransitivePrerequisites,
    getAllDataSources,
  };
};
