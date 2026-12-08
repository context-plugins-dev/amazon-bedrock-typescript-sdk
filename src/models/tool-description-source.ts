import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  toolDescriptionConfigurationBundleSchema,
  type ToolDescriptionConfigurationBundle,
} from "./tool-description-configuration-bundle.js";
import {
  toolDescriptionTextInputSchema,
  type ToolDescriptionTextInput,
} from "./tool-description-text-input.js";

/** Exactly one member is set. */
export type ToolDescriptionSource = {
  toolDescriptionText?: ToolDescriptionTextInput;
  configurationBundle?: ToolDescriptionConfigurationBundle;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const toolDescriptionSourceSchema: Schema<ToolDescriptionSource> = s.object<ToolDescriptionSource>(
  {
    toolDescriptionText: s.optional(s.lazy(() => toolDescriptionTextInputSchema)),
    configurationBundle: s.optional(s.lazy(() => toolDescriptionConfigurationBundleSchema)),
  },
  { additionalProperties: s.json() },
);
