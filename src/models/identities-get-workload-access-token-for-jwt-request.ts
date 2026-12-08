import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IdentitiesGetWorkloadAccessTokenForJwtRequest = {
  /** The unique identifier for the registered workload. */
  workloadName: string;
  /** The OAuth 2.0 token issued by the user's identity provider. */
  userToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identitiesGetWorkloadAccessTokenForJwtRequestSchema: Schema<IdentitiesGetWorkloadAccessTokenForJwtRequest> =
  s.object<IdentitiesGetWorkloadAccessTokenForJwtRequest>(
    {
      workloadName: s.string(),
      userToken: s.string(),
    },
    { additionalProperties: s.json() },
  );
