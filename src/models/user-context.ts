import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UserContext = {
  /** The identifier of the user making the retrieval request. */
  userId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userContextSchema: Schema<UserContext> = s.object<UserContext>(
  {
    userId: s.string(),
  },
  { additionalProperties: s.json() },
);
