import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ephemeralEbsVolumeConfigurationSchema,
  type EphemeralEbsVolumeConfiguration,
} from "./ephemeral-ebs-volume-configuration.js";

export type EphemeralBlockDeviceMapping = {
  /** The device name, for example /dev/sdh or xvdh. */
  deviceName?: string;
  /**
   * The virtual device name (ephemeralN). Instance store volumes are numbered starting from 0. The
   * number of available instance store volumes depends on the instance type. After you connect to
   * the instance, you must mount the volume.
   */
  virtualName?: string;
  ebs?: EphemeralEbsVolumeConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ephemeralBlockDeviceMappingSchema: Schema<EphemeralBlockDeviceMapping> =
  s.object<EphemeralBlockDeviceMapping>(
    {
      deviceName: s.optional(s.string()),
      virtualName: s.optional(s.string()),
      ebs: s.optional(s.lazy(() => ephemeralEbsVolumeConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
