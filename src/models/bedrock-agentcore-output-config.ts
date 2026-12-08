import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cloudWatchOutputConfigSchema, type CloudWatchOutputConfig } from "./cloud-watch-output-config.js";

/** Exactly one member is set. */
export type BedrockAgentcoreOutputConfig = {
  cloudWatchConfig?: CloudWatchOutputConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentcoreOutputConfigSchema: Schema<BedrockAgentcoreOutputConfig> =
  s.object<BedrockAgentcoreOutputConfig>(
    {
      cloudWatchConfig: s.optional(s.lazy(() => cloudWatchOutputConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
