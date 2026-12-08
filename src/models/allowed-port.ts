import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { portRangeSchema, type PortRange } from "./port-range.js";

/** Exactly one member is set. */
export type AllowedPort = {
  /** A single port that is reachable through the runtime's session URL. */
  port?: number;
  portRange?: PortRange;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const allowedPortSchema: Schema<AllowedPort> = s.object<AllowedPort>(
  {
    port: s.optional(s.int()),
    portRange: s.optional(s.lazy(() => portRangeSchema)),
  },
  { additionalProperties: s.json() },
);
