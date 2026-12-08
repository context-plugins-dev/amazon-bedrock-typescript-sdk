import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type LeftExpression = {
  /** Key associated with the metadata in an event. */
  metadataKey?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const leftExpressionSchema: Schema<LeftExpression> = s.object<LeftExpression>(
  {
    metadataKey: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
