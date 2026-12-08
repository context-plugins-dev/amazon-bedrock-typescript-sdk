import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowConnectionSchema, type FlowConnection } from "./flow-connection.js";
import { flowNodeSchema, type FlowNode } from "./flow-node.js";

export type FlowDefinition = {
  /** An array of node definitions in the flow. */
  nodes?: FlowNode[];
  /** An array of connection definitions in the flow. */
  connections?: FlowConnection[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowDefinitionSchema: Schema<FlowDefinition> = s.object<FlowDefinition>(
  {
    nodes: s.optional(s.array(s.lazy(() => flowNodeSchema))),
    connections: s.optional(s.array(s.lazy(() => flowConnectionSchema))),
  },
  { additionalProperties: s.json() },
);
