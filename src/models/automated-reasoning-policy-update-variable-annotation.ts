import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutomatedReasoningPolicyUpdateVariableAnnotation = {
  /** The current name of the variable to update. */
  name: string;
  /**
   * The new name for the variable, if you want to rename it. If not provided, the name remains
   * unchanged.
   */
  newName?: string;
  /** The new description for the variable, replacing the previous description. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyUpdateVariableAnnotationSchema: Schema<AutomatedReasoningPolicyUpdateVariableAnnotation> =
  s.object<AutomatedReasoningPolicyUpdateVariableAnnotation>(
    {
      name: s.string(),
      newName: s.optional(s.string()),
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
