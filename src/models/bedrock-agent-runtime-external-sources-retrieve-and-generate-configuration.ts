import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentRuntimeExternalSourcesGenerationConfigurationSchema,
  type BedrockAgentRuntimeExternalSourcesGenerationConfiguration,
} from "./bedrock-agent-runtime-external-sources-generation-configuration.js";
import { externalSourceSchema, type ExternalSource } from "./external-source.js";

export type BedrockAgentRuntimeExternalSourcesRetrieveAndGenerateConfiguration = {
  /**
   * The model Amazon Resource Name (ARN) for the external source wrapper object in the
   * retrieveAndGenerate function.
   */
  modelArn: string;
  /** The document for the external source wrapper object in the retrieveAndGenerate function. */
  sources: ExternalSource[];
  generationConfiguration?: BedrockAgentRuntimeExternalSourcesGenerationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimeExternalSourcesRetrieveAndGenerateConfigurationSchema: Schema<BedrockAgentRuntimeExternalSourcesRetrieveAndGenerateConfiguration> =
  s.object<BedrockAgentRuntimeExternalSourcesRetrieveAndGenerateConfiguration>(
    {
      modelArn: s.string(),
      sources: s.array(s.lazy(() => externalSourceSchema)),
      generationConfiguration: s.optional(
        s.lazy(() => bedrockAgentRuntimeExternalSourcesGenerationConfigurationSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
