import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Optional field to get a specific Blueprint stage */
export const BlueprintStageBlueprintsRequest = {
  Development: "DEVELOPMENT",
  Live: "LIVE",
} as const;
export type BlueprintStageBlueprintsRequest =
  | (typeof BlueprintStageBlueprintsRequest)[keyof typeof BlueprintStageBlueprintsRequest]
  | (string & {});

export const blueprintStageBlueprintsRequestSchema: EnumSchema<BlueprintStageBlueprintsRequest> =
  s.enumOf<BlueprintStageBlueprintsRequest>(BlueprintStageBlueprintsRequest);
