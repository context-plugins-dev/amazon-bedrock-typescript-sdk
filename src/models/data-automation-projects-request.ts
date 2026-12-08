import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockDataAutomationTagSchema,
  type BedrockDataAutomationTag,
} from "./bedrock-data-automation-tag.js";
import {
  customOutputConfigurationSchema,
  type CustomOutputConfiguration,
} from "./custom-output-configuration.js";
import {
  dataAutomationLibraryConfigurationSchema,
  type DataAutomationLibraryConfiguration,
} from "./data-automation-library-configuration.js";
import { encryptionConfigurationSchema, type EncryptionConfiguration } from "./encryption-configuration.js";
import { overrideConfigurationSchema, type OverrideConfiguration } from "./override-configuration.js";
import { projectStageSchema, type ProjectStage } from "./project-stage.js";
import { projectTypeSchema, type ProjectType } from "./project-type.js";
import {
  standardOutputConfigurationSchema,
  type StandardOutputConfiguration,
} from "./standard-output-configuration.js";

export type DataAutomationProjectsRequest = {
  projectName: string;
  projectDescription?: string;
  projectStage?: ProjectStage;
  projectType?: ProjectType;
  standardOutputConfiguration: StandardOutputConfiguration;
  customOutputConfiguration?: CustomOutputConfiguration;
  overrideConfiguration?: OverrideConfiguration;
  dataAutomationLibraryConfiguration?: DataAutomationLibraryConfiguration;
  clientToken?: string;
  encryptionConfiguration?: EncryptionConfiguration;
  tags?: BedrockDataAutomationTag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataAutomationProjectsRequestSchema: Schema<DataAutomationProjectsRequest> =
  s.object<DataAutomationProjectsRequest>(
    {
      projectName: s.string(),
      projectDescription: s.optional(s.string()),
      projectStage: s.optional(s.lazy(() => projectStageSchema)),
      projectType: s.optional(s.lazy(() => projectTypeSchema)),
      standardOutputConfiguration: standardOutputConfigurationSchema,
      customOutputConfiguration: s.optional(s.lazy(() => customOutputConfigurationSchema)),
      overrideConfiguration: s.optional(s.lazy(() => overrideConfigurationSchema)),
      dataAutomationLibraryConfiguration: s.optional(s.lazy(() => dataAutomationLibraryConfigurationSchema)),
      clientToken: s.optional(s.string()),
      encryptionConfiguration: s.optional(s.lazy(() => encryptionConfigurationSchema)),
      tags: s.optional(s.array(s.lazy(() => bedrockDataAutomationTagSchema))),
    },
    { additionalProperties: s.json() },
  );
