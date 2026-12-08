import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentcoreControlMemoryAmazonBedrockOperationsApiSchema,
  type BedrockAgentcoreControlMemoryAmazonBedrockOperationsApi,
} from "./bedrock-agentcore-control-memory-amazon-bedrock-operations-api.js";

export type UpdateMemoryOutput = {
  memory?: BedrockAgentcoreControlMemoryAmazonBedrockOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateMemoryOutputSchema: Schema<UpdateMemoryOutput> = s.object<UpdateMemoryOutput>(
  {
    memory: s.optional(s.lazy(() => bedrockAgentcoreControlMemoryAmazonBedrockOperationsApiSchema)),
  },
  { additionalProperties: s.json() },
);
