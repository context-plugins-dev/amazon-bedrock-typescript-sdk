import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Rationale = {
  /** The unique identifier of the trace step. */
  traceId?: string;
  /** The reasoning or thought process of the agent, based on the input. */
  text?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rationaleSchema: Schema<Rationale> = s.object<Rationale>(
  {
    traceId: s.optional(s.string()),
    text: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
