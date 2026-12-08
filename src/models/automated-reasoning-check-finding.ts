import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningCheckImpossibleFindingSchema,
  type AutomatedReasoningCheckImpossibleFinding,
} from "./automated-reasoning-check-impossible-finding.js";
import {
  automatedReasoningCheckInvalidFindingSchema,
  type AutomatedReasoningCheckInvalidFinding,
} from "./automated-reasoning-check-invalid-finding.js";
import {
  automatedReasoningCheckSatisfiableFindingSchema,
  type AutomatedReasoningCheckSatisfiableFinding,
} from "./automated-reasoning-check-satisfiable-finding.js";
import {
  automatedReasoningCheckTranslationAmbiguousFindingSchema,
  type AutomatedReasoningCheckTranslationAmbiguousFinding,
} from "./automated-reasoning-check-translation-ambiguous-finding.js";
import {
  automatedReasoningCheckValidFindingSchema,
  type AutomatedReasoningCheckValidFinding,
} from "./automated-reasoning-check-valid-finding.js";

/** Exactly one member is set. */
export type AutomatedReasoningCheckFinding = {
  valid?: AutomatedReasoningCheckValidFinding;
  invalid?: AutomatedReasoningCheckInvalidFinding;
  satisfiable?: AutomatedReasoningCheckSatisfiableFinding;
  impossible?: AutomatedReasoningCheckImpossibleFinding;
  translationAmbiguous?: AutomatedReasoningCheckTranslationAmbiguousFinding;
  tooComplex?: Record<string, unknown>;
  noTranslations?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningCheckFindingSchema: Schema<AutomatedReasoningCheckFinding> =
  s.object<AutomatedReasoningCheckFinding>(
    {
      valid: s.optional(s.lazy(() => automatedReasoningCheckValidFindingSchema)),
      invalid: s.optional(s.lazy(() => automatedReasoningCheckInvalidFindingSchema)),
      satisfiable: s.optional(s.lazy(() => automatedReasoningCheckSatisfiableFindingSchema)),
      impossible: s.optional(s.lazy(() => automatedReasoningCheckImpossibleFindingSchema)),
      translationAmbiguous: s.optional(
        s.lazy(() => automatedReasoningCheckTranslationAmbiguousFindingSchema),
      ),
      tooComplex: s.optional(s.record(s.string(), s.unknown())),
      noTranslations: s.optional(s.record(s.string(), s.unknown())),
    },
    { additionalProperties: s.json() },
  );
