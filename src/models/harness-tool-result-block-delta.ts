import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type HarnessToolResultBlockDelta = {
  /** A text tool result delta. */
  text?: string;
  /** A JSON tool result delta. */
  json?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessToolResultBlockDeltaSchema: Schema<HarnessToolResultBlockDelta> =
  s.object<HarnessToolResultBlockDelta>(
    {
      text: s.optional(s.string()),
      json: s.optional(s.record(s.string(), s.unknown())),
    },
    { additionalProperties: s.json() },
  );
