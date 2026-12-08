import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type AgenticRetrieveMemoryMetadataFilterLeft = {
  /** The metadata key to filter on. */
  metadataKey?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agenticRetrieveMemoryMetadataFilterLeftSchema: Schema<AgenticRetrieveMemoryMetadataFilterLeft> =
  s.object<AgenticRetrieveMemoryMetadataFilterLeft>(
    {
      metadataKey: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
