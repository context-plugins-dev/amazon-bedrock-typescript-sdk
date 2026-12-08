import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  formatGuardrailImageBlockSchema,
  type FormatGuardrailImageBlock,
} from "./format-guardrail-image-block.js";
import { guardrailImageSourceSchema, type GuardrailImageSource } from "./guardrail-image-source.js";

export type GuardrailImageBlock = {
  /** The format details for the file type of the image blocked by the guardrail. */
  format: FormatGuardrailImageBlock;
  /** Exactly one member is set. */
  source: GuardrailImageSource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailImageBlockSchema: Schema<GuardrailImageBlock> = s.object<GuardrailImageBlock>(
  {
    format: formatGuardrailImageBlockSchema,
    source: guardrailImageSourceSchema,
  },
  { additionalProperties: s.json() },
);
