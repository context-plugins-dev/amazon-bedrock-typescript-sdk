import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lifecycleHookSchema, type LifecycleHook } from "./lifecycle-hook.js";

export type BuildLifecycleHooks = {
  warmup?: LifecycleHook;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const buildLifecycleHooksSchema: Schema<BuildLifecycleHooks> = s.object<BuildLifecycleHooks>(
  {
    warmup: s.optional(s.lazy(() => lifecycleHookSchema)),
  },
  { additionalProperties: s.json() },
);
