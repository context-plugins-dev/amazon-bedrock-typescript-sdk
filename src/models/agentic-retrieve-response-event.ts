import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AgenticRetrieveResponseEvent = {
  /** The generated text chunk. */
  text: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agenticRetrieveResponseEventSchema: Schema<AgenticRetrieveResponseEvent> =
  s.object<AgenticRetrieveResponseEvent>(
    {
      text: s.string(),
    },
    { additionalProperties: s.json() },
  );
