import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  categoryGuardrailChecksContentFilterResultEntrySchema,
  type CategoryGuardrailChecksContentFilterResultEntry,
} from "./category-guardrail-checks-content-filter-result-entry.js";

export type GuardrailChecksContentFilterResultEntry = {
  /** The content filter category that was evaluated. */
  category: CategoryGuardrailChecksContentFilterResultEntry;
  /**
   * The severity score for the category, ranging from 0.0 to 1.0. Higher values indicate greater
   * severity.
   */
  severityScore: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailChecksContentFilterResultEntrySchema: Schema<GuardrailChecksContentFilterResultEntry> =
  s.object<GuardrailChecksContentFilterResultEntry>(
    {
      category: categoryGuardrailChecksContentFilterResultEntrySchema,
      severityScore: s.float64(),
    },
    { additionalProperties: s.json() },
  );
