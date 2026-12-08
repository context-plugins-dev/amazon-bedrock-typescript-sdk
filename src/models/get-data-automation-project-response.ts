import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataAutomationProjectSchema, type DataAutomationProject } from "./data-automation-project.js";

export type GetDataAutomationProjectResponse = {
  project: DataAutomationProject;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDataAutomationProjectResponseSchema: Schema<GetDataAutomationProjectResponse> =
  s.object<GetDataAutomationProjectResponse>(
    {
      project: dataAutomationProjectSchema,
    },
    { additionalProperties: s.json() },
  );
