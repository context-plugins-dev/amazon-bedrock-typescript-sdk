import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { certificateSchema, type Certificate } from "./certificate.js";
import {
  toolsFileSystemConfigurationSchema,
  type ToolsFileSystemConfiguration,
} from "./tools-file-system-configuration.js";

export type CodeInterpretersSessionsStartRequest = {
  /**
   * The name of the code interpreter session. This name helps you identify and manage the session.
   * The name does not need to be unique.
   */
  name?: string;
  /**
   * The duration in seconds (time-to-live) after which the session automatically terminates,
   * regardless of ongoing activity. Defaults to 900 seconds (15 minutes). Recommended minimum: 60
   * seconds. Maximum allowed: 28,800 seconds (8 hours).
   */
  sessionTimeoutSeconds?: number;
  /** A list of certificates to install in the code interpreter session. */
  certificates?: Certificate[];
  /**
   * The file system configurations to mount into the code interpreter session. Use these
   * configurations to mount your own Amazon Simple Storage Service (Amazon S3) Files or Amazon
   * Elastic File System (Amazon EFS) access points. Your session can then read and write your data.
   * If you don't specify this field, no additional file systems are mounted.
   */
  filesystemConfigurations?: ToolsFileSystemConfiguration[];
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If this token matches a previous request, Amazon Bedrock AgentCore ignores the request,
   * but does not return an error. This parameter helps prevent the creation of duplicate sessions
   * if there are temporary network issues.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codeInterpretersSessionsStartRequestSchema: Schema<CodeInterpretersSessionsStartRequest> =
  s.object<CodeInterpretersSessionsStartRequest>(
    {
      name: s.optional(s.string()),
      sessionTimeoutSeconds: s.optional(s.int()),
      certificates: s.optional(s.array(s.lazy(() => certificateSchema))),
      filesystemConfigurations: s.optional(s.array(s.lazy(() => toolsFileSystemConfigurationSchema))),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
