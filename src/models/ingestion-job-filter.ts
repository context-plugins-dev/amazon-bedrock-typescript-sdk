import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IngestionJobFilter = {
  /** The name of field or attribute to apply the filter. @default "STATUS" */
  attribute?: "STATUS";
  /** The operation to apply to the field or attribute. @default "EQ" */
  operator?: "EQ";
  /** A list of values that belong to the field or attribute. */
  values: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ingestionJobFilterSchema: Schema<IngestionJobFilter> = s.object<IngestionJobFilter>(
  {
    attribute: s.defaulted(s.literal("STATUS"), "STATUS"),
    operator: s.defaulted(s.literal("EQ"), "EQ"),
    values: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
