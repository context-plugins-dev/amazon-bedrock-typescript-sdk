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
import { encryptionConfigurationSchema, type EncryptionConfiguration } from "./encryption-configuration.js";
import { overrideConfigurationSchema, type OverrideConfiguration } from "./override-configuration.js";
import { projectStageSchema, type ProjectStage } from "./project-stage.js";
import {
  standardOutputConfigurationSchema,
  type StandardOutputConfiguration,
} from "./standard-output-configuration.js";

export type DataAutomationProjectsRequestUpdateDataAutomationProject = {
  projectStage?: ProjectStage;
  projectDescription?: string;
  standardOutputConfiguration: StandardOutputConfiguration;
  customOutputConfiguration?: CustomOutputConfiguration;
  overrideConfiguration?: OverrideConfiguration;
  dataAutomationLibraryConfiguration?: DataAutomationLibraryConfiguration;
  encryptionConfiguration?: EncryptionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataAutomationProjectsRequestUpdateDataAutomationProjectSchema: Schema<DataAutomationProjectsRequestUpdateDataAutomationProject> =
  s.object<DataAutomationProjectsRequestUpdateDataAutomationProject>(
    {
      projectStage: s.optional(s.lazy(() => projectStageSchema)),
      projectDescription: s.optional(s.string()),
      standardOutputConfiguration: standardOutputConfigurationSchema,
      customOutputConfiguration: s.optional(s.lazy(() => customOutputConfigurationSchema)),
      overrideConfiguration: s.optional(s.lazy(() => overrideConfigurationSchema)),
      dataAutomationLibraryConfiguration: s.optional(s.lazy(() => dataAutomationLibraryConfigurationSchema)),
      encryptionConfiguration: s.optional(s.lazy(() => encryptionConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
