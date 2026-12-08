import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IdentitiesUpdateWorkloadIdentityRequest = {
  /** The name of the workload identity to update. */
  name: string;
  /**
   * The new list of allowed OAuth2 return URLs for resources associated with this workload
   * identity. This list replaces the existing list.
   */
  allowedResourceOauth2ReturnUrls?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identitiesUpdateWorkloadIdentityRequestSchema: Schema<IdentitiesUpdateWorkloadIdentityRequest> =
  s.object<IdentitiesUpdateWorkloadIdentityRequest>(
    {
      name: s.string(),
      allowedResourceOauth2ReturnUrls: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
