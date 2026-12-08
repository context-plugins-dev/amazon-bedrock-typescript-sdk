import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TextContentDoc = {
  /** The text of the content. */
  data: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const textContentDocSchema: Schema<TextContentDoc> = s.object<TextContentDoc>(
  {
    data: s.string(),
  },
  { additionalProperties: s.json() },
);
