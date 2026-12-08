import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether the custom metadata field is searchable. Valid values: ENABLED – The field is
 * searchable. DISABLED – The field is not searchable.
 */
export const Searchability = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type Searchability = (typeof Searchability)[keyof typeof Searchability] | (string & {});

export const searchabilitySchema: EnumSchema<Searchability> = s.enumOf<Searchability>(Searchability);
