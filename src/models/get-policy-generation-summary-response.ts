import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceSchema, type Resource } from "./resource.js";
import {
  statusGetPolicyGenerationSummaryResponseSchema,
  type StatusGetPolicyGenerationSummaryResponse,
} from "./status-get-policy-generation-summary-response.js";

export type GetPolicyGenerationSummaryResponse = {
  /** The identifier of the policy engine associated with this policy generation. */
  policyEngineId: string;
  /** The unique identifier of the policy generation request. */
  policyGenerationId: string;
  /** The customer-assigned name for the policy generation request. */
  name: string;
  /** The Amazon Resource Name (ARN) of the policy generation request. */
  policyGenerationArn: string;
  /** Exactly one member is set. */
  resource: Resource;
  /** The timestamp when the policy generation request was created. */
  createdAt: Date;
  /** The timestamp when the policy generation was last updated. */
  updatedAt: Date;
  /** The current status of the policy generation request. */
  status: StatusGetPolicyGenerationSummaryResponse;
  /** The findings from the policy generation process, if available. */
  findings?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPolicyGenerationSummaryResponseSchema: Schema<GetPolicyGenerationSummaryResponse> =
  s.object<GetPolicyGenerationSummaryResponse>(
    {
      policyEngineId: s.string(),
      policyGenerationId: s.string(),
      name: s.string(),
      policyGenerationArn: s.string(),
      resource: resourceSchema,
      createdAt: s.dateTime(),
      updatedAt: s.dateTime(),
      status: statusGetPolicyGenerationSummaryResponseSchema,
      findings: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
