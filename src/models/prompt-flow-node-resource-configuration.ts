import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PromptFlowNodeResourceConfiguration = {
  /** The Amazon Resource Name (ARN) of the prompt from Prompt management. */
  promptArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const promptFlowNodeResourceConfigurationSchema: Schema<PromptFlowNodeResourceConfiguration> =
  s.object<PromptFlowNodeResourceConfiguration>(
    {
      promptArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
