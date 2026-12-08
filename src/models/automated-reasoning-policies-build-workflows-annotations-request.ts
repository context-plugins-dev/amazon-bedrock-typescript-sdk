import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningPolicyAnnotationSchema,
  type AutomatedReasoningPolicyAnnotation,
} from "./automated-reasoning-policy-annotation.js";

export type AutomatedReasoningPoliciesBuildWorkflowsAnnotationsRequest = {
  /** The updated annotations containing modified rules, variables, and types for the policy. */
  annotations: AutomatedReasoningPolicyAnnotation[];
  /**
   * The hash value of the annotation set that you're updating. This is used for optimistic
   * concurrency control to prevent conflicting updates.
   */
  lastUpdatedAnnotationSetHash: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPoliciesBuildWorkflowsAnnotationsRequestSchema: Schema<AutomatedReasoningPoliciesBuildWorkflowsAnnotationsRequest> =
  s.object<AutomatedReasoningPoliciesBuildWorkflowsAnnotationsRequest>(
    {
      annotations: s.array(s.lazy(() => automatedReasoningPolicyAnnotationSchema)),
      lastUpdatedAnnotationSetHash: s.string(),
    },
    { additionalProperties: s.json() },
  );
