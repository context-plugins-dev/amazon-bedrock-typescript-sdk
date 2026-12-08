import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { projectStageSchema, type ProjectStage } from "./project-stage.js";

export type DataAutomationProjectFilter = {
  projectArn: string;
  projectStage?: ProjectStage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataAutomationProjectFilterSchema: Schema<DataAutomationProjectFilter> =
  s.object<DataAutomationProjectFilter>(
    {
      projectArn: s.string(),
      projectStage: s.optional(s.lazy(() => projectStageSchema)),
    },
    { additionalProperties: s.json() },
  );
