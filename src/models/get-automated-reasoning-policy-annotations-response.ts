import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningPolicyAnnotationSchema,
  type AutomatedReasoningPolicyAnnotation,
} from "./automated-reasoning-policy-annotation.js";

export type GetAutomatedReasoningPolicyAnnotationsResponse = {
  /** The Amazon Resource Name (ARN) of the Automated Reasoning policy. */
  policyArn: string;
  /** The name of the Automated Reasoning policy. */
  name: string;
  /** The unique identifier of the build workflow. */
  buildWorkflowId: string;
  /**
   * The current set of annotations containing rules, variables, and types extracted from the source
   * documents. These can be modified before finalizing the policy.
   */
  annotations: AutomatedReasoningPolicyAnnotation[];
  /**
   * A hash value representing the current state of the annotations. This is used for optimistic
   * concurrency control when updating annotations.
   */
  annotationSetHash: string;
  /** The timestamp when the annotations were last updated. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAutomatedReasoningPolicyAnnotationsResponseSchema: Schema<GetAutomatedReasoningPolicyAnnotationsResponse> =
  s.object<GetAutomatedReasoningPolicyAnnotationsResponse>(
    {
      policyArn: s.string(),
      name: s.string(),
      buildWorkflowId: s.string(),
      annotations: s.array(s.lazy(() => automatedReasoningPolicyAnnotationSchema)),
      annotationSetHash: s.string(),
      updatedAt: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
