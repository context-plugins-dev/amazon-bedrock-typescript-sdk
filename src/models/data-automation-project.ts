import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customOutputConfigurationSchema,
  type CustomOutputConfiguration,
} from "./custom-output-configuration.js";
import {
  dataAutomationLibraryConfigurationSchema,
  type DataAutomationLibraryConfiguration,
} from "./data-automation-library-configuration.js";
import { overrideConfigurationSchema, type OverrideConfiguration } from "./override-configuration.js";
import { projectStageSchema, type ProjectStage } from "./project-stage.js";
import { projectTypeSchema, type ProjectType } from "./project-type.js";
import {
  standardOutputConfigurationSchema,
  type StandardOutputConfiguration,
} from "./standard-output-configuration.js";
import {
  statusAmazonBedrockDataAutomationProjectsApiSchema,
  type StatusAmazonBedrockDataAutomationProjectsApi,
} from "./status-amazon-bedrock-data-automation-projects-api.js";

export type DataAutomationProject = {
  projectArn: string;
  creationTime: Date;
  lastModifiedTime: Date;
  projectName: string;
  projectStage?: ProjectStage;
  projectType?: ProjectType;
  projectDescription?: string;
  standardOutputConfiguration?: StandardOutputConfiguration;
  customOutputConfiguration?: CustomOutputConfiguration;
  overrideConfiguration?: OverrideConfiguration;
  dataAutomationLibraryConfiguration?: DataAutomationLibraryConfiguration;
  status: StatusAmazonBedrockDataAutomationProjectsApi;
  kmsKeyId?: string;
  kmsEncryptionContext?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataAutomationProjectSchema: Schema<DataAutomationProject> = s.object<DataAutomationProject>(
  {
    projectArn: s.string(),
    creationTime: s.dateTime(),
    lastModifiedTime: s.dateTime(),
    projectName: s.string(),
    projectStage: s.optional(s.lazy(() => projectStageSchema)),
    projectType: s.optional(s.lazy(() => projectTypeSchema)),
    projectDescription: s.optional(s.string()),
    standardOutputConfiguration: s.optional(s.lazy(() => standardOutputConfigurationSchema)),
    customOutputConfiguration: s.optional(s.lazy(() => customOutputConfigurationSchema)),
    overrideConfiguration: s.optional(s.lazy(() => overrideConfigurationSchema)),
    dataAutomationLibraryConfiguration: s.optional(s.lazy(() => dataAutomationLibraryConfigurationSchema)),
    status: statusAmazonBedrockDataAutomationProjectsApiSchema,
    kmsKeyId: s.optional(s.string()),
    kmsEncryptionContext: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
