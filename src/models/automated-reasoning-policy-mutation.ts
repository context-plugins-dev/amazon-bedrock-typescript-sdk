import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningPolicyAddRuleMutationSchema,
  type AutomatedReasoningPolicyAddRuleMutation,
} from "./automated-reasoning-policy-add-rule-mutation.js";
import {
  automatedReasoningPolicyAddTypeMutationSchema,
  type AutomatedReasoningPolicyAddTypeMutation,
} from "./automated-reasoning-policy-add-type-mutation.js";
import {
  automatedReasoningPolicyAddVariableMutationSchema,
  type AutomatedReasoningPolicyAddVariableMutation,
} from "./automated-reasoning-policy-add-variable-mutation.js";
import {
  automatedReasoningPolicyDeleteRuleMutationSchema,
  type AutomatedReasoningPolicyDeleteRuleMutation,
} from "./automated-reasoning-policy-delete-rule-mutation.js";
import {
  automatedReasoningPolicyDeleteTypeMutationSchema,
  type AutomatedReasoningPolicyDeleteTypeMutation,
} from "./automated-reasoning-policy-delete-type-mutation.js";
import {
  automatedReasoningPolicyDeleteVariableMutationSchema,
  type AutomatedReasoningPolicyDeleteVariableMutation,
} from "./automated-reasoning-policy-delete-variable-mutation.js";
import {
  automatedReasoningPolicyUpdateRuleMutationSchema,
  type AutomatedReasoningPolicyUpdateRuleMutation,
} from "./automated-reasoning-policy-update-rule-mutation.js";
import {
  automatedReasoningPolicyUpdateTypeMutationSchema,
  type AutomatedReasoningPolicyUpdateTypeMutation,
} from "./automated-reasoning-policy-update-type-mutation.js";
import {
  automatedReasoningPolicyUpdateVariableMutationSchema,
  type AutomatedReasoningPolicyUpdateVariableMutation,
} from "./automated-reasoning-policy-update-variable-mutation.js";

/** Exactly one member is set. */
export type AutomatedReasoningPolicyMutation = {
  addType?: AutomatedReasoningPolicyAddTypeMutation;
  updateType?: AutomatedReasoningPolicyUpdateTypeMutation;
  deleteType?: AutomatedReasoningPolicyDeleteTypeMutation;
  addVariable?: AutomatedReasoningPolicyAddVariableMutation;
  updateVariable?: AutomatedReasoningPolicyUpdateVariableMutation;
  deleteVariable?: AutomatedReasoningPolicyDeleteVariableMutation;
  addRule?: AutomatedReasoningPolicyAddRuleMutation;
  updateRule?: AutomatedReasoningPolicyUpdateRuleMutation;
  deleteRule?: AutomatedReasoningPolicyDeleteRuleMutation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyMutationSchema: Schema<AutomatedReasoningPolicyMutation> =
  s.object<AutomatedReasoningPolicyMutation>(
    {
      addType: s.optional(s.lazy(() => automatedReasoningPolicyAddTypeMutationSchema)),
      updateType: s.optional(s.lazy(() => automatedReasoningPolicyUpdateTypeMutationSchema)),
      deleteType: s.optional(s.lazy(() => automatedReasoningPolicyDeleteTypeMutationSchema)),
      addVariable: s.optional(s.lazy(() => automatedReasoningPolicyAddVariableMutationSchema)),
      updateVariable: s.optional(s.lazy(() => automatedReasoningPolicyUpdateVariableMutationSchema)),
      deleteVariable: s.optional(s.lazy(() => automatedReasoningPolicyDeleteVariableMutationSchema)),
      addRule: s.optional(s.lazy(() => automatedReasoningPolicyAddRuleMutationSchema)),
      updateRule: s.optional(s.lazy(() => automatedReasoningPolicyUpdateRuleMutationSchema)),
      deleteRule: s.optional(s.lazy(() => automatedReasoningPolicyDeleteRuleMutationSchema)),
    },
    { additionalProperties: s.json() },
  );
