import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningPolicyTypeValueAnnotationSchema,
  type AutomatedReasoningPolicyTypeValueAnnotation,
} from "./automated-reasoning-policy-type-value-annotation.js";

export type AutomatedReasoningPolicyUpdateTypeAnnotation = {
  /** The current name of the custom type to update. */
  name: string;
  /**
   * The new name for the custom type, if you want to rename it. If not provided, the name remains
   * unchanged.
   */
  newName?: string;
  /** The new description for the custom type, replacing the previous description. */
  description?: string;
  /**
   * The updated list of values for the custom type, which can include additions, modifications, or
   * removals.
   */
  values: AutomatedReasoningPolicyTypeValueAnnotation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyUpdateTypeAnnotationSchema: Schema<AutomatedReasoningPolicyUpdateTypeAnnotation> =
  s.object<AutomatedReasoningPolicyUpdateTypeAnnotation>(
    {
      name: s.string(),
      newName: s.optional(s.string()),
      description: s.optional(s.string()),
      values: s.array(s.lazy(() => automatedReasoningPolicyTypeValueAnnotationSchema)),
    },
    { additionalProperties: s.json() },
  );
