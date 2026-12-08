import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The listing mode for the target. MCP resources for DEFAULT targets are cached at the control
 * plane for faster access. MCP resources for DYNAMIC targets are retrieved dynamically when listing
 * tools.
 */
export const ListingModeTargetSummary = {
  Default: "DEFAULT",
  Dynamic: "DYNAMIC",
} as const;
export type ListingModeTargetSummary =
  | (typeof ListingModeTargetSummary)[keyof typeof ListingModeTargetSummary]
  | (string & {});

export const listingModeTargetSummarySchema: EnumSchema<ListingModeTargetSummary> =
  s.enumOf<ListingModeTargetSummary>(ListingModeTargetSummary);
