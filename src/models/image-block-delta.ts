import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorBlockSchema, type ErrorBlock } from "./error-block.js";
import { imageSourceSchema, type ImageSource } from "./image-source.js";

export type ImageBlockDelta = {
  /** Exactly one member is set. */
  source?: ImageSource;
  error?: ErrorBlock;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageBlockDeltaSchema: Schema<ImageBlockDelta> = s.object<ImageBlockDelta>(
  {
    source: s.optional(s.lazy(() => imageSourceSchema)),
    error: s.optional(s.lazy(() => errorBlockSchema)),
  },
  { additionalProperties: s.json() },
);
