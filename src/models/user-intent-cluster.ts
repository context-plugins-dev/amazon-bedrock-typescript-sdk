import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  userIntentAffectedSessionSchema,
  type UserIntentAffectedSession,
} from "./user-intent-affected-session.js";

export type UserIntentCluster = {
  /** The unique identifier of the user intent cluster. */
  clusterId: number;
  /** The name of the user intent cluster. */
  name: string;
  /** A description of the user intent pattern. */
  description: string;
  /** The number of sessions with this user intent. */
  affectedSessionCount: number;
  /** The list of sessions with this user intent. */
  affectedSessions: UserIntentAffectedSession[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userIntentClusterSchema: Schema<UserIntentCluster> = s.object<UserIntentCluster>(
  {
    clusterId: s.int(),
    name: s.string(),
    description: s.string(),
    affectedSessionCount: s.int(),
    affectedSessions: s.array(s.lazy(() => userIntentAffectedSessionSchema)),
  },
  { additionalProperties: s.json() },
);
