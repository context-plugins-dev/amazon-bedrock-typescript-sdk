import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutomatedReasoningPolicyDeleteVariableAnnotation = {
  /**
   * The name of the variable to delete from the policy. The variable must not be referenced by any
   * rules.
   */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyDeleteVariableAnnotationSchema: Schema<AutomatedReasoningPolicyDeleteVariableAnnotation> =
  s.object<AutomatedReasoningPolicyDeleteVariableAnnotation>(
    {
      name: s.string(),
    },
    { additionalProperties: s.json() },
  );
