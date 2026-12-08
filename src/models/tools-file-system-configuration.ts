import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { efsConfigurationSchema, type EfsConfiguration } from "./efs-configuration.js";
import { s3FilesConfigurationSchema, type S3FilesConfiguration } from "./s3-files-configuration.js";

/** Exactly one member is set. */
export type ToolsFileSystemConfiguration = {
  s3FilesConfiguration?: S3FilesConfiguration;
  efsConfiguration?: EfsConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const toolsFileSystemConfigurationSchema: Schema<ToolsFileSystemConfiguration> =
  s.object<ToolsFileSystemConfiguration>(
    {
      s3FilesConfiguration: s.optional(s.lazy(() => s3FilesConfigurationSchema)),
      efsConfiguration: s.optional(s.lazy(() => efsConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
