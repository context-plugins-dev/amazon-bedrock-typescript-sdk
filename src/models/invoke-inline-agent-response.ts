import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  inlineAgentResponseStreamSchema,
  type InlineAgentResponseStream,
} from "./inline-agent-response-stream.js";

export type InvokeInlineAgentResponse = {
  /** Exactly one member is set. */
  completion: InlineAgentResponseStream;
  /** The MIME type of the input data in the request. The default value is application/json. */
  contentType: string;
  /** The unique identifier of the session with the agent. */
  sessionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invokeInlineAgentResponseSchema: Schema<InvokeInlineAgentResponse> =
  s.object<InvokeInlineAgentResponse>(
    {
      completion: inlineAgentResponseStreamSchema,
      contentType: s.string(),
      sessionId: s.string(),
    },
    { additionalProperties: s.json() },
  );
