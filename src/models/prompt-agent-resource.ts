import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PromptAgentResource = {
  /** The ARN of the agent with which to use the prompt. */
  agentIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const promptAgentResourceSchema: Schema<PromptAgentResource> = s.object<PromptAgentResource>(
  {
    agentIdentifier: s.string(),
  },
  { additionalProperties: s.json() },
);
