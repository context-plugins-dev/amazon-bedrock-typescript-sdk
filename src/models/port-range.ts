import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PortRange = {
  /** The first port in the inclusive range. */
  from: number;
  /** The last port in the inclusive range. */
  to: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const portRangeSchema: Schema<PortRange> = s.object<PortRange>(
  {
    from: s.int(),
    to: s.int(),
  },
  { additionalProperties: s.json() },
);
