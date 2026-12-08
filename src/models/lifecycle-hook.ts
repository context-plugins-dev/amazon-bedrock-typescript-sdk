import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lifecycleHookActionSchema, type LifecycleHookAction } from "./lifecycle-hook-action.js";

export type LifecycleHook = {
  /** Exactly one member is set. */
  action: LifecycleHookAction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lifecycleHookSchema: Schema<LifecycleHook> = s.object<LifecycleHook>(
  {
    action: lifecycleHookActionSchema,
  },
  { additionalProperties: s.json() },
);
