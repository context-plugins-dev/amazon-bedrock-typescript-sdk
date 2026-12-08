import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ErrorBlock = {
  /** A human-readable error message describing what went wrong during content processing. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorBlockSchema: Schema<ErrorBlock> = s.object<ErrorBlock>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
