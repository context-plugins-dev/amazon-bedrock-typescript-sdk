import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userIntentClusterSchema, type UserIntentCluster } from "./user-intent-cluster.js";

export type UserIntentClusteringResultContent = {
  /** The list of user intent clusters identified across analyzed sessions. */
  userIntents: UserIntentCluster[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userIntentClusteringResultContentSchema: Schema<UserIntentClusteringResultContent> =
  s.object<UserIntentClusteringResultContent>(
    {
      userIntents: s.array(s.lazy(() => userIntentClusterSchema)),
    },
    { additionalProperties: s.json() },
  );
