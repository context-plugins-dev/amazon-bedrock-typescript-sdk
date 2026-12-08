import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { buildWorkflowTypeSchema, type BuildWorkflowType } from "./build-workflow-type.js";
import {
  statusAmazonBedrockBuildWorkflowsApiSchema,
  type StatusAmazonBedrockBuildWorkflowsApi,
} from "./status-amazon-bedrock-build-workflows-api.js";

export type AutomatedReasoningPolicyBuildWorkflowSummary = {
  /**
   * The Amazon Resource Name (ARN) of the Automated Reasoning policy associated with this build
   * workflow.
   */
  policyArn: string;
  /** The unique identifier of the build workflow. */
  buildWorkflowId: string;
  /** The current status of the build workflow (e.g., RUNNING, COMPLETED, FAILED, CANCELLED). */
  status: StatusAmazonBedrockBuildWorkflowsApi;
  /** The type of build workflow (e.g., DOCUMENT_INGESTION, POLICY_REPAIR). */
  buildWorkflowType: BuildWorkflowType;
  /** The timestamp when the build workflow was created. */
  createdAt: Date;
  /** The timestamp when the build workflow was last updated. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyBuildWorkflowSummarySchema: Schema<AutomatedReasoningPolicyBuildWorkflowSummary> =
  s.object<AutomatedReasoningPolicyBuildWorkflowSummary>(
    {
      policyArn: s.string(),
      buildWorkflowId: s.string(),
      status: statusAmazonBedrockBuildWorkflowsApiSchema,
      buildWorkflowType: buildWorkflowTypeSchema,
      createdAt: s.dateTime(),
      updatedAt: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
