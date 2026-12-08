import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActorSummary = {
  /** The unique identifier of the actor. */
  actorId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actorSummarySchema: Schema<ActorSummary> = s.object<ActorSummary>(
  {
    actorId: s.string(),
  },
  { additionalProperties: s.json() },
);
