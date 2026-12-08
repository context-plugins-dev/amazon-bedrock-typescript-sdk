import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Contains information if user confirmation is required to invoke the function. */
export const RequireConfirmation = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type RequireConfirmation =
  | (typeof RequireConfirmation)[keyof typeof RequireConfirmation]
  | (string & {});

export const requireConfirmationSchema: EnumSchema<RequireConfirmation> =
  s.enumOf<RequireConfirmation>(RequireConfirmation);
