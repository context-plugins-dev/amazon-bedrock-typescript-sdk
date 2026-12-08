import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockDataAutomationTagSchema,
  type BedrockDataAutomationTag,
} from "./bedrock-data-automation-tag.js";
import {
  blueprintOptimizationObjectSchema,
  type BlueprintOptimizationObject,
} from "./blueprint-optimization-object.js";
import {
  blueprintOptimizationOutputConfigurationSchema,
  type BlueprintOptimizationOutputConfiguration,
} from "./blueprint-optimization-output-configuration.js";
import {
  blueprintOptimizationSampleSchema,
  type BlueprintOptimizationSample,
} from "./blueprint-optimization-sample.js";
import { encryptionConfigurationSchema, type EncryptionConfiguration } from "./encryption-configuration.js";

export type InvokeBlueprintOptimizationAsyncRequest = {
  blueprint: BlueprintOptimizationObject;
  /** List of Blueprint Optimization Samples */
  samples: BlueprintOptimizationSample[];
  outputConfiguration: BlueprintOptimizationOutputConfiguration;
  /** Data automation profile ARN */
  dataAutomationProfileArn: string;
  encryptionConfiguration?: EncryptionConfiguration;
  /** List of tags. */
  tags?: BedrockDataAutomationTag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invokeBlueprintOptimizationAsyncRequestSchema: Schema<InvokeBlueprintOptimizationAsyncRequest> =
  s.object<InvokeBlueprintOptimizationAsyncRequest>(
    {
      blueprint: blueprintOptimizationObjectSchema,
      samples: s.array(s.lazy(() => blueprintOptimizationSampleSchema)),
      outputConfiguration: blueprintOptimizationOutputConfigurationSchema,
      dataAutomationProfileArn: s.string(),
      encryptionConfiguration: s.optional(s.lazy(() => encryptionConfigurationSchema)),
      tags: s.optional(s.array(s.lazy(() => bedrockDataAutomationTagSchema))),
    },
    { additionalProperties: s.json() },
  );
