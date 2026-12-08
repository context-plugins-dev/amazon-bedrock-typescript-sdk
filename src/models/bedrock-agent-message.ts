import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentContentBlockSchema,
  type BedrockAgentContentBlock,
} from "./bedrock-agent-content-block.js";
import {
  roleAmazonBedrockFlowsApiSchema,
  type RoleAmazonBedrockFlowsApi,
} from "./role-amazon-bedrock-flows-api.js";

export type BedrockAgentMessage = {
  /** The role that the message belongs to. */
  role: RoleAmazonBedrockFlowsApi;
  /** The content in the message. */
  content: BedrockAgentContentBlock[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentMessageSchema: Schema<BedrockAgentMessage> = s.object<BedrockAgentMessage>(
  {
    role: roleAmazonBedrockFlowsApiSchema,
    content: s.array(s.lazy(() => bedrockAgentContentBlockSchema)),
  },
  { additionalProperties: s.json() },
);
