import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type QueryGenerationInput = {
  /** The type of the query. @default "TEXT" */
  type?: "TEXT";
  /** The text of the query. */
  text: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queryGenerationInputSchema: Schema<QueryGenerationInput> = s.object<QueryGenerationInput>(
  {
    type: s.defaulted(s.literal("TEXT"), "TEXT"),
    text: s.string(),
  },
  { additionalProperties: s.json() },
);
