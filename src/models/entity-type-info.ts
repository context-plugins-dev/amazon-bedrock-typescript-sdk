import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EntityTypeInfo = {
  /** @default "VOCABULARY" */
  entityType?: "VOCABULARY";
  entityMetadata?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const entityTypeInfoSchema: Schema<EntityTypeInfo> = s.object<EntityTypeInfo>(
  {
    entityType: s.defaulted(s.literal("VOCABULARY"), "VOCABULARY"),
    entityMetadata: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
