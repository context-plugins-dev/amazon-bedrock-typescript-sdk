import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fallbackTriggersSchema, type FallbackTriggers } from "./fallback-triggers.js";

export type FallbackTarget = {
  /** The name of the gateway target to fall back to. The target must be an inference target. */
  targetName: string;
  /**
   * The model ID to send to this fallback target. If you don't specify a model, the gateway sends
   * the model from the original request.
   */
  model?: string;
  triggerOn?: FallbackTriggers;
  /**
   * The maximum time, in milliseconds, from sending the request to this target until the first byte
   * of the response body arrives. This setting isn't inherited from the route. If you don't specify
   * a value, no timeout is enforced.
   */
  firstByteTimeoutMilliseconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fallbackTargetSchema: Schema<FallbackTarget> = s.object<FallbackTarget>(
  {
    targetName: s.string(),
    model: s.optional(s.string()),
    triggerOn: s.optional(s.lazy(() => fallbackTriggersSchema)),
    firstByteTimeoutMilliseconds: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
