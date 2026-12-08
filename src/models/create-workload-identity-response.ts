import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateWorkloadIdentityResponse = {
  /** The name of the workload identity. */
  name: string;
  /** The Amazon Resource Name (ARN) of the workload identity. */
  workloadIdentityArn: string;
  /**
   * The list of allowed OAuth2 return URLs for resources associated with this workload identity.
   */
  allowedResourceOauth2ReturnUrls?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createWorkloadIdentityResponseSchema: Schema<CreateWorkloadIdentityResponse> =
  s.object<CreateWorkloadIdentityResponse>(
    {
      name: s.string(),
      workloadIdentityArn: s.string(),
      allowedResourceOauth2ReturnUrls: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
