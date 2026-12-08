import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Status of blueprint match */
export const CustomOutputStatus = {
  Match: "MATCH",
  NoMatch: "NO_MATCH",
} as const;
export type CustomOutputStatus = (typeof CustomOutputStatus)[keyof typeof CustomOutputStatus] | (string & {});

export const customOutputStatusSchema: EnumSchema<CustomOutputStatus> =
  s.enumOf<CustomOutputStatus>(CustomOutputStatus);
