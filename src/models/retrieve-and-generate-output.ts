import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RetrieveAndGenerateOutput = {
  /** The response generated from querying the knowledge base. */
  text: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retrieveAndGenerateOutputSchema: Schema<RetrieveAndGenerateOutput> =
  s.object<RetrieveAndGenerateOutput>(
    {
      text: s.string(),
    },
    { additionalProperties: s.json() },
  );
