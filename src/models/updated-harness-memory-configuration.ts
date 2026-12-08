import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  harnessMemoryConfigurationSchema,
  type HarnessMemoryConfiguration,
} from "./harness-memory-configuration.js";

export type UpdatedHarnessMemoryConfiguration = {
  /** Exactly one member is set. */
  optionalValue?: HarnessMemoryConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatedHarnessMemoryConfigurationSchema: Schema<UpdatedHarnessMemoryConfiguration> =
  s.object<UpdatedHarnessMemoryConfiguration>(
    {
      optionalValue: s.optional(s.lazy(() => harnessMemoryConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
