import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentRuntimeExternalSourcesRetrieveAndGenerateConfigurationSchema,
  type BedrockAgentRuntimeExternalSourcesRetrieveAndGenerateConfiguration,
} from "./bedrock-agent-runtime-external-sources-retrieve-and-generate-configuration.js";
import {
  bedrockAgentRuntimeKnowledgeBaseRetrieveAndGenerateConfigurationSchema,
  type BedrockAgentRuntimeKnowledgeBaseRetrieveAndGenerateConfiguration,
} from "./bedrock-agent-runtime-knowledge-base-retrieve-and-generate-configuration.js";
import {
  typeBedrockAgentRuntimeRetrieveAndGenerateConfigurationSchema,
  type TypeBedrockAgentRuntimeRetrieveAndGenerateConfiguration,
} from "./type-bedrock-agent-runtime-retrieve-and-generate-configuration.js";

export type BedrockAgentRuntimeRetrieveAndGenerateConfiguration = {
  /**
   * The type of resource that contains your data for retrieving information and generating
   * responses. If you choose to use EXTERNAL_SOURCES, then currently only Anthropic Claude 3 Sonnet
   * models for knowledge bases are supported.
   */
  type: TypeBedrockAgentRuntimeRetrieveAndGenerateConfiguration;
  knowledgeBaseConfiguration?: BedrockAgentRuntimeKnowledgeBaseRetrieveAndGenerateConfiguration;
  externalSourcesConfiguration?: BedrockAgentRuntimeExternalSourcesRetrieveAndGenerateConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimeRetrieveAndGenerateConfigurationSchema: Schema<BedrockAgentRuntimeRetrieveAndGenerateConfiguration> =
  s.object<BedrockAgentRuntimeRetrieveAndGenerateConfiguration>(
    {
      type: typeBedrockAgentRuntimeRetrieveAndGenerateConfigurationSchema,
      knowledgeBaseConfiguration: s.optional(
        s.lazy(() => bedrockAgentRuntimeKnowledgeBaseRetrieveAndGenerateConfigurationSchema),
      ),
      externalSourcesConfiguration: s.optional(
        s.lazy(() => bedrockAgentRuntimeExternalSourcesRetrieveAndGenerateConfigurationSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
