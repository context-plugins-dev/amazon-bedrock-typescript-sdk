import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { certificateSchema, type Certificate } from "./certificate.js";
import {
  codeInterpreterNetworkConfigurationSchema,
  type CodeInterpreterNetworkConfiguration,
} from "./code-interpreter-network-configuration.js";
import {
  toolsFileSystemConfigurationSchema,
  type ToolsFileSystemConfiguration,
} from "./tools-file-system-configuration.js";

export type CodeInterpretersRequest = {
  /** The name of the code interpreter. The name must be unique within your account. */
  name: string;
  /** The description of the code interpreter. */
  description?: string;
  /**
   * The Amazon Resource Name (ARN) of the IAM role that provides permissions for the code
   * interpreter to access Amazon Web Services services.
   */
  executionRoleArn?: string;
  networkConfiguration: CodeInterpreterNetworkConfiguration;
  /** A list of certificates to install in the code interpreter. */
  certificates?: Certificate[];
  /**
   * The file system configurations to mount into the code interpreter. Use these configurations to
   * mount your own Amazon Simple Storage Service (Amazon S3) Files or Amazon Elastic File System
   * (Amazon EFS) access points. Your sessions can then access your data. If you don't specify this
   * field, no file systems are mounted.
   */
  filesystemConfigurations?: ToolsFileSystemConfiguration[];
  /**
   * A unique, case-sensitive identifier to ensure that the operation completes no more than one
   * time. If this token matches a previous request, Amazon Bedrock AgentCore ignores the request
   * but does not return an error.
   */
  clientToken?: string;
  /**
   * A map of tag keys and values to assign to the code interpreter. Tags enable you to categorize
   * your resources in different ways, for example, by purpose, owner, or environment.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codeInterpretersRequestSchema: Schema<CodeInterpretersRequest> =
  s.object<CodeInterpretersRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      executionRoleArn: s.optional(s.string()),
      networkConfiguration: codeInterpreterNetworkConfigurationSchema,
      certificates: s.optional(s.array(s.lazy(() => certificateSchema))),
      filesystemConfigurations: s.optional(s.array(s.lazy(() => toolsFileSystemConfigurationSchema))),
      clientToken: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
