import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RetrieveAndGenerateOutputEvent = {
  /** A text response. */
  text: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retrieveAndGenerateOutputEventSchema: Schema<RetrieveAndGenerateOutputEvent> =
  s.object<RetrieveAndGenerateOutputEvent>(
    {
      text: s.string(),
    },
    { additionalProperties: s.json() },
  );
