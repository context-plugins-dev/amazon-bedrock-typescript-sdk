import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type GuardrailConverseImageSource = {
  /** The raw image bytes for the image. */
  bytes?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailConverseImageSourceSchema: Schema<GuardrailConverseImageSource> =
  s.object<GuardrailConverseImageSource>(
    {
      bytes: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
