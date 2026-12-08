import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metadataValueSchema, type MetadataValue } from "./metadata-value.js";

/** Exactly one member is set. */
export type RightExpression = {
  /** Exactly one member is set. */
  metadataValue?: MetadataValue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rightExpressionSchema: Schema<RightExpression> = s.object<RightExpression>(
  {
    metadataValue: s.optional(s.lazy(() => metadataValueSchema)),
  },
  { additionalProperties: s.json() },
);
