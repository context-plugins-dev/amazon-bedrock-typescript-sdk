import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ProjectStageFilter = {
  Development: "DEVELOPMENT",
  Live: "LIVE",
  All: "ALL",
} as const;
export type ProjectStageFilter = (typeof ProjectStageFilter)[keyof typeof ProjectStageFilter] | (string & {});

export const projectStageFilterSchema: EnumSchema<ProjectStageFilter> =
  s.enumOf<ProjectStageFilter>(ProjectStageFilter);
