import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  guardrailAutomatedReasoningInputTextReferenceSchema,
  type GuardrailAutomatedReasoningInputTextReference,
} from "./guardrail-automated-reasoning-input-text-reference.js";
import {
  guardrailAutomatedReasoningStatementSchema,
  type GuardrailAutomatedReasoningStatement,
} from "./guardrail-automated-reasoning-statement.js";

export type GuardrailAutomatedReasoningTranslation = {
  /** The logical statements that serve as the foundation or assumptions for the claims. */
  premises?: GuardrailAutomatedReasoningStatement[];
  /** The logical statements that are being validated against the premises and policy rules. */
  claims?: GuardrailAutomatedReasoningStatement[];
  /**
   * References to portions of the original input text that correspond to the premises but could not
   * be fully translated.
   */
  untranslatedPremises?: GuardrailAutomatedReasoningInputTextReference[];
  /**
   * References to portions of the original input text that correspond to the claims but could not
   * be fully translated.
   */
  untranslatedClaims?: GuardrailAutomatedReasoningInputTextReference[];
  /**
   * A confidence score between 0 and 1 indicating how certain the system is about the logical
   * translation.
   */
  confidence?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailAutomatedReasoningTranslationSchema: Schema<GuardrailAutomatedReasoningTranslation> =
  s.object<GuardrailAutomatedReasoningTranslation>(
    {
      premises: s.optional(s.array(s.lazy(() => guardrailAutomatedReasoningStatementSchema))),
      claims: s.optional(s.array(s.lazy(() => guardrailAutomatedReasoningStatementSchema))),
      untranslatedPremises: s.optional(
        s.array(s.lazy(() => guardrailAutomatedReasoningInputTextReferenceSchema)),
      ),
      untranslatedClaims: s.optional(
        s.array(s.lazy(() => guardrailAutomatedReasoningInputTextReferenceSchema)),
      ),
      confidence: s.optional(s.float64()),
    },
    { additionalProperties: s.json() },
  );
