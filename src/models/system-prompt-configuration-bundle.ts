import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SystemPromptConfigurationBundle = {
  /** The Amazon Resource Name (ARN) of the configuration bundle. */
  bundleArn: string;
  /** The version identifier of the configuration bundle. */
  versionId: string;
  /** The JSON path within the configuration bundle that contains the system prompt. */
  systemPromptJsonPath: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const systemPromptConfigurationBundleSchema: Schema<SystemPromptConfigurationBundle> =
  s.object<SystemPromptConfigurationBundle>(
    {
      bundleArn: s.string(),
      versionId: s.string(),
      systemPromptJsonPath: s.string(),
    },
    { additionalProperties: s.json() },
  );
