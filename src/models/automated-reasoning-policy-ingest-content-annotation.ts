import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutomatedReasoningPolicyIngestContentAnnotation = {
  /**
   * The new content to be analyzed and incorporated into the policy, such as additional documents
   * or rule descriptions.
   */
  content: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyIngestContentAnnotationSchema: Schema<AutomatedReasoningPolicyIngestContentAnnotation> =
  s.object<AutomatedReasoningPolicyIngestContentAnnotation>(
    {
      content: s.string(),
    },
    { additionalProperties: s.json() },
  );
