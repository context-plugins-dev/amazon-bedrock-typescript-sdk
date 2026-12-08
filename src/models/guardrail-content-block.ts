import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { guardrailImageBlockSchema, type GuardrailImageBlock } from "./guardrail-image-block.js";
import { guardrailTextBlockSchema, type GuardrailTextBlock } from "./guardrail-text-block.js";

/** Exactly one member is set. */
export type GuardrailContentBlock = {
  text?: GuardrailTextBlock;
  image?: GuardrailImageBlock;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailContentBlockSchema: Schema<GuardrailContentBlock> = s.object<GuardrailContentBlock>(
  {
    text: s.optional(s.lazy(() => guardrailTextBlockSchema)),
    image: s.optional(s.lazy(() => guardrailImageBlockSchema)),
  },
  { additionalProperties: s.json() },
);
