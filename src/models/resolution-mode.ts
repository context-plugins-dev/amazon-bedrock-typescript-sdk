import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies how the resource target is resolved. */
export const ResolutionMode = {
  Public: "PUBLIC",
  InVpc: "IN_VPC",
} as const;
export type ResolutionMode = (typeof ResolutionMode)[keyof typeof ResolutionMode] | (string & {});

export const resolutionModeSchema: EnumSchema<ResolutionMode> = s.enumOf<ResolutionMode>(ResolutionMode);
