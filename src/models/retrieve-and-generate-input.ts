import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RetrieveAndGenerateInput = {
  /** The query made to the knowledge base, in characters. */
  text: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retrieveAndGenerateInputSchema: Schema<RetrieveAndGenerateInput> =
  s.object<RetrieveAndGenerateInput>(
    {
      text: s.string(),
    },
    { additionalProperties: s.json() },
  );
