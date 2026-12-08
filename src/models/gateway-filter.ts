import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GatewayFilter = {
  /** A list of target path patterns to include in the A/B test. */
  targetPaths?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewayFilterSchema: Schema<GatewayFilter> = s.object<GatewayFilter>(
  {
    targetPaths: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
