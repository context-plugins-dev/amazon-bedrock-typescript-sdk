import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { toolDescriptionInputSchema, type ToolDescriptionInput } from "./tool-description-input.js";

export type ToolDescriptionTextInput = {
  /** The list of tool descriptions to optimize. */
  tools: ToolDescriptionInput[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const toolDescriptionTextInputSchema: Schema<ToolDescriptionTextInput> =
  s.object<ToolDescriptionTextInput>(
    {
      tools: s.array(s.lazy(() => toolDescriptionInputSchema)),
    },
    { additionalProperties: s.json() },
  );
