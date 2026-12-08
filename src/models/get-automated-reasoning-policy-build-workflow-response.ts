import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  buildWorkflowTypeGetAutomatedReasoningPolicyBuildWorkflowResponseSchema,
  type BuildWorkflowTypeGetAutomatedReasoningPolicyBuildWorkflowResponse,
} from "./build-workflow-type-get-automated-reasoning-policy-build-workflow-response.js";
import { documentContentTypeSchema, type DocumentContentType } from "./document-content-type.js";
import {
  statusAmazonBedrockBuildWorkflowsApiSchema,
  type StatusAmazonBedrockBuildWorkflowsApi,
} from "./status-amazon-bedrock-build-workflows-api.js";

export type GetAutomatedReasoningPolicyBuildWorkflowResponse = {
  /** The Amazon Resource Name (ARN) of the Automated Reasoning policy. */
  policyArn: string;
  /** The unique identifier of the build workflow. */
  buildWorkflowId: string;
  /** The current status of the build workflow (e.g., RUNNING, COMPLETED, FAILED, CANCELLED). */
  status: StatusAmazonBedrockBuildWorkflowsApi;
  /** The type of build workflow being executed (e.g., DOCUMENT_INGESTION, POLICY_REPAIR). */
  buildWorkflowType: BuildWorkflowTypeGetAutomatedReasoningPolicyBuildWorkflowResponse;
  /** The name of the source document used in the build workflow. */
  documentName?: string;
  /** The content type of the source document (e.g., text/plain, application/pdf). */
  documentContentType?: DocumentContentType;
  /**
   * A detailed description of the document's content and how it should be used in the policy
   * generation process.
   */
  documentDescription?: string;
  /** The timestamp when the build workflow was created. */
  createdAt: Date;
  /** The timestamp when the build workflow was last updated. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAutomatedReasoningPolicyBuildWorkflowResponseSchema: Schema<GetAutomatedReasoningPolicyBuildWorkflowResponse> =
  s.object<GetAutomatedReasoningPolicyBuildWorkflowResponse>(
    {
      policyArn: s.string(),
      buildWorkflowId: s.string(),
      status: statusAmazonBedrockBuildWorkflowsApiSchema,
      buildWorkflowType: buildWorkflowTypeGetAutomatedReasoningPolicyBuildWorkflowResponseSchema,
      documentName: s.optional(s.string()),
      documentContentType: s.optional(s.lazy(() => documentContentTypeSchema)),
      documentDescription: s.optional(s.string()),
      createdAt: s.dateTime(),
      updatedAt: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
