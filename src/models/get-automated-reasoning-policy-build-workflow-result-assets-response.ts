import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningPolicyBuildResultAssetsSchema,
  type AutomatedReasoningPolicyBuildResultAssets,
} from "./automated-reasoning-policy-build-result-assets.js";

export type GetAutomatedReasoningPolicyBuildWorkflowResultAssetsResponse = {
  /** The Amazon Resource Name (ARN) of the Automated Reasoning policy. */
  policyArn: string;
  /** The unique identifier of the build workflow. */
  buildWorkflowId: string;
  /** Exactly one member is set. */
  buildWorkflowAssets?: AutomatedReasoningPolicyBuildResultAssets;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAutomatedReasoningPolicyBuildWorkflowResultAssetsResponseSchema: Schema<GetAutomatedReasoningPolicyBuildWorkflowResultAssetsResponse> =
  s.object<GetAutomatedReasoningPolicyBuildWorkflowResultAssetsResponse>(
    {
      policyArn: s.string(),
      buildWorkflowId: s.string(),
      buildWorkflowAssets: s.optional(s.lazy(() => automatedReasoningPolicyBuildResultAssetsSchema)),
    },
    { additionalProperties: s.json() },
  );
