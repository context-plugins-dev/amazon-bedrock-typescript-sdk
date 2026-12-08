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
  bedrockDataAutomationRuntimeInputConfigurationSchema,
  type BedrockDataAutomationRuntimeInputConfiguration,
} from "./bedrock-data-automation-runtime-input-configuration.js";
import {
  bedrockDataAutomationRuntimeOutputConfigurationSchema,
  type BedrockDataAutomationRuntimeOutputConfiguration,
} from "./bedrock-data-automation-runtime-output-configuration.js";
import {
  bedrockDataAutomationRuntimeTagSchema,
  type BedrockDataAutomationRuntimeTag,
} from "./bedrock-data-automation-runtime-tag.js";
import {
  dataAutomationConfigurationSchema,
  type DataAutomationConfiguration,
} from "./data-automation-configuration.js";
import {
  notificationConfigurationSchema,
  type NotificationConfiguration,
} from "./notification-configuration.js";

export type InvokeDataAutomationAsyncRequest = {
  /** Idempotency token. */
  clientToken?: string;
  inputConfiguration: BedrockDataAutomationRuntimeInputConfiguration;
  outputConfiguration: BedrockDataAutomationRuntimeOutputConfiguration;
  dataAutomationConfiguration?: DataAutomationConfiguration;
  encryptionConfiguration?: BedrockDataAutomationRuntimeEncryptionConfiguration;
  notificationConfiguration?: NotificationConfiguration;
  /** Blueprint list. */
  blueprints?: BedrockDataAutomationRuntimeBlueprint[];
  /** Data automation profile ARN */
  dataAutomationProfileArn: string;
  /** List of tags. */
  tags?: BedrockDataAutomationRuntimeTag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invokeDataAutomationAsyncRequestSchema: Schema<InvokeDataAutomationAsyncRequest> =
  s.object<InvokeDataAutomationAsyncRequest>(
    {
      clientToken: s.optional(s.string()),
      inputConfiguration: bedrockDataAutomationRuntimeInputConfigurationSchema,
      outputConfiguration: bedrockDataAutomationRuntimeOutputConfigurationSchema,
      dataAutomationConfiguration: s.optional(s.lazy(() => dataAutomationConfigurationSchema)),
      encryptionConfiguration: s.optional(
        s.lazy(() => bedrockDataAutomationRuntimeEncryptionConfigurationSchema),
      ),
      notificationConfiguration: s.optional(s.lazy(() => notificationConfigurationSchema)),
      blueprints: s.optional(s.array(s.lazy(() => bedrockDataAutomationRuntimeBlueprintSchema))),
      dataAutomationProfileArn: s.string(),
      tags: s.optional(s.array(s.lazy(() => bedrockDataAutomationRuntimeTagSchema))),
    },
    { additionalProperties: s.json() },
  );
