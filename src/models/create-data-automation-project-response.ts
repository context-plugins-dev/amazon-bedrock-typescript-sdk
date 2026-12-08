import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { projectStageSchema, type ProjectStage } from "./project-stage.js";
import {
  statusAmazonBedrockDataAutomationProjectsApiSchema,
  type StatusAmazonBedrockDataAutomationProjectsApi,
} from "./status-amazon-bedrock-data-automation-projects-api.js";

export type CreateDataAutomationProjectResponse = {
  projectArn: string;
  projectStage?: ProjectStage;
  status?: StatusAmazonBedrockDataAutomationProjectsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDataAutomationProjectResponseSchema: Schema<CreateDataAutomationProjectResponse> =
  s.object<CreateDataAutomationProjectResponse>(
    {
      projectArn: s.string(),
      projectStage: s.optional(s.lazy(() => projectStageSchema)),
      status: s.optional(s.lazy(() => statusAmazonBedrockDataAutomationProjectsApiSchema)),
    },
    { additionalProperties: s.json() },
  );
