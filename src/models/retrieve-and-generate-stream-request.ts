import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentRuntimeRetrieveAndGenerateConfigurationSchema,
  type BedrockAgentRuntimeRetrieveAndGenerateConfiguration,
} from "./bedrock-agent-runtime-retrieve-and-generate-configuration.js";
import {
  retrieveAndGenerateInputSchema,
  type RetrieveAndGenerateInput,
} from "./retrieve-and-generate-input.js";
import {
  retrieveAndGenerateSessionConfigurationSchema,
  type RetrieveAndGenerateSessionConfiguration,
} from "./retrieve-and-generate-session-configuration.js";
import { userContextSchema, type UserContext } from "./user-context.js";

export type RetrieveAndGenerateStreamRequest = {
  /**
   * The unique identifier of the session. When you first make a RetrieveAndGenerate request, Amazon
   * Bedrock automatically generates this value. You must reuse this value for all subsequent
   * requests in the same conversational session. This value allows Amazon Bedrock to maintain
   * context and knowledge from previous interactions. You can't explicitly set the sessionId
   * yourself.
   */
  sessionId?: string;
  input: RetrieveAndGenerateInput;
  retrieveAndGenerateConfiguration?: BedrockAgentRuntimeRetrieveAndGenerateConfiguration;
  sessionConfiguration?: RetrieveAndGenerateSessionConfiguration;
  userContext?: UserContext;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retrieveAndGenerateStreamRequestSchema: Schema<RetrieveAndGenerateStreamRequest> =
  s.object<RetrieveAndGenerateStreamRequest>(
    {
      sessionId: s.optional(s.string()),
      input: retrieveAndGenerateInputSchema,
      retrieveAndGenerateConfiguration: s.optional(
        s.lazy(() => bedrockAgentRuntimeRetrieveAndGenerateConfigurationSchema),
      ),
      sessionConfiguration: s.optional(s.lazy(() => retrieveAndGenerateSessionConfigurationSchema)),
      userContext: s.optional(s.lazy(() => userContextSchema)),
    },
    { additionalProperties: s.json() },
  );
