import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { operatorMatchModelEntrySchema, type OperatorMatchModelEntry } from "./operator-match-model-entry.js";

export type MatchModelEntry = {
  /**
   * The model ID or pattern to match. With the StringLike operator, you can use * and ? as
   * wildcards, for example anthropic.claude-*.
   */
  value: string;
  /**
   * The operator to use when comparing the requested model to the value: StringEquals – Requires an
   * exact match. StringLike – Supports wildcard patterns using * and ?. This is the default.
   */
  operator?: OperatorMatchModelEntry;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const matchModelEntrySchema: Schema<MatchModelEntry> = s.object<MatchModelEntry>(
  {
    value: s.string(),
    operator: s.optional(s.lazy(() => operatorMatchModelEntrySchema)),
  },
  { additionalProperties: s.json() },
);
