import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fromUrlSynchronizationConfigurationSchema,
  type FromUrlSynchronizationConfiguration,
} from "./from-url-synchronization-configuration.js";

export type SynchronizationConfiguration = {
  fromUrl?: FromUrlSynchronizationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const synchronizationConfigurationSchema: Schema<SynchronizationConfiguration> =
  s.object<SynchronizationConfiguration>(
    {
      fromUrl: s.optional(s.lazy(() => fromUrlSynchronizationConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
