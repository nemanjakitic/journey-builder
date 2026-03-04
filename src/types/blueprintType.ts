export type BlueprintGraphType = {
  $schema: string
  id: string
  tenantId: string
  name: string
  description: string
  category: string
  nodes: BlueprintNode[]
  edges: BlueprintEdge[]
  forms: BlueprintForm[]
  branches: unknown[]
  triggers: unknown[]
}

export type BlueprintContextType = {
  blueprint: BlueprintGraphType | undefined;
  loading: boolean;
  error: Error | null;
  fieldMappings: Record<string, Record<string, string>>;
  setFieldMapping: (fieldKey: string, sourcePath: string, selectedNodeId?: string) => void;
  clearMapping: (fieldKey: string, selectedNodeId?: string) => void;
};

export type BlueprintNode = {
  id: string
  type: string
  position: Position
  data: BlueprintNodeData
}

export type Position = {
  x: number
  y: number
}

export type BlueprintNodeData = {
  id: string
  component_key: string
  component_type: string
  component_id: string
  name: string
  prerequisites: string[]
  permitted_roles: string[]
  input_mapping: Record<string, unknown>
  sla_duration: SLADuration
  approval_required: boolean
  approval_roles: string[]
}

export type SLADuration = {
  number: number;
  unit: string;
}

export type BlueprintEdge = {
  source: string
  target: string
}

export type BlueprintForm = {
  id: string
  name: string
  description: string
  is_reusable: boolean
  field_schema: FieldSchema
  ui_schema: UiSchema
  dynamic_field_config: Record<string, DynamicFieldConfig>
}

export type Property = {
  avantos_type: string
  title?: string
  type: string
  format?: string
  enum?: unknown[] | null
  items?: {
    enum: string[];
    type: string;
  };
  uniqueItems?: boolean
}

export type FieldSchema = {
  type: string
  properties: Record<string, Property>
  required: string[]
}

export type UiSchemaElement = {
  type: string
  scope: string
  label: string
  options?: Record<string, Option>
}

export type Option = {
  format: string
}

export type UiSchema = {
  type: string
  elements: UiSchemaElement[]
}

export type PayloadField = {
  type: string
  value: string
}

export type DynamicFieldConfig = {
  selector_field: string
  payload_fields: Record<string, PayloadField>
  endpoint_id: string
}

export type GetBlueprintType = {
  tenantId: string,
  blueprintId: string
}

export type AllDataSourcesResult = {
  global: BlueprintNode[];
  direct: BlueprintNode[];
  transitive: BlueprintNode[];
};

