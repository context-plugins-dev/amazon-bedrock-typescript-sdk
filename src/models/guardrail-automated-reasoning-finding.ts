import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  guardrailAutomatedReasoningImpossibleFindingSchema,
  type GuardrailAutomatedReasoningImpossibleFinding,
} from "./guardrail-automated-reasoning-impossible-finding.js";
import {
  guardrailAutomatedReasoningInvalidFindingSchema,
  type GuardrailAutomatedReasoningInvalidFinding,
} from "./guardrail-automated-reasoning-invalid-finding.js";
import {
  guardrailAutomatedReasoningSatisfiableFindingSchema,
  type GuardrailAutomatedReasoningSatisfiableFinding,
} from "./guardrail-automated-reasoning-satisfiable-finding.js";
import {
  guardrailAutomatedReasoningTranslationAmbiguousFindingSchema,
  type GuardrailAutomatedReasoningTranslationAmbiguousFinding,
} from "./guardrail-automated-reasoning-translation-ambiguous-finding.js";
import {
  guardrailAutomatedReasoningValidFindingSchema,
  type GuardrailAutomatedReasoningValidFinding,
} from "./guardrail-automated-reasoning-valid-finding.js";

/** Exactly one member is set. */
export type GuardrailAutomatedReasoningFinding = {
  valid?: GuardrailAutomatedReasoningValidFinding;
  invalid?: GuardrailAutomatedReasoningInvalidFinding;
  satisfiable?: GuardrailAutomatedReasoningSatisfiableFinding;
  impossible?: GuardrailAutomatedReasoningImpossibleFinding;
  translationAmbiguous?: GuardrailAutomatedReasoningTranslationAmbiguousFinding;
  tooComplex?: Record<string, unknown>;
  noTranslations?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailAutomatedReasoningFindingSchema: Schema<GuardrailAutomatedReasoningFinding> =
  s.object<GuardrailAutomatedReasoningFinding>(
    {
      valid: s.optional(s.lazy(() => guardrailAutomatedReasoningValidFindingSchema)),
      invalid: s.optional(s.lazy(() => guardrailAutomatedReasoningInvalidFindingSchema)),
      satisfiable: s.optional(s.lazy(() => guardrailAutomatedReasoningSatisfiableFindingSchema)),
      impossible: s.optional(s.lazy(() => guardrailAutomatedReasoningImpossibleFindingSchema)),
      translationAmbiguous: s.optional(
        s.lazy(() => guardrailAutomatedReasoningTranslationAmbiguousFindingSchema),
      ),
      tooComplex: s.optional(s.record(s.string(), s.unknown())),
      noTranslations: s.optional(s.record(s.string(), s.unknown())),
    },
    { additionalProperties: s.json() },
  );
