import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentRuntimeContentBlockSchema,
  type BedrockAgentRuntimeContentBlock,
} from "./bedrock-agent-runtime-content-block.js";
import { roleSchema, type Role } from "./role.js";

export type BedrockAgentRuntimeMessage = {
  /** The message's role. */
  role: Role;
  /** The message's content. */
  content: BedrockAgentRuntimeContentBlock[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimeMessageSchema: Schema<BedrockAgentRuntimeMessage> =
  s.object<BedrockAgentRuntimeMessage>(
    {
      role: roleSchema,
      content: s.array(s.lazy(() => bedrockAgentRuntimeContentBlockSchema)),
    },
    { additionalProperties: s.json() },
  );
