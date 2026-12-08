import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stageDataAutomationConfigurationSchema,
  type StageDataAutomationConfiguration,
} from "./stage-data-automation-configuration.js";

export type DataAutomationConfiguration = {
  /** Data automation project arn. */
  dataAutomationProjectArn: string;
  /** Data automation stage. */
  stage?: StageDataAutomationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataAutomationConfigurationSchema: Schema<DataAutomationConfiguration> =
  s.object<DataAutomationConfiguration>(
    {
      dataAutomationProjectArn: s.string(),
      stage: s.optional(s.lazy(() => stageDataAutomationConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
