import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  guardrailChecksPromptAttackResultEntrySchema,
  type GuardrailChecksPromptAttackResultEntry,
} from "./guardrail-checks-prompt-attack-result-entry.js";

export type GuardrailChecksPromptAttackResult = {
  /** The per-category prompt attack results. */
  results: GuardrailChecksPromptAttackResultEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailChecksPromptAttackResultSchema: Schema<GuardrailChecksPromptAttackResult> =
  s.object<GuardrailChecksPromptAttackResult>(
    {
      results: s.array(s.lazy(() => guardrailChecksPromptAttackResultEntrySchema)),
    },
    { additionalProperties: s.json() },
  );
