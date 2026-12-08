import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InlineExamplesSource = {
  /** Examples to add. Each example is assigned an auto-generated UUID. */
  examples: Record<string, unknown>[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inlineExamplesSourceSchema: Schema<InlineExamplesSource> = s.object<InlineExamplesSource>(
  {
    examples: s.array(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);
