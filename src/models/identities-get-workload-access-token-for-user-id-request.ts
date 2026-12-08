import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IdentitiesGetWorkloadAccessTokenForUserIdRequest = {
  /** The name of the workload from which you want to retrieve the access token. */
  workloadName: string;
  /** The ID of the user for whom you are retrieving the access token. */
  userId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identitiesGetWorkloadAccessTokenForUserIdRequestSchema: Schema<IdentitiesGetWorkloadAccessTokenForUserIdRequest> =
  s.object<IdentitiesGetWorkloadAccessTokenForUserIdRequest>(
    {
      workloadName: s.string(),
      userId: s.string(),
    },
    { additionalProperties: s.json() },
  );
