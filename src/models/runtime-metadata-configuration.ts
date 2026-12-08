import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RuntimeMetadataConfiguration = {
  /**
   * Enables MMDSv2 (microVM Metadata Service Version 2) requirement for the agent runtime. When set
   * to true, the runtime microVM will only accept MMDSv2 requests.
   */
  requireMmdsv2: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runtimeMetadataConfigurationSchema: Schema<RuntimeMetadataConfiguration> =
  s.object<RuntimeMetadataConfiguration>(
    {
      requireMmdsv2: s.boolean(),
      _keysMap: {
        requireMmdsv2: "requireMMDSV2",
      },
    },
    { additionalProperties: s.json() },
  );
