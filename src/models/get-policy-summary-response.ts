import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { enforcementModeSchema, type EnforcementMode } from "./enforcement-mode.js";
import { statusWithoutReadySchema, type StatusWithoutReady } from "./status-without-ready.js";

export type GetPolicySummaryResponse = {
  /** The unique identifier of the policy. */
  policyId: string;
  /** The customer-assigned name of the policy. */
  name: string;
  /** The identifier of the policy engine that manages this policy. */
  policyEngineId: string;
  /** The timestamp when the policy was originally created. */
  createdAt: Date;
  /** The timestamp when the policy was last modified. */
  updatedAt: Date;
  /** The Amazon Resource Name (ARN) of the policy. */
  policyArn: string;
  /** The current status of the policy. */
  status: StatusWithoutReady;
  /** The current enforcement mode of the policy. */
  enforcementMode?: EnforcementMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPolicySummaryResponseSchema: Schema<GetPolicySummaryResponse> =
  s.object<GetPolicySummaryResponse>(
    {
      policyId: s.string(),
      name: s.string(),
      policyEngineId: s.string(),
      createdAt: s.dateTime(),
      updatedAt: s.dateTime(),
      policyArn: s.string(),
      status: statusWithoutReadySchema,
      enforcementMode: s.optional(s.lazy(() => enforcementModeSchema)),
    },
    { additionalProperties: s.json() },
  );
