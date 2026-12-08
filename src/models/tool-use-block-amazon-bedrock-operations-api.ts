import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeToolUseBlockSchema, type TypeToolUseBlock } from "./type-tool-use-block.js";

export type ToolUseBlockAmazonBedrockOperationsApi = {
  /** The ID for the tool request. */
  toolUseId: string;
  /** The name of the tool that the model wants to use. */
  name: string;
  /** The input to pass to the tool. */
  input: Record<string, unknown>;
  /** The type for the tool request. */
  type?: TypeToolUseBlock;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const toolUseBlockAmazonBedrockOperationsApiSchema: Schema<ToolUseBlockAmazonBedrockOperationsApi> =
  s.object<ToolUseBlockAmazonBedrockOperationsApi>(
    {
      toolUseId: s.string(),
      name: s.string(),
      input: s.record(s.string(), s.unknown()),
      type: s.optional(s.lazy(() => typeToolUseBlockSchema)),
    },
    { additionalProperties: s.json() },
  );
