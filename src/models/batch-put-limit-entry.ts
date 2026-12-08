import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { limitEntrySchema, type LimitEntry } from "./limit-entry.js";

export type BatchPutLimitEntry = {
  /**
   * The unique identifier of the rate limit. If provided, the service uses it for upsert matching
   * against existing rate limits.
   */
  rateLimitId?: string;
  /**
   * An optional human-readable description for this rate limit. If not provided, the rate limit is
   * created without a description.
   */
  description?: string;
  /** The ordered list of dimension key names that define the scope of this rate limit. */
  dimensionKeys: string[];
  /** The list of rule entries that map dimension values to rate configurations. */
  entries: LimitEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchPutLimitEntrySchema: Schema<BatchPutLimitEntry> = s.object<BatchPutLimitEntry>(
  {
    rateLimitId: s.optional(s.string()),
    description: s.optional(s.string()),
    dimensionKeys: s.array(s.string()),
    entries: s.array(s.lazy(() => limitEntrySchema)),
  },
  { additionalProperties: s.json() },
);
