import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ProjectStage = {
  Development: "DEVELOPMENT",
  Live: "LIVE",
} as const;
export type ProjectStage = (typeof ProjectStage)[keyof typeof ProjectStage] | (string & {});

export const projectStageSchema: EnumSchema<ProjectStage> = s.enumOf<ProjectStage>(ProjectStage);
