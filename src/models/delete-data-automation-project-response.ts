import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonBedrockDataAutomationProjectsApiSchema,
  type StatusAmazonBedrockDataAutomationProjectsApi,
} from "./status-amazon-bedrock-data-automation-projects-api.js";

export type DeleteDataAutomationProjectResponse = {
  projectArn: string;
  status?: StatusAmazonBedrockDataAutomationProjectsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDataAutomationProjectResponseSchema: Schema<DeleteDataAutomationProjectResponse> =
  s.object<DeleteDataAutomationProjectResponse>(
    {
      projectArn: s.string(),
      status: s.optional(s.lazy(() => statusAmazonBedrockDataAutomationProjectsApiSchema)),
    },
    { additionalProperties: s.json() },
  );
