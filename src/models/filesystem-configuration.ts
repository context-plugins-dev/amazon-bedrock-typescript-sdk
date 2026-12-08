import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityProviderVolumeConfigurationSchema,
  type CapacityProviderVolumeConfiguration,
} from "./capacity-provider-volume-configuration.js";
import {
  efsAccessPointConfigurationSchema,
  type EfsAccessPointConfiguration,
} from "./efs-access-point-configuration.js";
import {
  s3FilesAccessPointConfigurationSchema,
  type S3FilesAccessPointConfiguration,
} from "./s3-files-access-point-configuration.js";
import {
  sessionStorageConfigurationSchema,
  type SessionStorageConfiguration,
} from "./session-storage-configuration.js";

/** Exactly one member is set. */
export type FilesystemConfiguration = {
  sessionStorage?: SessionStorageConfiguration;
  s3FilesAccessPoint?: S3FilesAccessPointConfiguration;
  efsAccessPoint?: EfsAccessPointConfiguration;
  capacityProviderVolume?: CapacityProviderVolumeConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filesystemConfigurationSchema: Schema<FilesystemConfiguration> =
  s.object<FilesystemConfiguration>(
    {
      sessionStorage: s.optional(s.lazy(() => sessionStorageConfigurationSchema)),
      s3FilesAccessPoint: s.optional(s.lazy(() => s3FilesAccessPointConfigurationSchema)),
      efsAccessPoint: s.optional(s.lazy(() => efsAccessPointConfigurationSchema)),
      capacityProviderVolume: s.optional(s.lazy(() => capacityProviderVolumeConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
