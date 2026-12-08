import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3FilesConfiguration = {
  /**
   * The Amazon Resource Name (ARN) of the Amazon Simple Storage Service (Amazon S3) Files access
   * point to mount.
   */
  accessPointArn: string;
  /**
   * The absolute path within the session at which the access point is mounted, for example
   * /mnt/s3data. Each mount path must be unique across all file system configurations in the
   * session.
   */
  mountPath: string;
  /**
   * The Amazon Resource Name (ARN) of the Amazon Simple Storage Service (Amazon S3) Files file
   * system that owns the access point.
   */
  fileSystemArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3FilesConfigurationSchema: Schema<S3FilesConfiguration> = s.object<S3FilesConfiguration>(
  {
    accessPointArn: s.string(),
    mountPath: s.string(),
    fileSystemArn: s.string(),
  },
  { additionalProperties: s.json() },
);
