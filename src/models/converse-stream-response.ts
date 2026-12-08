import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { converseStreamOutputSchema, type ConverseStreamOutput } from "./converse-stream-output.js";

export type ConverseStreamResponse = {
  /** Exactly one member is set. */
  stream?: ConverseStreamOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const converseStreamResponseSchema: Schema<ConverseStreamResponse> = s.object<ConverseStreamResponse>(
  {
    stream: s.optional(s.lazy(() => converseStreamOutputSchema)),
  },
  { additionalProperties: s.json() },
);
