import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningPolicyAnnotatedLineSchema,
  type AutomatedReasoningPolicyAnnotatedLine,
} from "./automated-reasoning-policy-annotated-line.js";

/** Exactly one member is set. */
export type AutomatedReasoningPolicyAnnotatedContent = {
  line?: AutomatedReasoningPolicyAnnotatedLine;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyAnnotatedContentSchema: Schema<AutomatedReasoningPolicyAnnotatedContent> =
  s.object<AutomatedReasoningPolicyAnnotatedContent>(
    {
      line: s.optional(s.lazy(() => automatedReasoningPolicyAnnotatedLineSchema)),
    },
    { additionalProperties: s.json() },
  );
