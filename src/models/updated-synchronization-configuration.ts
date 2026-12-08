import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  synchronizationConfigurationSchema,
  type SynchronizationConfiguration,
} from "./synchronization-configuration.js";

export type UpdatedSynchronizationConfiguration = {
  optionalValue?: SynchronizationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatedSynchronizationConfigurationSchema: Schema<UpdatedSynchronizationConfiguration> =
  s.object<UpdatedSynchronizationConfiguration>(
    {
      optionalValue: s.optional(s.lazy(() => synchronizationConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
