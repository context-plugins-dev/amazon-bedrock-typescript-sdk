import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateAutomatedReasoningPolicyAnnotationsResponse = {
  /** The Amazon Resource Name (ARN) of the Automated Reasoning policy. */
  policyArn: string;
  /** The unique identifier of the build workflow. */
  buildWorkflowId: string;
  /** The new hash value representing the updated state of the annotations. */
  annotationSetHash: string;
  /** The timestamp when the annotations were updated. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAutomatedReasoningPolicyAnnotationsResponseSchema: Schema<UpdateAutomatedReasoningPolicyAnnotationsResponse> =
  s.object<UpdateAutomatedReasoningPolicyAnnotationsResponse>(
    {
      policyArn: s.string(),
      buildWorkflowId: s.string(),
      annotationSetHash: s.string(),
      updatedAt: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
