import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { toolChoiceSchema, type ToolChoice } from "./tool-choice.js";
import { toolSchema, type Tool } from "./tool.js";

export type ToolConfiguration = {
  /** An array of tools that you want to pass to a model. */
  tools: Tool[];
  /** Exactly one member is set. */
  toolChoice?: ToolChoice;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const toolConfigurationSchema: Schema<ToolConfiguration> = s.object<ToolConfiguration>(
  {
    tools: s.array(s.lazy(() => toolSchema)),
    toolChoice: s.optional(s.lazy(() => toolChoiceSchema)),
  },
  { additionalProperties: s.json() },
);
