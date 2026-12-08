import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  formatGuardrailConverseImageBlockSchema,
  type FormatGuardrailConverseImageBlock,
} from "./format-guardrail-converse-image-block.js";
import {
  guardrailConverseImageSourceSchema,
  type GuardrailConverseImageSource,
} from "./guardrail-converse-image-source.js";

export type GuardrailConverseImageBlock = {
  /** The format details for the image type of the guardrail converse image block. */
  format: FormatGuardrailConverseImageBlock;
  /** Exactly one member is set. */
  source: GuardrailConverseImageSource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailConverseImageBlockSchema: Schema<GuardrailConverseImageBlock> =
  s.object<GuardrailConverseImageBlock>(
    {
      format: formatGuardrailConverseImageBlockSchema,
      source: guardrailConverseImageSourceSchema,
    },
    { additionalProperties: s.json() },
  );
