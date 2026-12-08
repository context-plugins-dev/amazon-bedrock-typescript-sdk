import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceRequirements = {
  /** The list of allowed instance types. You can specify up to 30 instance types. */
  allowedInstanceTypes: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceRequirementsSchema: Schema<InstanceRequirements> = s.object<InstanceRequirements>(
  {
    allowedInstanceTypes: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
