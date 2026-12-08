import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { projectStageSchema, type ProjectStage } from "./project-stage.js";
import { projectTypeSchema, type ProjectType } from "./project-type.js";

export type DataAutomationProjectSummary = {
  projectArn: string;
  projectStage?: ProjectStage;
  projectType?: ProjectType;
  projectName?: string;
  creationTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataAutomationProjectSummarySchema: Schema<DataAutomationProjectSummary> =
  s.object<DataAutomationProjectSummary>(
    {
      projectArn: s.string(),
      projectStage: s.optional(s.lazy(() => projectStageSchema)),
      projectType: s.optional(s.lazy(() => projectTypeSchema)),
      projectName: s.optional(s.string()),
      creationTime: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
