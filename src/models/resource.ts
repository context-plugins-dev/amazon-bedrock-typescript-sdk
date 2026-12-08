import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type Resource = {
  /**
   * The Amazon Resource Name (ARN) of the resource. This globally unique identifier specifies the
   * exact resource that policies will be evaluated against for access control decisions.
   */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceSchema: Schema<Resource> = s.object<Resource>(
  {
    arn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
