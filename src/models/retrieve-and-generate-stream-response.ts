import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  retrieveAndGenerateStreamResponseOutputSchema,
  type RetrieveAndGenerateStreamResponseOutput,
} from "./retrieve-and-generate-stream-response-output.js";

export type RetrieveAndGenerateStreamResponse = {
  /** Exactly one member is set. */
  stream: RetrieveAndGenerateStreamResponseOutput;
  /** The session ID. */
  sessionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retrieveAndGenerateStreamResponseSchema: Schema<RetrieveAndGenerateStreamResponse> =
  s.object<RetrieveAndGenerateStreamResponse>(
    {
      stream: retrieveAndGenerateStreamResponseOutputSchema,
      sessionId: s.string(),
    },
    { additionalProperties: s.json() },
  );
