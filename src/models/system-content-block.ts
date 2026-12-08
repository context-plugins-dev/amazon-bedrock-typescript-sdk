import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cachePointBlockSchema, type CachePointBlock } from "./cache-point-block.js";
import {
  guardrailConverseContentBlockSchema,
  type GuardrailConverseContentBlock,
} from "./guardrail-converse-content-block.js";

/** Exactly one member is set. */
export type SystemContentBlock = {
  /** A system prompt for the model. */
  text?: string;
  /** Exactly one member is set. */
  guardContent?: GuardrailConverseContentBlock;
  cachePoint?: CachePointBlock;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const systemContentBlockSchema: Schema<SystemContentBlock> = s.object<SystemContentBlock>(
  {
    text: s.optional(s.string()),
    guardContent: s.optional(s.lazy(() => guardrailConverseContentBlockSchema)),
    cachePoint: s.optional(s.lazy(() => cachePointBlockSchema)),
  },
  { additionalProperties: s.json() },
);
