import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type HarnessToolResultContentBlock = {
  /** Text content. */
  text?: string;
  /** JSON content. */
  json?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessToolResultContentBlockSchema: Schema<HarnessToolResultContentBlock> =
  s.object<HarnessToolResultContentBlock>(
    {
      text: s.optional(s.string()),
      json: s.optional(s.record(s.string(), s.unknown())),
    },
    { additionalProperties: s.json() },
  );
