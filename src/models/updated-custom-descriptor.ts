import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentcoreControlCustomDescriptorSchema,
  type BedrockAgentcoreControlCustomDescriptor,
} from "./bedrock-agentcore-control-custom-descriptor.js";

export type UpdatedCustomDescriptor = {
  optionalValue?: BedrockAgentcoreControlCustomDescriptor;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatedCustomDescriptorSchema: Schema<UpdatedCustomDescriptor> =
  s.object<UpdatedCustomDescriptor>(
    {
      optionalValue: s.optional(s.lazy(() => bedrockAgentcoreControlCustomDescriptorSchema)),
    },
    { additionalProperties: s.json() },
  );
