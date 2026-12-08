import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { volumeTypeSchema, type VolumeType } from "./volume-type.js";

export type RootVolumeConfiguration = {
  /** The Amazon EBS volume type. If you do not specify a type, the default is gp3. */
  volumeType?: VolumeType;
  /**
   * The number of IOPS to provision. For gp3, io1, and io2 volumes, this is the number of IOPS
   * provisioned for the volume. For gp2 volumes, this sets the baseline IOPS performance. It also
   * controls the rate at which the volume accumulates I/O credits for bursting. Supported values:
   * gp3, 3,000–80,000; io1, 100–64,000; io2, 100–256,000.
   */
  iops?: number;
  /**
   * The throughput to provision, in MiB/s. Valid only for gp3 volumes. Valid range: 125–2,000
   * MiB/s.
   */
  throughput?: number;
  /**
   * Specifies whether to encrypt the volume. Encrypted volumes can be attached only to instances
   * that support Amazon EBS encryption. If you create a volume from a snapshot, you cannot specify
   * an encryption value.
   */
  encrypted?: boolean;
  /**
   * The identifier (key ID, key alias, key ARN, or alias ARN) of the customer managed KMS key to
   * use for Amazon EBS encryption.
   */
  kmsKeyId?: string;
  /**
   * The free space guaranteed on the root volume, in GiB. AgentCore adds the operating system
   * overhead on top of this value. The default is 8 GiB.
   */
  freeSpaceGiB?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rootVolumeConfigurationSchema: Schema<RootVolumeConfiguration> =
  s.object<RootVolumeConfiguration>(
    {
      volumeType: s.optional(s.lazy(() => volumeTypeSchema)),
      iops: s.optional(s.int()),
      throughput: s.optional(s.int()),
      encrypted: s.optional(s.boolean()),
      kmsKeyId: s.optional(s.string()),
      freeSpaceGiB: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
