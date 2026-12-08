import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  configurationBundleToolEntrySchema,
  type ConfigurationBundleToolEntry,
} from "./configuration-bundle-tool-entry.js";

export type ToolDescriptionConfigurationBundle = {
  /** The Amazon Resource Name (ARN) of the configuration bundle. */
  bundleArn: string;
  /** The version identifier of the configuration bundle. */
  versionId: string;
  /** The list of tool entries mapping tool names to their JSON paths within the bundle. */
  tools: ConfigurationBundleToolEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const toolDescriptionConfigurationBundleSchema: Schema<ToolDescriptionConfigurationBundle> =
  s.object<ToolDescriptionConfigurationBundle>(
    {
      bundleArn: s.string(),
      versionId: s.string(),
      tools: s.array(s.lazy(() => configurationBundleToolEntrySchema)),
    },
    { additionalProperties: s.json() },
  );
