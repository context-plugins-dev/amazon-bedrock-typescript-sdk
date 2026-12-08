import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningPolicyDefinitionTypeSchema,
  type AutomatedReasoningPolicyDefinitionType,
} from "./automated-reasoning-policy-definition-type.js";

export type AutomatedReasoningPolicyAddTypeMutation = {
  type: AutomatedReasoningPolicyDefinitionType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyAddTypeMutationSchema: Schema<AutomatedReasoningPolicyAddTypeMutation> =
  s.object<AutomatedReasoningPolicyAddTypeMutation>(
    {
      type: automatedReasoningPolicyDefinitionTypeSchema,
    },
    { additionalProperties: s.json() },
  );
