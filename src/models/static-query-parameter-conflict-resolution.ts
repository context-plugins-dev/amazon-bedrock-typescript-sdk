import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Controls precedence when a client request supplies a query parameter whose name matches a
 * configured static query parameter. If not set, defaults to CLIENT_OVERRIDE: CLIENT_OVERRIDE - The
 * client-supplied value overrides the configured static value for that parameter name.
 * STATIC_OVERRIDE - The configured static value is retained, overriding the client-supplied value
 * for that parameter name.
 */
export const StaticQueryParameterConflictResolution = {
  ClientOverride: "CLIENT_OVERRIDE",
  StaticOverride: "STATIC_OVERRIDE",
} as const;
export type StaticQueryParameterConflictResolution =
  | (typeof StaticQueryParameterConflictResolution)[keyof typeof StaticQueryParameterConflictResolution]
  | (string & {});

export const staticQueryParameterConflictResolutionSchema: EnumSchema<StaticQueryParameterConflictResolution> =
  s.enumOf<StaticQueryParameterConflictResolution>(StaticQueryParameterConflictResolution);
