import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentcoreContentBlockSchema,
  type BedrockAgentcoreContentBlock,
} from "./bedrock-agentcore-content-block.js";
import {
  toolResultStructuredContentSchema,
  type ToolResultStructuredContent,
} from "./tool-result-structured-content.js";

export type CodeInterpreterResult = {
  /**
   * The textual content of the execution result. This includes standard output from the code
   * execution, such as print statements, console output, and text representations of results.
   */
  content: BedrockAgentcoreContentBlock[];
  structuredContent?: ToolResultStructuredContent;
  /**
   * Indicates whether the result represents an error. If true, the content contains error messages
   * or exception information. If false, the content contains successful execution results.
   */
  isError?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codeInterpreterResultSchema: Schema<CodeInterpreterResult> = s.object<CodeInterpreterResult>(
  {
    content: s.array(s.lazy(() => bedrockAgentcoreContentBlockSchema)),
    structuredContent: s.optional(s.lazy(() => toolResultStructuredContentSchema)),
    isError: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
