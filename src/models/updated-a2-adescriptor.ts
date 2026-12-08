import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentcoreControlA2ADescriptorSchema,
  type BedrockAgentcoreControlA2ADescriptor,
} from "./bedrock-agentcore-control-a2-adescriptor.js";

export type UpdatedA2ADescriptor = {
  optionalValue?: BedrockAgentcoreControlA2ADescriptor;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatedA2ADescriptorSchema: Schema<UpdatedA2ADescriptor> = s.object<UpdatedA2ADescriptor>(
  {
    optionalValue: s.optional(s.lazy(() => bedrockAgentcoreControlA2ADescriptorSchema)),
  },
  { additionalProperties: s.json() },
);
