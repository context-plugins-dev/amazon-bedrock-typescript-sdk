import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type HarnessSystemContentBlock = {
  /** The text content of the system prompt block. */
  text?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessSystemContentBlockSchema: Schema<HarnessSystemContentBlock> =
  s.object<HarnessSystemContentBlock>(
    {
      text: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
