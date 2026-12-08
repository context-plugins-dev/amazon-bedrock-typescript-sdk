import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentRuntimeCitationSchema,
  type BedrockAgentRuntimeCitation,
} from "./bedrock-agent-runtime-citation.js";
import { guardrailActionSchema, type GuardrailAction } from "./guardrail-action.js";
import {
  retrieveAndGenerateOutputSchema,
  type RetrieveAndGenerateOutput,
} from "./retrieve-and-generate-output.js";

export type RetrieveAndGenerateResponse = {
  /**
   * The unique identifier of the session. When you first make a RetrieveAndGenerate request, Amazon
   * Bedrock automatically generates this value. You must reuse this value for all subsequent
   * requests in the same conversational session. This value allows Amazon Bedrock to maintain
   * context and knowledge from previous interactions. You can't explicitly set the sessionId
   * yourself.
   */
  sessionId: string;
  output: RetrieveAndGenerateOutput;
  /**
   * A list of segments of the generated response that are based on sources in the knowledge base,
   * alongside information about the sources.
   */
  citations?: BedrockAgentRuntimeCitation[];
  /** Specifies if there is a guardrail intervention in the response. */
  guardrailAction?: GuardrailAction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retrieveAndGenerateResponseSchema: Schema<RetrieveAndGenerateResponse> =
  s.object<RetrieveAndGenerateResponse>(
    {
      sessionId: s.string(),
      output: retrieveAndGenerateOutputSchema,
      citations: s.optional(s.array(s.lazy(() => bedrockAgentRuntimeCitationSchema))),
      guardrailAction: s.optional(s.lazy(() => guardrailActionSchema)),
    },
    { additionalProperties: s.json() },
  );
