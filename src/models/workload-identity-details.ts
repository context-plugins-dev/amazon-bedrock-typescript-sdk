import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WorkloadIdentityDetails = {
  /** The ARN associated with the workload identity. */
  workloadIdentityArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workloadIdentityDetailsSchema: Schema<WorkloadIdentityDetails> =
  s.object<WorkloadIdentityDetails>(
    {
      workloadIdentityArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
