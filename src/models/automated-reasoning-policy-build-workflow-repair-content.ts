import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningPolicyAnnotationSchema,
  type AutomatedReasoningPolicyAnnotation,
} from "./automated-reasoning-policy-annotation.js";

export type AutomatedReasoningPolicyBuildWorkflowRepairContent = {
  /**
   * Specific annotations or modifications to apply during the policy repair process, such as rule
   * corrections or variable updates.
   */
  annotations: AutomatedReasoningPolicyAnnotation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyBuildWorkflowRepairContentSchema: Schema<AutomatedReasoningPolicyBuildWorkflowRepairContent> =
  s.object<AutomatedReasoningPolicyBuildWorkflowRepairContent>(
    {
      annotations: s.array(s.lazy(() => automatedReasoningPolicyAnnotationSchema)),
    },
    { additionalProperties: s.json() },
  );
