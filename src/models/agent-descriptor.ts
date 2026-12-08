import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AgentDescriptor = {
  /** The agent's alias ARN. */
  aliasArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentDescriptorSchema: Schema<AgentDescriptor> = s.object<AgentDescriptor>(
  {
    aliasArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
