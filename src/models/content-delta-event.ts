import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContentDeltaEvent = {
  /**
   * The standard output content from the command execution. This field contains the incremental
   * output written to stdout by the executing command.
   */
  stdout?: string;
  /**
   * The standard error content from the command execution. This field contains the incremental
   * output written to stderr by the executing command.
   */
  stderr?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contentDeltaEventSchema: Schema<ContentDeltaEvent> = s.object<ContentDeltaEvent>(
  {
    stdout: s.optional(s.string()),
    stderr: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
