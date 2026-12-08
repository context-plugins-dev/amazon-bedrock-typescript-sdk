import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Target stage to copy to */
export const TargetStage = {
  Development: "DEVELOPMENT",
  Live: "LIVE",
} as const;
export type TargetStage = (typeof TargetStage)[keyof typeof TargetStage] | (string & {});

export const targetStageSchema: EnumSchema<TargetStage> = s.enumOf<TargetStage>(TargetStage);
