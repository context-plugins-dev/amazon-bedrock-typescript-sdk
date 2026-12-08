import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contentBlockDeltaSchema, type ContentBlockDelta } from "./content-block-delta.js";

export type ContentBlockDeltaEvent = {
  /** Exactly one member is set. */
  delta: ContentBlockDelta;
  /** The block index for a content block delta event. */
  contentBlockIndex: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contentBlockDeltaEventSchema: Schema<ContentBlockDeltaEvent> = s.object<ContentBlockDeltaEvent>(
  {
    delta: contentBlockDeltaSchema,
    contentBlockIndex: s.int(),
  },
  { additionalProperties: s.json() },
);
