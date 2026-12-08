import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceSchema, type Resource } from "./resource.js";
import {
  statusStartPolicyGenerationResponseSchema,
  type StatusStartPolicyGenerationResponse,
} from "./status-start-policy-generation-response.js";

export type StartPolicyGenerationResponse = {
  /** The identifier of the policy engine associated with the started policy generation. */
  policyEngineId: string;
  /** The unique identifier assigned to the policy generation request for tracking progress. */
  policyGenerationId: string;
  /** The customer-assigned name for the policy generation request. */
  name: string;
  /** The ARN of the created policy generation request. */
  policyGenerationArn: string;
  /** Exactly one member is set. */
  resource: Resource;
  /** The timestamp when the policy generation request was created. */
  createdAt: Date;
  /** The timestamp when the policy generation was last updated. */
  updatedAt: Date;
  /** The initial status of the policy generation request. */
  status: StatusStartPolicyGenerationResponse;
  /** Initial findings from the policy generation process. */
  findings?: string;
  /** Additional information about the generation status. */
  statusReasons: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startPolicyGenerationResponseSchema: Schema<StartPolicyGenerationResponse> =
  s.object<StartPolicyGenerationResponse>(
    {
      policyEngineId: s.string(),
      policyGenerationId: s.string(),
      name: s.string(),
      policyGenerationArn: s.string(),
      resource: resourceSchema,
      createdAt: s.dateTime(),
      updatedAt: s.dateTime(),
      status: statusStartPolicyGenerationResponseSchema,
      findings: s.optional(s.string()),
      statusReasons: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
