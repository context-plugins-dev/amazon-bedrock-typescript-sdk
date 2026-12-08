import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  harnessAfterInvocationHookSchema,
  type HarnessAfterInvocationHook,
} from "./harness-after-invocation-hook.js";
import {
  harnessAfterToolCallHookSchema,
  type HarnessAfterToolCallHook,
} from "./harness-after-tool-call-hook.js";
import {
  harnessBeforeInvocationHookSchema,
  type HarnessBeforeInvocationHook,
} from "./harness-before-invocation-hook.js";
import {
  harnessBeforeToolCallHookSchema,
  type HarnessBeforeToolCallHook,
} from "./harness-before-tool-call-hook.js";

/** Exactly one member is set. */
export type HarnessHook = {
  beforeInvocation?: HarnessBeforeInvocationHook;
  afterInvocation?: HarnessAfterInvocationHook;
  beforeToolCall?: HarnessBeforeToolCallHook;
  afterToolCall?: HarnessAfterToolCallHook;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessHookSchema: Schema<HarnessHook> = s.object<HarnessHook>(
  {
    beforeInvocation: s.optional(s.lazy(() => harnessBeforeInvocationHookSchema)),
    afterInvocation: s.optional(s.lazy(() => harnessAfterInvocationHookSchema)),
    beforeToolCall: s.optional(s.lazy(() => harnessBeforeToolCallHookSchema)),
    afterToolCall: s.optional(s.lazy(() => harnessAfterToolCallHookSchema)),
  },
  { additionalProperties: s.json() },
);
