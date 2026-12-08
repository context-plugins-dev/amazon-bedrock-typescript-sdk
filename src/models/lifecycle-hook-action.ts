import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  httpPostLifecycleHookActionSchema,
  type HttpPostLifecycleHookAction,
} from "./http-post-lifecycle-hook-action.js";

/** Exactly one member is set. */
export type LifecycleHookAction = {
  httpPost?: HttpPostLifecycleHookAction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lifecycleHookActionSchema: Schema<LifecycleHookAction> = s.object<LifecycleHookAction>(
  {
    httpPost: s.optional(s.lazy(() => httpPostLifecycleHookActionSchema)),
  },
  { additionalProperties: s.json() },
);
