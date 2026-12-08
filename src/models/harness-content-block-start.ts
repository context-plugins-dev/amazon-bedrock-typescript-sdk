import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  harnessToolResultBlockStartSchema,
  type HarnessToolResultBlockStart,
} from "./harness-tool-result-block-start.js";
import {
  harnessToolUseBlockStartSchema,
  type HarnessToolUseBlockStart,
} from "./harness-tool-use-block-start.js";

/** Exactly one member is set. */
export type HarnessContentBlockStart = {
  toolUse?: HarnessToolUseBlockStart;
  toolResult?: HarnessToolResultBlockStart;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessContentBlockStartSchema: Schema<HarnessContentBlockStart> =
  s.object<HarnessContentBlockStart>(
    {
      toolUse: s.optional(s.lazy(() => harnessToolUseBlockStartSchema)),
      toolResult: s.optional(s.lazy(() => harnessToolResultBlockStartSchema)),
    },
    { additionalProperties: s.json() },
  );
