import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IdentitiesCreateWorkloadIdentityRequest = {
  /** The name of the workload identity. The name must be unique within your account. */
  name: string;
  /**
   * The list of allowed OAuth2 return URLs for resources associated with this workload identity.
   */
  allowedResourceOauth2ReturnUrls?: string[];
  /**
   * A map of tag keys and values to assign to the workload identity. Tags enable you to categorize
   * your resources in different ways, for example, by purpose, owner, or environment.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identitiesCreateWorkloadIdentityRequestSchema: Schema<IdentitiesCreateWorkloadIdentityRequest> =
  s.object<IdentitiesCreateWorkloadIdentityRequest>(
    {
      name: s.string(),
      allowedResourceOauth2ReturnUrls: s.optional(s.array(s.string())),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
