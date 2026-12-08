import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EfsConfiguration = {
  /**
   * The Amazon Resource Name (ARN) of the Amazon Elastic File System (Amazon EFS) access point to
   * mount.
   */
  accessPointArn: string;
  /**
   * The absolute path within the session at which the access point is mounted, for example
   * /mnt/efs. Each mount path must be unique across all file system configurations in the session.
   */
  mountPath: string;
  /**
   * The Amazon Resource Name (ARN) of the Amazon Elastic File System (Amazon EFS) file system that
   * owns the access point.
   */
  fileSystemArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const efsConfigurationSchema: Schema<EfsConfiguration> = s.object<EfsConfiguration>(
  {
    accessPointArn: s.string(),
    mountPath: s.string(),
    fileSystemArn: s.string(),
  },
  { additionalProperties: s.json() },
);
