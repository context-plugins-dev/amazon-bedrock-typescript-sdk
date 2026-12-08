import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutomatedReasoningPolicyDeleteTypeMutation = {
  /** The name of the custom type to delete. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyDeleteTypeMutationSchema: Schema<AutomatedReasoningPolicyDeleteTypeMutation> =
  s.object<AutomatedReasoningPolicyDeleteTypeMutation>(
    {
      name: s.string(),
    },
    { additionalProperties: s.json() },
  );
