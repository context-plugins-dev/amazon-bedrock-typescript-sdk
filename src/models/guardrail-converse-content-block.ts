import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  guardrailConverseImageBlockSchema,
  type GuardrailConverseImageBlock,
} from "./guardrail-converse-image-block.js";
import {
  guardrailConverseTextBlockSchema,
  type GuardrailConverseTextBlock,
} from "./guardrail-converse-text-block.js";

/** Exactly one member is set. */
export type GuardrailConverseContentBlock = {
  text?: GuardrailConverseTextBlock;
  image?: GuardrailConverseImageBlock;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailConverseContentBlockSchema: Schema<GuardrailConverseContentBlock> =
  s.object<GuardrailConverseContentBlock>(
    {
      text: s.optional(s.lazy(() => guardrailConverseTextBlockSchema)),
      image: s.optional(s.lazy(() => guardrailConverseImageBlockSchema)),
    },
    { additionalProperties: s.json() },
  );
