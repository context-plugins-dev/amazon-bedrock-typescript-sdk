import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  categoryGuardrailChecksPromptAttackResultEntrySchema,
  type CategoryGuardrailChecksPromptAttackResultEntry,
} from "./category-guardrail-checks-prompt-attack-result-entry.js";

export type GuardrailChecksPromptAttackResultEntry = {
  /** The prompt attack category that was evaluated. */
  category: CategoryGuardrailChecksPromptAttackResultEntry;
  /**
   * The severity score for the category, ranging from 0.0 to 1.0. Higher values indicate greater
   * severity.
   */
  severityScore: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailChecksPromptAttackResultEntrySchema: Schema<GuardrailChecksPromptAttackResultEntry> =
  s.object<GuardrailChecksPromptAttackResultEntry>(
    {
      category: categoryGuardrailChecksPromptAttackResultEntrySchema,
      severityScore: s.float64(),
    },
    { additionalProperties: s.json() },
  );
