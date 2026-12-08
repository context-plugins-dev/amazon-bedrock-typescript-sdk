import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentcoreControlToolsDefinitionSchema,
  type BedrockAgentcoreControlToolsDefinition,
} from "./bedrock-agentcore-control-tools-definition.js";

export type UpdatedToolsDefinition = {
  optionalValue?: BedrockAgentcoreControlToolsDefinition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatedToolsDefinitionSchema: Schema<UpdatedToolsDefinition> = s.object<UpdatedToolsDefinition>(
  {
    optionalValue: s.optional(s.lazy(() => bedrockAgentcoreControlToolsDefinitionSchema)),
  },
  { additionalProperties: s.json() },
);
