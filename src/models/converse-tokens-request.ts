import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  messageAmazonBedrockOperationsApiSchema,
  type MessageAmazonBedrockOperationsApi,
} from "./message-amazon-bedrock-operations-api.js";
import { systemContentBlockSchema, type SystemContentBlock } from "./system-content-block.js";
import { toolConfigurationSchema, type ToolConfiguration } from "./tool-configuration.js";

export type ConverseTokensRequest = {
  /** An array of messages to count tokens for. */
  messages?: MessageAmazonBedrockOperationsApi[];
  /**
   * The system content blocks to count tokens for. System content provides instructions or context
   * to the model about how it should behave or respond. The token count will include any system
   * content provided.
   */
  system?: SystemContentBlock[];
  toolConfig?: ToolConfiguration;
  /**
   * The additionalModelRequestFields of Converse input request to count tokens for. Use this field
   * when you want to pass additional parameters that the model supports.
   */
  additionalModelRequestFields?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const converseTokensRequestSchema: Schema<ConverseTokensRequest> = s.object<ConverseTokensRequest>(
  {
    messages: s.optional(s.array(s.lazy(() => messageAmazonBedrockOperationsApiSchema))),
    system: s.optional(s.array(s.lazy(() => systemContentBlockSchema))),
    toolConfig: s.optional(s.lazy(() => toolConfigurationSchema)),
    additionalModelRequestFields: s.optional(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);
