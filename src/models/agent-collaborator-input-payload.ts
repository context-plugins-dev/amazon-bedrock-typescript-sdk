import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { returnControlResultsSchema, type ReturnControlResults } from "./return-control-results.js";
import {
  typeAmazonBedrockAgentsApiSchema,
  type TypeAmazonBedrockAgentsApi,
} from "./type-amazon-bedrock-agents-api.js";

export type AgentCollaboratorInputPayload = {
  /** The input type. */
  type?: TypeAmazonBedrockAgentsApi;
  /** Input text. */
  text?: string;
  returnControlResults?: ReturnControlResults;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentCollaboratorInputPayloadSchema: Schema<AgentCollaboratorInputPayload> =
  s.object<AgentCollaboratorInputPayload>(
    {
      type: s.optional(s.lazy(() => typeAmazonBedrockAgentsApiSchema)),
      text: s.optional(s.string()),
      returnControlResults: s.optional(s.lazy(() => returnControlResultsSchema)),
    },
    { additionalProperties: s.json() },
  );
