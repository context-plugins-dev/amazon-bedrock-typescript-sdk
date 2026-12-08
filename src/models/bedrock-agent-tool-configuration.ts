import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bedrockAgentToolSchema, type BedrockAgentTool } from "./bedrock-agent-tool.js";
import { toolChoiceSchema, type ToolChoice } from "./tool-choice.js";

export type BedrockAgentToolConfiguration = {
  /** An array of tools to pass to a model. */
  tools: BedrockAgentTool[];
  /** Exactly one member is set. */
  toolChoice?: ToolChoice;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentToolConfigurationSchema: Schema<BedrockAgentToolConfiguration> =
  s.object<BedrockAgentToolConfiguration>(
    {
      tools: s.array(s.lazy(() => bedrockAgentToolSchema)),
      toolChoice: s.optional(s.lazy(() => toolChoiceSchema)),
    },
    { additionalProperties: s.json() },
  );
