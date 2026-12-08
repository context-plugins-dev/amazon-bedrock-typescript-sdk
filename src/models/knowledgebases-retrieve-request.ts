import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentRuntimeKnowledgeBaseRetrievalConfigurationSchema,
  type BedrockAgentRuntimeKnowledgeBaseRetrievalConfiguration,
} from "./bedrock-agent-runtime-knowledge-base-retrieval-configuration.js";
import { guardrailConfigurationSchema, type GuardrailConfiguration } from "./guardrail-configuration.js";
import { knowledgeBaseQuerySchema, type KnowledgeBaseQuery } from "./knowledge-base-query.js";
import { userContextSchema, type UserContext } from "./user-context.js";

export type KnowledgebasesRetrieveRequest = {
  retrievalQuery: KnowledgeBaseQuery;
  retrievalConfiguration?: BedrockAgentRuntimeKnowledgeBaseRetrievalConfiguration;
  guardrailConfiguration?: GuardrailConfiguration;
  /**
   * If there are more results than can fit in the response, the response returns a nextToken. Use
   * this token in the nextToken field of another request to retrieve the next batch of results.
   */
  nextToken?: string;
  userContext?: UserContext;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const knowledgebasesRetrieveRequestSchema: Schema<KnowledgebasesRetrieveRequest> =
  s.object<KnowledgebasesRetrieveRequest>(
    {
      retrievalQuery: knowledgeBaseQuerySchema,
      retrievalConfiguration: s.optional(
        s.lazy(() => bedrockAgentRuntimeKnowledgeBaseRetrievalConfigurationSchema),
      ),
      guardrailConfiguration: s.optional(s.lazy(() => guardrailConfigurationSchema)),
      nextToken: s.optional(s.string()),
      userContext: s.optional(s.lazy(() => userContextSchema)),
    },
    { additionalProperties: s.json() },
  );
