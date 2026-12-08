import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartAutomatedReasoningPolicyBuildWorkflowResponse = {
  /** The Amazon Resource Name (ARN) of the Automated Reasoning policy. */
  policyArn: string;
  /**
   * The unique identifier of the newly started build workflow. Use this ID to track the workflow's
   * progress and retrieve its results.
   */
  buildWorkflowId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startAutomatedReasoningPolicyBuildWorkflowResponseSchema: Schema<StartAutomatedReasoningPolicyBuildWorkflowResponse> =
  s.object<StartAutomatedReasoningPolicyBuildWorkflowResponse>(
    {
      policyArn: s.string(),
      buildWorkflowId: s.string(),
    },
    { additionalProperties: s.json() },
  );
