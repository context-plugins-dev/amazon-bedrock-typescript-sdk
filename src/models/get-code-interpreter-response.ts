import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { certificateSchema, type Certificate } from "./certificate.js";
import {
  codeInterpreterNetworkConfigurationSchema,
  type CodeInterpreterNetworkConfiguration,
} from "./code-interpreter-network-configuration.js";
import {
  statusAmazonBedrockCodeInterpretersApiSchema,
  type StatusAmazonBedrockCodeInterpretersApi,
} from "./status-amazon-bedrock-code-interpreters-api.js";
import {
  toolsFileSystemConfigurationSchema,
  type ToolsFileSystemConfiguration,
} from "./tools-file-system-configuration.js";

export type GetCodeInterpreterResponse = {
  /** The unique identifier of the code interpreter. */
  codeInterpreterId: string;
  /** The Amazon Resource Name (ARN) of the code interpreter. */
  codeInterpreterArn: string;
  /** The name of the code interpreter. */
  name: string;
  /** The description of the code interpreter. */
  description?: string;
  /** The IAM role ARN that provides permissions for the code interpreter. */
  executionRoleArn?: string;
  networkConfiguration: CodeInterpreterNetworkConfiguration;
  /** The current status of the code interpreter. */
  status: StatusAmazonBedrockCodeInterpretersApi;
  /** The list of certificates configured for the code interpreter. */
  certificates?: Certificate[];
  /**
   * The file system configurations mounted into the code interpreter. Each entry describes an
   * access point and its mount path.
   */
  filesystemConfigurations?: ToolsFileSystemConfiguration[];
  /** The reason for failure if the code interpreter is in a failed state. */
  failureReason?: string;
  /** The timestamp when the code interpreter was created. */
  createdAt: Date;
  /** The timestamp when the code interpreter was last updated. */
  lastUpdatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCodeInterpreterResponseSchema: Schema<GetCodeInterpreterResponse> =
  s.object<GetCodeInterpreterResponse>(
    {
      codeInterpreterId: s.string(),
      codeInterpreterArn: s.string(),
      name: s.string(),
      description: s.optional(s.string()),
      executionRoleArn: s.optional(s.string()),
      networkConfiguration: codeInterpreterNetworkConfigurationSchema,
      status: statusAmazonBedrockCodeInterpretersApiSchema,
      certificates: s.optional(s.array(s.lazy(() => certificateSchema))),
      filesystemConfigurations: s.optional(s.array(s.lazy(() => toolsFileSystemConfigurationSchema))),
      failureReason: s.optional(s.string()),
      createdAt: s.dateTime(),
      lastUpdatedAt: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
