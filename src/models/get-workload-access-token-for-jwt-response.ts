import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetWorkloadAccessTokenForJwtResponse = {
  /** An opaque token representing the identity of both the workload and the user. */
  workloadAccessToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getWorkloadAccessTokenForJwtResponseSchema: Schema<GetWorkloadAccessTokenForJwtResponse> =
  s.object<GetWorkloadAccessTokenForJwtResponse>(
    {
      workloadAccessToken: s.string(),
    },
    { additionalProperties: s.json() },
  );
