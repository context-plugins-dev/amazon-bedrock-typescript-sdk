import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HumanWorkflowConfig = {
  /** The Amazon Resource Number (ARN) for the flow definition */
  flowDefinitionArn: string;
  /** Instructions for the flow definition */
  instructions?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const humanWorkflowConfigSchema: Schema<HumanWorkflowConfig> = s.object<HumanWorkflowConfig>(
  {
    flowDefinitionArn: s.string(),
    instructions: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
