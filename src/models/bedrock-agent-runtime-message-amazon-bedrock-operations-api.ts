import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentRuntimeContentBlockSchema,
  type BedrockAgentRuntimeContentBlock,
} from "./bedrock-agent-runtime-content-block.js";
import {
  roleBedrockAgentRuntimeMessageSchema,
  type RoleBedrockAgentRuntimeMessage,
} from "./role-bedrock-agent-runtime-message.js";

export type BedrockAgentRuntimeMessageAmazonBedrockOperationsApi = {
  /** The message's role. */
  role: RoleBedrockAgentRuntimeMessage;
  /** The message's content. */
  content: BedrockAgentRuntimeContentBlock[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimeMessageAmazonBedrockOperationsApiSchema: Schema<BedrockAgentRuntimeMessageAmazonBedrockOperationsApi> =
  s.object<BedrockAgentRuntimeMessageAmazonBedrockOperationsApi>(
    {
      role: roleBedrockAgentRuntimeMessageSchema,
      content: s.array(s.lazy(() => bedrockAgentRuntimeContentBlockSchema)),
    },
    { additionalProperties: s.json() },
  );
