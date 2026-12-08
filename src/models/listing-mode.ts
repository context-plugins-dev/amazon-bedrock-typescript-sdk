import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The listing mode for the MCP server target configuration. MCP resources for default targets are
 * cached at the control plane for faster access. MCP resources for dynamic targets will be
 * dynamically retrieved when listing tools.
 */
export const ListingMode = {
  Default: "DEFAULT",
  Dynamic: "DYNAMIC",
} as const;
export type ListingMode = (typeof ListingMode)[keyof typeof ListingMode] | (string & {});

export const listingModeSchema: EnumSchema<ListingMode> = s.enumOf<ListingMode>(ListingMode);
