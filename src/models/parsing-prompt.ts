import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ParsingPrompt = {
  /** Instructions for interpreting the contents of a document. */
  parsingPromptText: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const parsingPromptSchema: Schema<ParsingPrompt> = s.object<ParsingPrompt>(
  {
    parsingPromptText: s.string(),
  },
  { additionalProperties: s.json() },
);
