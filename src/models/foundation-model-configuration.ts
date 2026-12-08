import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentRuntimeBedrockFoundationModelConfigurationSchema,
  type BedrockAgentRuntimeBedrockFoundationModelConfiguration,
} from "./bedrock-agent-runtime-bedrock-foundation-model-configuration.js";
import {
  mantleFoundationModelConfigurationSchema,
  type MantleFoundationModelConfiguration,
} from "./mantle-foundation-model-configuration.js";
import {
  typeFoundationModelConfigurationSchema,
  type TypeFoundationModelConfiguration,
} from "./type-foundation-model-configuration.js";

export type FoundationModelConfiguration = {
  /** The type of foundation model configuration. */
  type: TypeFoundationModelConfiguration;
  bedrockFoundationModelConfiguration?: BedrockAgentRuntimeBedrockFoundationModelConfiguration;
  mantleFoundationModelConfiguration?: MantleFoundationModelConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const foundationModelConfigurationSchema: Schema<FoundationModelConfiguration> =
  s.object<FoundationModelConfiguration>(
    {
      type: typeFoundationModelConfigurationSchema,
      bedrockFoundationModelConfiguration: s.optional(
        s.lazy(() => bedrockAgentRuntimeBedrockFoundationModelConfigurationSchema),
      ),
      mantleFoundationModelConfiguration: s.optional(s.lazy(() => mantleFoundationModelConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
