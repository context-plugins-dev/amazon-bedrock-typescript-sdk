import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  harnessContentBlockDeltaSchema,
  type HarnessContentBlockDelta,
} from "./harness-content-block-delta.js";

export type HarnessContentBlockDeltaEvent = {
  /** The index of the content block being updated. */
  contentBlockIndex: number;
  /** Exactly one member is set. */
  delta: HarnessContentBlockDelta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessContentBlockDeltaEventSchema: Schema<HarnessContentBlockDeltaEvent> =
  s.object<HarnessContentBlockDeltaEvent>(
    {
      contentBlockIndex: s.int(),
      delta: harnessContentBlockDeltaSchema,
    },
    { additionalProperties: s.json() },
  );
