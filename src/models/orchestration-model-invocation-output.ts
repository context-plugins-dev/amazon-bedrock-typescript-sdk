import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentRuntimeReasoningContentBlockSchema,
  type BedrockAgentRuntimeReasoningContentBlock,
} from "./bedrock-agent-runtime-reasoning-content-block.js";
import { metadataSchema, type Metadata } from "./metadata.js";
import { rawResponseSchema, type RawResponse } from "./raw-response.js";

export type OrchestrationModelInvocationOutput = {
  /** The unique identifier of the trace. */
  traceId?: string;
  rawResponse?: RawResponse;
  metadata?: Metadata;
  /** Exactly one member is set. */
  reasoningContent?: BedrockAgentRuntimeReasoningContentBlock;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const orchestrationModelInvocationOutputSchema: Schema<OrchestrationModelInvocationOutput> =
  s.object<OrchestrationModelInvocationOutput>(
    {
      traceId: s.optional(s.string()),
      rawResponse: s.optional(s.lazy(() => rawResponseSchema)),
      metadata: s.optional(s.lazy(() => metadataSchema)),
      reasoningContent: s.optional(s.lazy(() => bedrockAgentRuntimeReasoningContentBlockSchema)),
    },
    { additionalProperties: s.json() },
  );
