import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningPolicyDefinitionVariableSchema,
  type AutomatedReasoningPolicyDefinitionVariable,
} from "./automated-reasoning-policy-definition-variable.js";

export type AutomatedReasoningPolicyUpdateVariableMutation = {
  variable: AutomatedReasoningPolicyDefinitionVariable;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyUpdateVariableMutationSchema: Schema<AutomatedReasoningPolicyUpdateVariableMutation> =
  s.object<AutomatedReasoningPolicyUpdateVariableMutation>(
    {
      variable: automatedReasoningPolicyDefinitionVariableSchema,
    },
    { additionalProperties: s.json() },
  );
