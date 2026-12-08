import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ebsVolumeConfigurationSchema, type EbsVolumeConfiguration } from "./ebs-volume-configuration.js";

/** Exactly one member is set. */
export type VolumeConfiguration = {
  ebsConfiguration?: EbsVolumeConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const volumeConfigurationSchema: Schema<VolumeConfiguration> = s.object<VolumeConfiguration>(
  {
    ebsConfiguration: s.optional(s.lazy(() => ebsVolumeConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
