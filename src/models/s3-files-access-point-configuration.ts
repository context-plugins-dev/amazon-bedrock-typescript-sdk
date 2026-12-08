import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3FilesAccessPointConfiguration = {
  /** The ARN of the S3 Files access point to mount into the AgentCore Runtime. */
  accessPointArn: string;
  /**
   * The mount path for the S3 Files access point inside the AgentCore Runtime. The path must be
   * under /mnt with exactly one subdirectory level (for example, /mnt/data).
   */
  mountPath: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3FilesAccessPointConfigurationSchema: Schema<S3FilesAccessPointConfiguration> =
  s.object<S3FilesAccessPointConfiguration>(
    {
      accessPointArn: s.string(),
      mountPath: s.string(),
    },
    { additionalProperties: s.json() },
  );
