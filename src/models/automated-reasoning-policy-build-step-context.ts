import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningPolicyMutationSchema,
  type AutomatedReasoningPolicyMutation,
} from "./automated-reasoning-policy-mutation.js";

/** Exactly one member is set. */
export type AutomatedReasoningPolicyBuildStepContext = {
  planning?: Record<string, unknown>;
  /** Exactly one member is set. */
  mutation?: AutomatedReasoningPolicyMutation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyBuildStepContextSchema: Schema<AutomatedReasoningPolicyBuildStepContext> =
  s.object<AutomatedReasoningPolicyBuildStepContext>(
    {
      planning: s.optional(s.record(s.string(), s.unknown())),
      mutation: s.optional(s.lazy(() => automatedReasoningPolicyMutationSchema)),
    },
    { additionalProperties: s.json() },
  );
