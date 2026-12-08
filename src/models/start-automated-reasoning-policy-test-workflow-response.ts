import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartAutomatedReasoningPolicyTestWorkflowResponse = {
  /** The Amazon Resource Name (ARN) of the policy for which the test workflow was started. */
  policyArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startAutomatedReasoningPolicyTestWorkflowResponseSchema: Schema<StartAutomatedReasoningPolicyTestWorkflowResponse> =
  s.object<StartAutomatedReasoningPolicyTestWorkflowResponse>(
    {
      policyArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
