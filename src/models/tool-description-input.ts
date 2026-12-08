import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { toolDescriptionConfigSchema, type ToolDescriptionConfig } from "./tool-description-config.js";

export type ToolDescriptionInput = {
  /** The name of the tool. */
  toolName: string;
  /** Exactly one member is set. */
  toolDescription: ToolDescriptionConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const toolDescriptionInputSchema: Schema<ToolDescriptionInput> = s.object<ToolDescriptionInput>(
  {
    toolName: s.string(),
    toolDescription: toolDescriptionConfigSchema,
  },
  { additionalProperties: s.json() },
);
