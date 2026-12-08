import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusToolResultBlockSchema, type StatusToolResultBlock } from "./status-tool-result-block.js";
import { toolResultContentBlockSchema, type ToolResultContentBlock } from "./tool-result-content-block.js";

export type ToolResultBlockAmazonBedrockOperationsApi = {
  /** The ID of the tool request that this is the result for. */
  toolUseId: string;
  /** The content for tool result content block. */
  content: ToolResultContentBlock[];
  /**
   * The status for the tool result content block. This field is only supported by Amazon Nova and
   * Anthropic Claude 3 and 4 models.
   */
  status?: StatusToolResultBlock;
  /** The type for the tool result content block. */
  type?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const toolResultBlockAmazonBedrockOperationsApiSchema: Schema<ToolResultBlockAmazonBedrockOperationsApi> =
  s.object<ToolResultBlockAmazonBedrockOperationsApi>(
    {
      toolUseId: s.string(),
      content: s.array(s.lazy(() => toolResultContentBlockSchema)),
      status: s.optional(s.lazy(() => statusToolResultBlockSchema)),
      type: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
