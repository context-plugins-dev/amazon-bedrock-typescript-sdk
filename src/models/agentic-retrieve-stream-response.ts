import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agenticRetrieveStreamResponseOutputSchema,
  type AgenticRetrieveStreamResponseOutput,
} from "./agentic-retrieve-stream-response-output.js";

export type AgenticRetrieveStreamResponse = {
  /** Exactly one member is set. */
  stream: AgenticRetrieveStreamResponseOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agenticRetrieveStreamResponseSchema: Schema<AgenticRetrieveStreamResponse> =
  s.object<AgenticRetrieveStreamResponse>(
    {
      stream: agenticRetrieveStreamResponseOutputSchema,
    },
    { additionalProperties: s.json() },
  );
