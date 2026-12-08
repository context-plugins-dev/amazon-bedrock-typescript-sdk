import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetWorkloadAccessTokenResponse = {
  /** An opaque token representing the identity of both the workload and the user. */
  workloadAccessToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getWorkloadAccessTokenResponseSchema: Schema<GetWorkloadAccessTokenResponse> =
  s.object<GetWorkloadAccessTokenResponse>(
    {
      workloadAccessToken: s.string(),
    },
    { additionalProperties: s.json() },
  );
