import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutomatedReasoningPolicyDeleteTypeAnnotation = {
  /**
   * The name of the custom type to delete from the policy. The type must not be referenced by any
   * variables or rules.
   */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyDeleteTypeAnnotationSchema: Schema<AutomatedReasoningPolicyDeleteTypeAnnotation> =
  s.object<AutomatedReasoningPolicyDeleteTypeAnnotation>(
    {
      name: s.string(),
    },
    { additionalProperties: s.json() },
  );
