import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CapacityProviderVolumeConfiguration = {
  /**
   * The logical name of the capacity provider volume to mount. This name must match a volume that
   * is defined in the capacity provider's list of volumes.
   */
  volumeName: string;
  /**
   * The mount path for the capacity provider volume inside the AgentCore Runtime. The path must be
   * under /mnt with exactly one subdirectory level (for example, /mnt/data).
   */
  mountPath: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityProviderVolumeConfigurationSchema: Schema<CapacityProviderVolumeConfiguration> =
  s.object<CapacityProviderVolumeConfiguration>(
    {
      volumeName: s.string(),
      mountPath: s.string(),
    },
    { additionalProperties: s.json() },
  );
