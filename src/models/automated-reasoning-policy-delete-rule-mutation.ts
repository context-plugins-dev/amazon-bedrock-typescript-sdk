import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutomatedReasoningPolicyDeleteRuleMutation = {
  /** The unique identifier of the rule to delete. */
  id: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyDeleteRuleMutationSchema: Schema<AutomatedReasoningPolicyDeleteRuleMutation> =
  s.object<AutomatedReasoningPolicyDeleteRuleMutation>(
    {
      id: s.string(),
    },
    { additionalProperties: s.json() },
  );
