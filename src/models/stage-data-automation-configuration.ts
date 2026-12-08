import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Data automation stage. */
export const StageDataAutomationConfiguration = {
  Live: "LIVE",
  Development: "DEVELOPMENT",
} as const;
export type StageDataAutomationConfiguration =
  | (typeof StageDataAutomationConfiguration)[keyof typeof StageDataAutomationConfiguration]
  | (string & {});

export const stageDataAutomationConfigurationSchema: EnumSchema<StageDataAutomationConfiguration> =
  s.enumOf<StageDataAutomationConfiguration>(StageDataAutomationConfiguration);
