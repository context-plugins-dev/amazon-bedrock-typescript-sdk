import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { workloadIdentityTypeSchema, type WorkloadIdentityType } from "./workload-identity-type.js";

export type ListWorkloadIdentitiesResponse = {
  /** The list of workload identities. */
  workloadIdentities: WorkloadIdentityType[];
  /** Pagination token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listWorkloadIdentitiesResponseSchema: Schema<ListWorkloadIdentitiesResponse> =
  s.object<ListWorkloadIdentitiesResponse>(
    {
      workloadIdentities: s.array(s.lazy(() => workloadIdentityTypeSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
