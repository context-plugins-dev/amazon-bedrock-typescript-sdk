import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { volumeTypeSchema, type VolumeType } from "./volume-type.js";

export type EbsVolumeConfiguration = {
  /**
   * The logical name of the volume. Use this name to reference the volume when you mount it into an
   * agent runtime.
   */
  name: string;
  /** The size of the volume, in GiB. */
  sizeGiB: number;
  /** The Amazon EBS volume type. If you do not specify a type, the default is gp3. */
  volumeType?: VolumeType;
  /** The number of IOPS to provision. Valid only for gp3, io1, and io2 volumes. */
  iops?: number;
  /** The throughput, in MiB/s. Valid only for gp3 volumes. */
  throughput?: number;
  /**
   * Specifies whether to encrypt the volume. If true, the service encrypts the volume with the KMS
   * key that you specify in kmsKeyId, or the default KMS key for Amazon EBS if you do not specify
   * one. The default is true.
   */
  encrypted?: boolean;
  /** The identifier of the KMS key to use for encryption. */
  kmsKeyId?: string;
  /**
   * An optional Amazon EBS snapshot ID. If provided, the volume is initialized from this snapshot
   * the first time it is created. On subsequent restarts, the existing volume is used and the
   * snapshot is ignored.
   */
  snapshotId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ebsVolumeConfigurationSchema: Schema<EbsVolumeConfiguration> = s.object<EbsVolumeConfiguration>(
  {
    name: s.string(),
    sizeGiB: s.int(),
    volumeType: s.optional(s.lazy(() => volumeTypeSchema)),
    iops: s.optional(s.int()),
    throughput: s.optional(s.int()),
    encrypted: s.optional(s.boolean()),
    kmsKeyId: s.optional(s.string()),
    snapshotId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
