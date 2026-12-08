import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceSchema, type Resource } from "./resource.js";
import {
  statusAmazonBedrockPolicyGenerationsApiSchema,
  type StatusAmazonBedrockPolicyGenerationsApi,
} from "./status-amazon-bedrock-policy-generations-api.js";

export type GetPolicyGenerationResponse = {
  /**
   * The identifier of the policy engine associated with this policy generation. This confirms the
   * policy engine context for the generation operation.
   */
  policyEngineId: string;
  /**
   * The unique identifier of the policy generation request. This matches the generation ID provided
   * in the request and serves as the tracking identifier.
   */
  policyGenerationId: string;
  /**
   * The customer-assigned name for the policy generation request. This helps identify and track
   * generation operations across multiple requests.
   */
  name: string;
  /**
   * The Amazon Resource Name (ARN) of the policy generation. This globally unique identifier can be
   * used for tracking, auditing, and cross-service references.
   */
  policyGenerationArn: string;
  /** Exactly one member is set. */
  resource: Resource;
  /**
   * The timestamp when the policy generation request was created. This is used for tracking and
   * auditing generation operations and their lifecycle.
   */
  createdAt: Date;
  /**
   * The timestamp when the policy generation was last updated. This tracks the progress of the
   * generation process and any status changes.
   */
  updatedAt: Date;
  /**
   * The current status of the policy generation. This indicates whether the generation is in
   * progress, completed successfully, or failed during processing.
   */
  status: StatusAmazonBedrockPolicyGenerationsApi;
  /**
   * The findings and results from the policy generation process. This includes any issues,
   * recommendations, validation results, or insights from the generated policies.
   */
  findings?: string;
  /**
   * Additional information about the generation status. This provides details about any failures,
   * warnings, or the current state of the generation process.
   */
  statusReasons: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPolicyGenerationResponseSchema: Schema<GetPolicyGenerationResponse> =
  s.object<GetPolicyGenerationResponse>(
    {
      policyEngineId: s.string(),
      policyGenerationId: s.string(),
      name: s.string(),
      policyGenerationArn: s.string(),
      resource: resourceSchema,
      createdAt: s.dateTime(),
      updatedAt: s.dateTime(),
      status: statusAmazonBedrockPolicyGenerationsApiSchema,
      findings: s.optional(s.string()),
      statusReasons: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
