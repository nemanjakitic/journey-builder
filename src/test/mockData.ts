import type {
  BlueprintGraphType,
  BlueprintNode,
  BlueprintForm,
} from "@/types/blueprintType";

export const mockForms: BlueprintForm[] = [
  {
    id: "f_01jk7ap2r3ewf9gx6a9r09gzjv",
    name: "test form",
    description: "test",
    is_reusable: false,
    field_schema: {
      type: "object",
      properties: {
        button: {
          avantos_type: "button",
          title: "Button",
          type: "object"
        },
        dynamic_checkbox_group: {
          avantos_type: "checkbox-group",
          items: {
            enum: [
              "foo",
              "bar",
              "foobar"
            ],
            type: "string"
          },
          type: "array",
          uniqueItems: true
        },
        dynamic_object: {
          avantos_type: "object-enum",
          enum: null,
          title: "Dynamic Object",
          type: "object"
        }
      },
      required: []
    },
    ui_schema: {
      type: "VerticalLayout",
      elements: [
        {
          type: "Control",
          scope: "#/properties/dynamic_checkbox_group",
          label: "Dynamic Checkbox Group"
        },
        {
          type: "Button",
          scope: "#/properties/button",
          label: "Button"
        },
        {
          type: "Control",
          scope: "#/properties/dynamic_object",
          label: "Dynamic Object"
        }
      ]
    },
    dynamic_field_config: {
      button: {
        selector_field: "title",
        payload_fields: {
          userId: {
            type: "form_field",
            value: "id"
          }
        },
        endpoint_id: "te_01jk7ap2r0ewfbrfd53sx46hd2"
      },
      dynamic_checkbox_group: {
        selector_field: "title",
        payload_fields: {
          userId: {
            type: "form_field",
            value: "id"
          }
        },
        endpoint_id: "te_01jk7ap2r0ewfbrfd53sx46hd2"
      },
      dynamic_object: {
        selector_field: "title",
        payload_fields: {
          userId: {
            type: "form_field",
            value: "id"
          }
        },
        endpoint_id: "te_01jk7ap2r0ewfbrfd53sx46hd2"
      }
    }
  },
  {
    id: "f_01jk7awbhqewgbkbgk8rjm7bv7",
    name: "test form",
    description: "test",
    is_reusable: false,
    field_schema: {
      type: "object",
      properties: {
        button: {
          avantos_type: "button",
          title: "Button",
          type: "object"
        },
        dynamic_checkbox_group: {
          avantos_type: "checkbox-group",
          items: {
            enum: [
              "foo",
              "bar",
              "foobar"
            ],
            type: "string"
          },
          type: "array",
          uniqueItems: true
        },
        dynamic_object: {
          avantos_type: "object-enum",
          enum: [],
          title: "Dynamic Object",
          type: "object"
        },
      },
      required: []
    },
    ui_schema: {
      type: "VerticalLayout",
      elements: [
        {
          type: "Control",
          scope: "#/properties/dynamic_checkbox_group",
          label: "Dynamic Checkbox Group"
        },
        {
          type: "Button",
          scope: "#/properties/button",
          label: "Button"
        },
        {
          type: "Control",
          scope: "#/properties/dynamic_object",
          label: "Dynamic Object"
        }
      ]
    },
    dynamic_field_config: {
      button: {
        selector_field: "title",
        payload_fields: {
          userId: {
            type: "form_field",
            value: "id"
          }
        },
        endpoint_id: "te_01jk7awbhmewgbmj7rd1cmra9c"
      },
      dynamic_checkbox_group: {
        selector_field: "title",
        payload_fields: {
          userId: {
            type: "form_field",
            value: "id"
          }
        },
        endpoint_id: "te_01jk7awbhmewgbmj7rd1cmra9c"
      },
      dynamic_object: {
        selector_field: "title",
        payload_fields: {
          userId: {
            type: "form_field",
            value: "id"
          }
        },
        endpoint_id: "te_01jk7awbhmewgbmj7rd1cmra9c"
      }
    }
  },
  {
    id: "f_01jk7aygnqewh8gt8549beb1yc",
    name: "test form",
    description: "test",
    is_reusable: false,
    field_schema: {
      type: "object",
      properties: {
        button: {
          avantos_type: "button",
          title: "Button",
          type: "object"
        },
        dynamic_checkbox_group: {
          avantos_type: "checkbox-group",
          items: {
            enum: [
              "foo",
              "bar",
              "foobar"
            ],
            type: "string"
          },
          type: "array",
          uniqueItems: true
        },
        dynamic_object: {
          avantos_type: "object-enum",
          enum: [
            {
              title: "Foo"
            }
          ],
          title: "Dynamic Object",
          type: "object"
        }
      },
      required: []
    },
    ui_schema: {
      type: "VerticalLayout",
      elements: [
        {
          type: "Button",
          scope: "#/properties/button",
          label: "Button"
        },
        {
          type: "Control",
          scope: "#/properties/dynamic_object",
          label: "Dynamic Object"
        },
        {
          type: "Control",
          scope: "#/properties/id",
          label: "ID"
        }
      ]
    },
    dynamic_field_config: {
      button: {
        selector_field: "title",
        payload_fields: {
          userId: {
            type: "form_field",
            value: "id"
          }
        },
        endpoint_id: "te_01jk7aygnkewhbk7th8nbnff4f"
      },
      dynamic_checkbox_group: {
        selector_field: "title",
        payload_fields: {
          userId: {
            type: "form_field",
            value: "id"
          }
        },
        endpoint_id: "te_01jk7aygnkewhbk7th8nbnff4f"
      },
      dynamic_object: {
        selector_field: "title",
        payload_fields: {
          userId: {
            type: "form_field",
            value: "id"
          }
        },
        endpoint_id: "te_01jk7aygnkewhbk7th8nbnff4f"
      }
    }
  }
];

export const mockNodes: BlueprintNode[] = [
  {
    id: "form-bad163fd-09bd-4710-ad80-245f31b797d5",
    type: "form",
    position: {
      x: 1437,
      y: 264
    },
    data: {
      id: "bp_c_01jka1e3jwewhb2177h7901c5j",
      component_key: "form-bad163fd-09bd-4710-ad80-245f31b797d5",
      component_type: "form",
      component_id: "f_01jk7ap2r3ewf9gx6a9r09gzjv",
      name: "Form F",
      prerequisites: [
        "form-e15d42df-c7c0-4819-9391-53730e6d47b3"
      ],
      permitted_roles: [],
      input_mapping: {},
      sla_duration: {
        number: 0,
        unit: "minutes"
      },
      approval_required: false,
      approval_roles: []
    }
  },
  {
    id: "form-0f58384c-4966-4ce6-9ec2-40b96d61f745",
    type: "form",
    position: {
      x: 1093.4015147514929,
      y: 155.2205909169969
    },
    data: {
      id: "bp_c_01jka1e3jzewhb9eqfq08rk90b",
      component_key: "form-0f58384c-4966-4ce6-9ec2-40b96d61f745",
      component_type: "form",
      component_id: "f_01jk7ap2r3ewf9gx6a9r09gzjv",
      name: "Form D",
      prerequisites: [
        "form-a4750667-d774-40fb-9b0a-44f8539ff6c4"
      ],
      permitted_roles: [],
      input_mapping: {},
      sla_duration: {
        number: 0,
        unit: "minutes"
      },
      approval_required: false,
      approval_roles: []
    }
  },
  {
    id: "form-47c61d17-62b0-4c42-8ca2-0eff641c9d88",
    type: "form",
    position: {
      x: 494,
      y: 269
    },
    data: {
      id: "bp_c_01jka1e3k0ewha8jbgeayz4cwp",
      component_key: "form-47c61d17-62b0-4c42-8ca2-0eff641c9d88",
      component_type: "form",
      component_id: "f_01jk7ap2r3ewf9gx6a9r09gzjv",
      name: "Form A",
      prerequisites: [],
      permitted_roles: [],
      input_mapping: {},
      sla_duration: {
        number: 0,
        unit: "minutes"
      },
      approval_required: false,
      approval_roles: []
    }
  },
];

export const mockBlueprint: BlueprintGraphType = {
  $schema: "http://localhost:9000/schemas/ActionBlueprintGraphDescription.json",
  id: "bp_01jk766tckfwx84xjcxazggzyc",
  tenantId: "1",
  name: "Onboard Customer 0",
  description: "Automated test action",
  category: "Category 4",
  nodes: mockNodes,
  edges: [
    {
      source: "form-bad163fd-09bd-4710-ad80-245f31b797d5",
      target: "form-0f58384c-4966-4ce6-9ec2-40b96d61f745",
    },
    {
      source: "form-bad163fd-09bd-4710-ad80-245f31b797d5",
      target: "form-47c61d17-62b0-4c42-8ca2-0eff641c9d88",
    },
  ],
  forms: mockForms,
  branches: [],
  triggers: [],
};

export const mockFieldMappings = {
  "form-47c61d17-62b0-4c42-8ca2-0eff641c9d88": {
    dynamic_object: "dynamic_object",
    button: "button",
  },
  "form-0f58384c-4966-4ce6-9ec2-40b96d61f745": {
    button: "button",
  },
};

export const createMockBlueprint = (
  overrides?: Partial<BlueprintGraphType>,
): BlueprintGraphType => {
  return {
    ...mockBlueprint,
    ...overrides,
  };
};

export const createMockNode = (
  overrides?: Partial<BlueprintNode>,
): BlueprintNode => {
  return {
    id: "mock-node",
    type: "form",
    position: { x: 0, y: 0 },
    data: {
      id: "mock-node",
      component_key: "mock",
      component_type: "form",
      component_id: "mock-form",
      name: "Mock Node",
      prerequisites: [],
      permitted_roles: [],
      input_mapping: {},
      sla_duration: { number: 0, unit: "minutes" },
      approval_required: false,
      approval_roles: [],
    },
    ...overrides,
  };
};

export const createMockForm = (
  overrides?: Partial<BlueprintForm>,
): BlueprintForm => {
  return {
    id: "mock-form",
    name: "Mock Form",
    description: "A mock form for testing",
    is_reusable: true,
    field_schema: {
      type: "object",
      properties: {
        testField: {
          avantos_type: "string",
          type: "string",
        },
      },
      required: [],
    },
    ui_schema: {
      type: "VerticalLayout",
      elements: [],
    },
    dynamic_field_config: {},
    ...overrides,
  };
};
