import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  projectStageDataAutomationProjectsRequestSchema,
  type ProjectStageDataAutomationProjectsRequest,
} from "./project-stage-data-automation-projects-request.js";

export type DataAutomationProjectsRequestGetDataAutomationProject = {
  /** Optional field to delete a specific DataAutomationProject stage */
  projectStage?: ProjectStageDataAutomationProjectsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataAutomationProjectsRequestGetDataAutomationProjectSchema: Schema<DataAutomationProjectsRequestGetDataAutomationProject> =
  s.object<DataAutomationProjectsRequestGetDataAutomationProject>(
    {
      projectStage: s.optional(s.lazy(() => projectStageDataAutomationProjectsRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
