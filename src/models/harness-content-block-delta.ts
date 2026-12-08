import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  harnessReasoningContentBlockDeltaSchema,
  type HarnessReasoningContentBlockDelta,
} from "./harness-reasoning-content-block-delta.js";
import {
  harnessToolResultBlockDeltaSchema,
  type HarnessToolResultBlockDelta,
} from "./harness-tool-result-block-delta.js";
import {
  harnessToolResultMetadataBlockDeltaSchema,
  type HarnessToolResultMetadataBlockDelta,
} from "./harness-tool-result-metadata-block-delta.js";
import {
  harnessToolUseBlockDeltaSchema,
  type HarnessToolUseBlockDelta,
} from "./harness-tool-use-block-delta.js";

/** Exactly one member is set. */
export type HarnessContentBlockDelta = {
  /** A text delta. */
  text?: string;
  toolUse?: HarnessToolUseBlockDelta;
  /** A tool result delta. */
  toolResult?: HarnessToolResultBlockDelta[];
  /** Exactly one member is set. */
  reasoningContent?: HarnessReasoningContentBlockDelta;
  toolResultMetadata?: HarnessToolResultMetadataBlockDelta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessContentBlockDeltaSchema: Schema<HarnessContentBlockDelta> =
  s.object<HarnessContentBlockDelta>(
    {
      text: s.optional(s.string()),
      toolUse: s.optional(s.lazy(() => harnessToolUseBlockDeltaSchema)),
      toolResult: s.optional(s.array(s.lazy(() => harnessToolResultBlockDeltaSchema))),
      reasoningContent: s.optional(s.lazy(() => harnessReasoningContentBlockDeltaSchema)),
      toolResultMetadata: s.optional(s.lazy(() => harnessToolResultMetadataBlockDeltaSchema)),
    },
    { additionalProperties: s.json() },
  );
