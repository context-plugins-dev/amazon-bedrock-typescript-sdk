import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of lifecycle hook event. */
export const TypeHarnessHookEvent = {
  BeforeToolCall: "before_tool_call",
  AfterToolCall: "after_tool_call",
  BeforeInvocation: "before_invocation",
  AfterInvocation: "after_invocation",
} as const;
export type TypeHarnessHookEvent =
  | (typeof TypeHarnessHookEvent)[keyof typeof TypeHarnessHookEvent]
  | (string & {});

export const typeHarnessHookEventSchema: EnumSchema<TypeHarnessHookEvent> =
  s.enumOf<TypeHarnessHookEvent>(TypeHarnessHookEvent);
