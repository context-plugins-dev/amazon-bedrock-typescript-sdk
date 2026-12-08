import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceSchema, type Resource } from "./resource.js";
import { statusPolicyGenerationSchema, type StatusPolicyGeneration } from "./status-policy-generation.js";

export type PolicyGeneration = {
  /** The identifier of the policy engine associated with this generation request. */
  policyEngineId: string;
  /** The unique identifier for this policy generation request. */
  policyGenerationId: string;
  /** The customer-assigned name for this policy generation request. */
  name: string;
  /** The ARN of this policy generation request. */
  policyGenerationArn: string;
  /** Exactly one member is set. */
  resource: Resource;
  /** The timestamp when this policy generation request was created. */
  createdAt: Date;
  /** The timestamp when this policy generation was last updated. */
  updatedAt: Date;
  /** The current status of this policy generation request. */
  status: StatusPolicyGeneration;
  /** Findings and insights from this policy generation process. */
  findings?: string;
  /** Additional information about the generation status. */
  statusReasons: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policyGenerationSchema: Schema<PolicyGeneration> = s.object<PolicyGeneration>(
  {
    policyEngineId: s.string(),
    policyGenerationId: s.string(),
    name: s.string(),
    policyGenerationArn: s.string(),
    resource: resourceSchema,
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    status: statusPolicyGenerationSchema,
    findings: s.optional(s.string()),
    statusReasons: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
