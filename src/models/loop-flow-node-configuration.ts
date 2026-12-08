import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowDefinitionSchema, type FlowDefinition } from "./flow-definition.js";

export type LoopFlowNodeConfiguration = {
  definition: FlowDefinition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loopFlowNodeConfigurationSchema: Schema<LoopFlowNodeConfiguration> =
  s.object<LoopFlowNodeConfiguration>(
    {
      definition: flowDefinitionSchema,
    },
    { additionalProperties: s.json() },
  );
