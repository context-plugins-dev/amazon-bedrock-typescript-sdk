import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningPolicyStatementLocationSchema,
  type AutomatedReasoningPolicyStatementLocation,
} from "./automated-reasoning-policy-statement-location.js";

export type AutomatedReasoningPolicyAtomicStatement = {
  /** A unique identifier for this atomic statement within the fidelity report. */
  id: string;
  /** The actual text content of the atomic statement as extracted from the source document. */
  text: string;
  location: AutomatedReasoningPolicyStatementLocation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyAtomicStatementSchema: Schema<AutomatedReasoningPolicyAtomicStatement> =
  s.object<AutomatedReasoningPolicyAtomicStatement>(
    {
      id: s.string(),
      text: s.string(),
      location: automatedReasoningPolicyStatementLocationSchema,
    },
    { additionalProperties: s.json() },
  );
