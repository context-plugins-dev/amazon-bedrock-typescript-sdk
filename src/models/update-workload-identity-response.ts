import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateWorkloadIdentityResponse = {
  /** The name of the workload identity. */
  name: string;
  /** The Amazon Resource Name (ARN) of the workload identity. */
  workloadIdentityArn: string;
  /**
   * The list of allowed OAuth2 return URLs for resources associated with this workload identity.
   */
  allowedResourceOauth2ReturnUrls?: string[];
  /** The timestamp when the workload identity was created. */
  createdTime: string;
  /** The timestamp when the workload identity was last updated. */
  lastUpdatedTime: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateWorkloadIdentityResponseSchema: Schema<UpdateWorkloadIdentityResponse> =
  s.object<UpdateWorkloadIdentityResponse>(
    {
      name: s.string(),
      workloadIdentityArn: s.string(),
      allowedResourceOauth2ReturnUrls: s.optional(s.array(s.string())),
      createdTime: s.string(),
      lastUpdatedTime: s.string(),
    },
    { additionalProperties: s.json() },
  );
