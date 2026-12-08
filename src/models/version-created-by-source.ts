import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VersionCreatedBySource = {
  /** The name of the source (for example, user, optimization-job, or system). */
  name: string;
  /**
   * The Amazon Resource Name (ARN) of the source, if applicable (for example, a user ARN or
   * optimization job ARN).
   */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const versionCreatedBySourceSchema: Schema<VersionCreatedBySource> = s.object<VersionCreatedBySource>(
  {
    name: s.string(),
    arn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
