import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningPolicyAddTypeValueSchema,
  type AutomatedReasoningPolicyAddTypeValue,
} from "./automated-reasoning-policy-add-type-value.js";
import {
  automatedReasoningPolicyDeleteTypeValueSchema,
  type AutomatedReasoningPolicyDeleteTypeValue,
} from "./automated-reasoning-policy-delete-type-value.js";
import {
  automatedReasoningPolicyUpdateTypeValueSchema,
  type AutomatedReasoningPolicyUpdateTypeValue,
} from "./automated-reasoning-policy-update-type-value.js";

/** Exactly one member is set. */
export type AutomatedReasoningPolicyTypeValueAnnotation = {
  addTypeValue?: AutomatedReasoningPolicyAddTypeValue;
  updateTypeValue?: AutomatedReasoningPolicyUpdateTypeValue;
  deleteTypeValue?: AutomatedReasoningPolicyDeleteTypeValue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyTypeValueAnnotationSchema: Schema<AutomatedReasoningPolicyTypeValueAnnotation> =
  s.object<AutomatedReasoningPolicyTypeValueAnnotation>(
    {
      addTypeValue: s.optional(s.lazy(() => automatedReasoningPolicyAddTypeValueSchema)),
      updateTypeValue: s.optional(s.lazy(() => automatedReasoningPolicyUpdateTypeValueSchema)),
      deleteTypeValue: s.optional(s.lazy(() => automatedReasoningPolicyDeleteTypeValueSchema)),
    },
    { additionalProperties: s.json() },
  );
