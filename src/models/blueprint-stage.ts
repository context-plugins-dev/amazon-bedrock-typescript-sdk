import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const BlueprintStage = {
  Development: "DEVELOPMENT",
  Live: "LIVE",
} as const;
export type BlueprintStage = (typeof BlueprintStage)[keyof typeof BlueprintStage] | (string & {});

export const blueprintStageSchema: EnumSchema<BlueprintStage> = s.enumOf<BlueprintStage>(BlueprintStage);
