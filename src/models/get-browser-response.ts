import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentcoreControlBrowserEnterprisePolicySchema,
  type BedrockAgentcoreControlBrowserEnterprisePolicy,
} from "./bedrock-agentcore-control-browser-enterprise-policy.js";
import {
  browserNetworkConfigurationSchema,
  type BrowserNetworkConfiguration,
} from "./browser-network-configuration.js";
import {
  browserSigningConfigOutputSchema,
  type BrowserSigningConfigOutput,
} from "./browser-signing-config-output.js";
import { certificateSchema, type Certificate } from "./certificate.js";
import { recordingConfigSchema, type RecordingConfig } from "./recording-config.js";
import {
  statusAmazonBedrockBrowsersApiSchema,
  type StatusAmazonBedrockBrowsersApi,
} from "./status-amazon-bedrock-browsers-api.js";
import {
  toolsFileSystemConfigurationSchema,
  type ToolsFileSystemConfiguration,
} from "./tools-file-system-configuration.js";

export type GetBrowserResponse = {
  /** The unique identifier of the browser. */
  browserId: string;
  /** The Amazon Resource Name (ARN) of the browser. */
  browserArn: string;
  /** The name of the browser. */
  name: string;
  /** The description of the browser. */
  description?: string;
  /** The IAM role ARN that provides permissions for the browser. */
  executionRoleArn?: string;
  networkConfiguration: BrowserNetworkConfiguration;
  recording?: RecordingConfig;
  browserSigning?: BrowserSigningConfigOutput;
  /** The list of enterprise policy files configured for the browser. */
  enterprisePolicies?: BedrockAgentcoreControlBrowserEnterprisePolicy[];
  /** The list of certificates configured for the browser. */
  certificates?: Certificate[];
  /**
   * The file system configurations mounted into the browser. Each entry describes an access point
   * and its mount path.
   */
  filesystemConfigurations?: ToolsFileSystemConfiguration[];
  /** The current status of the browser. */
  status: StatusAmazonBedrockBrowsersApi;
  /** The reason for failure if the browser is in a failed state. */
  failureReason?: string;
  /** The timestamp when the browser was created. */
  createdAt: Date;
  /** The timestamp when the browser was last updated. */
  lastUpdatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBrowserResponseSchema: Schema<GetBrowserResponse> = s.object<GetBrowserResponse>(
  {
    browserId: s.string(),
    browserArn: s.string(),
    name: s.string(),
    description: s.optional(s.string()),
    executionRoleArn: s.optional(s.string()),
    networkConfiguration: browserNetworkConfigurationSchema,
    recording: s.optional(s.lazy(() => recordingConfigSchema)),
    browserSigning: s.optional(s.lazy(() => browserSigningConfigOutputSchema)),
    enterprisePolicies: s.optional(
      s.array(s.lazy(() => bedrockAgentcoreControlBrowserEnterprisePolicySchema)),
    ),
    certificates: s.optional(s.array(s.lazy(() => certificateSchema))),
    filesystemConfigurations: s.optional(s.array(s.lazy(() => toolsFileSystemConfigurationSchema))),
    status: statusAmazonBedrockBrowsersApiSchema,
    failureReason: s.optional(s.string()),
    createdAt: s.dateTime(),
    lastUpdatedAt: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
