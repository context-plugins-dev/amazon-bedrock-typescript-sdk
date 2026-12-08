import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PostProcessingParsedResponse = {
  /** The text returned by the parser. */
  text?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const postProcessingParsedResponseSchema: Schema<PostProcessingParsedResponse> =
  s.object<PostProcessingParsedResponse>(
    {
      text: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
