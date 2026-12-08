import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  promptFlowNodeInlineConfigurationSchema,
  type PromptFlowNodeInlineConfiguration,
} from "./prompt-flow-node-inline-configuration.js";
import {
  promptFlowNodeResourceConfigurationSchema,
  type PromptFlowNodeResourceConfiguration,
} from "./prompt-flow-node-resource-configuration.js";

/** Exactly one member is set. */
export type PromptFlowNodeSourceConfiguration = {
  resource?: PromptFlowNodeResourceConfiguration;
  inline?: PromptFlowNodeInlineConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const promptFlowNodeSourceConfigurationSchema: Schema<PromptFlowNodeSourceConfiguration> =
  s.object<PromptFlowNodeSourceConfiguration>(
    {
      resource: s.optional(s.lazy(() => promptFlowNodeResourceConfigurationSchema)),
      inline: s.optional(s.lazy(() => promptFlowNodeInlineConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
