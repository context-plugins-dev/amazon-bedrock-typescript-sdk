import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type InvocationLogSource = {
  /** The URI of an invocation log in a bucket. */
  s3Uri?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invocationLogSourceSchema: Schema<InvocationLogSource> = s.object<InvocationLogSource>(
  {
    s3Uri: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
