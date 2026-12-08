import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { harnessHookTargetSchema, type HarnessHookTarget } from "./harness-hook-target.js";

export type HarnessBeforeInvocationHook = {
  /** The name of the hook. */
  name: string;
  /** Exactly one member is set. */
  target: HarnessHookTarget;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessBeforeInvocationHookSchema: Schema<HarnessBeforeInvocationHook> =
  s.object<HarnessBeforeInvocationHook>(
    {
      name: s.string(),
      target: harnessHookTargetSchema,
    },
    { additionalProperties: s.json() },
  );
