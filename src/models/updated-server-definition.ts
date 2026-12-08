import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentcoreControlServerDefinitionSchema,
  type BedrockAgentcoreControlServerDefinition,
} from "./bedrock-agentcore-control-server-definition.js";

export type UpdatedServerDefinition = {
  optionalValue?: BedrockAgentcoreControlServerDefinition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatedServerDefinitionSchema: Schema<UpdatedServerDefinition> =
  s.object<UpdatedServerDefinition>(
    {
      optionalValue: s.optional(s.lazy(() => bedrockAgentcoreControlServerDefinitionSchema)),
    },
    { additionalProperties: s.json() },
  );
