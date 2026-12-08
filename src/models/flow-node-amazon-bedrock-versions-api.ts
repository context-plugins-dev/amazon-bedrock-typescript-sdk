import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowNodeConfigurationSchema, type FlowNodeConfiguration } from "./flow-node-configuration.js";
import { flowNodeInputSchema, type FlowNodeInput } from "./flow-node-input.js";
import { flowNodeOutputSchema, type FlowNodeOutput } from "./flow-node-output.js";
import { typeFlowNodeSchema, type TypeFlowNode } from "./type-flow-node.js";

export type FlowNodeAmazonBedrockVersionsApi = {
  /** A name for the node. */
  name: string;
  /**
   * The type of node. This value must match the name of the key that you provide in the
   * configuration you provide in the FlowNodeConfiguration field.
   */
  type: TypeFlowNode;
  /** Exactly one member is set. */
  configuration?: FlowNodeConfiguration;
  /** An array of objects, each of which contains information about an input into the node. */
  inputs?: FlowNodeInput[];
  /** A list of objects, each of which contains information about an output from the node. */
  outputs?: FlowNodeOutput[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowNodeAmazonBedrockVersionsApiSchema: Schema<FlowNodeAmazonBedrockVersionsApi> =
  s.object<FlowNodeAmazonBedrockVersionsApi>(
    {
      name: s.string(),
      type: typeFlowNodeSchema,
      configuration: s.optional(s.lazy(() => flowNodeConfigurationSchema)),
      inputs: s.optional(s.array(s.lazy(() => flowNodeInputSchema))),
      outputs: s.optional(s.array(s.lazy(() => flowNodeOutputSchema))),
    },
    { additionalProperties: s.json() },
  );
