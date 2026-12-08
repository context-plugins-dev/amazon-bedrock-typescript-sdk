import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonBedrockConverseApiSchema,
  type StatusAmazonBedrockConverseApi,
} from "./status-amazon-bedrock-converse-api.js";
import { toolResultContentBlockSchema, type ToolResultContentBlock } from "./tool-result-content-block.js";

export type ToolResultBlock = {
  /** The ID of the tool request that this is the result for. */
  toolUseId: string;
  /** The content for tool result content block. */
  content: ToolResultContentBlock[];
  /**
   * The status for the tool result content block. This field is only supported by Amazon Nova and
   * Anthropic Claude 3 and 4 models.
   */
  status?: StatusAmazonBedrockConverseApi;
  /** The type for the tool result content block. */
  type?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const toolResultBlockSchema: Schema<ToolResultBlock> = s.object<ToolResultBlock>(
  {
    toolUseId: s.string(),
    content: s.array(s.lazy(() => toolResultContentBlockSchema)),
    status: s.optional(s.lazy(() => statusAmazonBedrockConverseApiSchema)),
    type: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
