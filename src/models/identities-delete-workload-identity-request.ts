import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IdentitiesDeleteWorkloadIdentityRequest = {
  /** The name of the workload identity to delete. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identitiesDeleteWorkloadIdentityRequestSchema: Schema<IdentitiesDeleteWorkloadIdentityRequest> =
  s.object<IdentitiesDeleteWorkloadIdentityRequest>(
    {
      name: s.string(),
    },
    { additionalProperties: s.json() },
  );
