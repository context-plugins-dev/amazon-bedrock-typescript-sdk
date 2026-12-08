import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConfigurationBundleToolEntry = {
  /** The name of the tool. */
  toolName: string;
  /**
   * The JSON path within the configuration bundle's components that contains the tool description.
   */
  toolDescriptionJsonPath: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configurationBundleToolEntrySchema: Schema<ConfigurationBundleToolEntry> =
  s.object<ConfigurationBundleToolEntry>(
    {
      toolName: s.string(),
      toolDescriptionJsonPath: s.string(),
    },
    { additionalProperties: s.json() },
  );
