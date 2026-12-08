import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { promptAgentResourceSchema, type PromptAgentResource } from "./prompt-agent-resource.js";

/** Exactly one member is set. */
export type PromptGenAiResource = {
  agent?: PromptAgentResource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const promptGenAiResourceSchema: Schema<PromptGenAiResource> = s.object<PromptGenAiResource>(
  {
    agent: s.optional(s.lazy(() => promptAgentResourceSchema)),
  },
  { additionalProperties: s.json() },
);
