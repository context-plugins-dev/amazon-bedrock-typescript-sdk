import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IdentitiesGetWorkloadIdentityRequest = {
  /** The name of the workload identity to retrieve. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identitiesGetWorkloadIdentityRequestSchema: Schema<IdentitiesGetWorkloadIdentityRequest> =
  s.object<IdentitiesGetWorkloadIdentityRequest>(
    {
      name: s.string(),
    },
    { additionalProperties: s.json() },
  );
