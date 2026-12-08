import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentcoreControlMemorySchema,
  type BedrockAgentcoreControlMemory,
} from "./bedrock-agentcore-control-memory.js";

export type CreateMemoryOutput = {
  memory?: BedrockAgentcoreControlMemory;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createMemoryOutputSchema: Schema<CreateMemoryOutput> = s.object<CreateMemoryOutput>(
  {
    memory: s.optional(s.lazy(() => bedrockAgentcoreControlMemorySchema)),
  },
  { additionalProperties: s.json() },
);
