import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentRuntimeResponseStreamSchema,
  type BedrockAgentRuntimeResponseStream,
} from "./bedrock-agent-runtime-response-stream.js";

export type InvokeAgentResponse = {
  /** Exactly one member is set. */
  completion: BedrockAgentRuntimeResponseStream;
  /** The MIME type of the input data in the request. The default value is application/json. */
  contentType: string;
  /** The unique identifier of the session with the agent. */
  sessionId: string;
  /** The unique identifier of the agent memory. */
  memoryId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invokeAgentResponseSchema: Schema<InvokeAgentResponse> = s.object<InvokeAgentResponse>(
  {
    completion: bedrockAgentRuntimeResponseStreamSchema,
    contentType: s.string(),
    sessionId: s.string(),
    memoryId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
