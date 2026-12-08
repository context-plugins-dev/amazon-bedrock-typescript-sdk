import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockDataAutomationRuntimeBlueprintSchema,
  type BedrockDataAutomationRuntimeBlueprint,
} from "./bedrock-data-automation-runtime-blueprint.js";
import {
  bedrockDataAutomationRuntimeEncryptionConfigurationSchema,
  type BedrockDataAutomationRuntimeEncryptionConfiguration,
} from "./bedrock-data-automation-runtime-encryption-configuration.js";
import {
  bedrockDataAutomationRuntimeOutputConfigurationSchema,
  type BedrockDataAutomationRuntimeOutputConfiguration,
} from "./bedrock-data-automation-runtime-output-configuration.js";
import {
  dataAutomationConfigurationSchema,
  type DataAutomationConfiguration,
} from "./data-automation-configuration.js";
import { syncInputConfigurationSchema, type SyncInputConfiguration } from "./sync-input-configuration.js";

export type InvokeDataAutomationRequest = {
  inputConfiguration: SyncInputConfiguration;
  dataAutomationConfiguration?: DataAutomationConfiguration;
  /** Blueprint list. */
  blueprints?: BedrockDataAutomationRuntimeBlueprint[];
  /** Data automation profile ARN */
  dataAutomationProfileArn: string;
  encryptionConfiguration?: BedrockDataAutomationRuntimeEncryptionConfiguration;
  outputConfiguration?: BedrockDataAutomationRuntimeOutputConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invokeDataAutomationRequestSchema: Schema<InvokeDataAutomationRequest> =
  s.object<InvokeDataAutomationRequest>(
    {
      inputConfiguration: syncInputConfigurationSchema,
      dataAutomationConfiguration: s.optional(s.lazy(() => dataAutomationConfigurationSchema)),
      blueprints: s.optional(s.array(s.lazy(() => bedrockDataAutomationRuntimeBlueprintSchema))),
      dataAutomationProfileArn: s.string(),
      encryptionConfiguration: s.optional(
        s.lazy(() => bedrockDataAutomationRuntimeEncryptionConfigurationSchema),
      ),
      outputConfiguration: s.optional(s.lazy(() => bedrockDataAutomationRuntimeOutputConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
