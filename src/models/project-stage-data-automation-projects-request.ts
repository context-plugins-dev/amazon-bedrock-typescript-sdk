import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Optional field to delete a specific DataAutomationProject stage */
export const ProjectStageDataAutomationProjectsRequest = {
  Development: "DEVELOPMENT",
  Live: "LIVE",
} as const;
export type ProjectStageDataAutomationProjectsRequest =
  | (typeof ProjectStageDataAutomationProjectsRequest)[keyof typeof ProjectStageDataAutomationProjectsRequest]
  | (string & {});

export const projectStageDataAutomationProjectsRequestSchema: EnumSchema<ProjectStageDataAutomationProjectsRequest> =
  s.enumOf<ProjectStageDataAutomationProjectsRequest>(ProjectStageDataAutomationProjectsRequest);
