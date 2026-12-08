import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type Caller = {
  /** The caller's agent alias ARN. */
  agentAliasArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const callerSchema: Schema<Caller> = s.object<Caller>(
  {
    agentAliasArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
