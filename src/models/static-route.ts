import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fallbackSchema, type Fallback } from "./fallback.js";

export type StaticRoute = {
  /** The name of the target to route requests to. */
  targetName: string;
  /**
   * The model ID to send to the target. Supported only for inference targets. If you don't specify
   * a model, the gateway sends the model from the original request.
   */
  model?: string;
  fallback?: Fallback;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const staticRouteSchema: Schema<StaticRoute> = s.object<StaticRoute>(
  {
    targetName: s.string(),
    model: s.optional(s.string()),
    fallback: s.optional(s.lazy(() => fallbackSchema)),
  },
  { additionalProperties: s.json() },
);
