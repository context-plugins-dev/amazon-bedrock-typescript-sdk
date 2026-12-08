import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const BlueprintStageFilter = {
  Development: "DEVELOPMENT",
  Live: "LIVE",
  All: "ALL",
} as const;
export type BlueprintStageFilter =
  | (typeof BlueprintStageFilter)[keyof typeof BlueprintStageFilter]
  | (string & {});

export const blueprintStageFilterSchema: EnumSchema<BlueprintStageFilter> =
  s.enumOf<BlueprintStageFilter>(BlueprintStageFilter);
