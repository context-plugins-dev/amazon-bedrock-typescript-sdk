import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Enable or disable deletion protection for the connector. */
export const DeletionProtectionStatus = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type DeletionProtectionStatus =
  | (typeof DeletionProtectionStatus)[keyof typeof DeletionProtectionStatus]
  | (string & {});

export const deletionProtectionStatusSchema: EnumSchema<DeletionProtectionStatus> =
  s.enumOf<DeletionProtectionStatus>(DeletionProtectionStatus);
