import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceConfiguration = {
  /** The minimum amount of memory, in mebibytes, to allocate to the AgentCore Runtime. */
  minimumMemoryInMiB: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceConfigurationSchema: Schema<ResourceConfiguration> = s.object<ResourceConfiguration>(
  {
    minimumMemoryInMiB: s.int(),
  },
  { additionalProperties: s.json() },
);
