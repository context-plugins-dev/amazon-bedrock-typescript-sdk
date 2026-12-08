import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RawResponse = {
  /** The foundation model's raw output content. */
  content?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rawResponseSchema: Schema<RawResponse> = s.object<RawResponse>(
  {
    content: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
