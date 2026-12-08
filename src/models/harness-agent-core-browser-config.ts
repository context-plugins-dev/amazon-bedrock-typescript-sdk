import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HarnessAgentCoreBrowserConfig = {
  /** If not populated, the built-in Browser ARN is used. */
  browserArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessAgentCoreBrowserConfigSchema: Schema<HarnessAgentCoreBrowserConfig> =
  s.object<HarnessAgentCoreBrowserConfig>(
    {
      browserArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
