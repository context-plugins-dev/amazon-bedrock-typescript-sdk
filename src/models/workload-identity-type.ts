import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WorkloadIdentityType = {
  /** The name of the workload identity. */
  name: string;
  /** The Amazon Resource Name (ARN) of the workload identity. */
  workloadIdentityArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workloadIdentityTypeSchema: Schema<WorkloadIdentityType> = s.object<WorkloadIdentityType>(
  {
    name: s.string(),
    workloadIdentityArn: s.string(),
  },
  { additionalProperties: s.json() },
);
