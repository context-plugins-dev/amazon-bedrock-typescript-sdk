import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { browserEnterprisePolicySchema, type BrowserEnterprisePolicy } from "./browser-enterprise-policy.js";
import { browserExtensionSchema, type BrowserExtension } from "./browser-extension.js";
import {
  browserProfileConfigurationSchema,
  type BrowserProfileConfiguration,
} from "./browser-profile-configuration.js";
import { certificateSchema, type Certificate } from "./certificate.js";
import { proxyConfigurationSchema, type ProxyConfiguration } from "./proxy-configuration.js";
import {
  toolsFileSystemConfigurationSchema,
  type ToolsFileSystemConfiguration,
} from "./tools-file-system-configuration.js";
import { viewPortSchema, type ViewPort } from "./view-port.js";

export type BrowsersSessionsStartRequest = {
  /**
   * The name of the browser session. This name helps you identify and manage the session. The name
   * does not need to be unique.
   */
  name?: string;
  /**
   * The duration in seconds (time-to-live) after which the session automatically terminates,
   * regardless of ongoing activity. Defaults to 3600 seconds (1 hour). Recommended minimum: 60
   * seconds. Maximum allowed: 28,800 seconds (8 hours).
   */
  sessionTimeoutSeconds?: number;
  viewPort?: ViewPort;
  /** A list of browser extensions to load into the browser session. */
  extensions?: BrowserExtension[];
  profileConfiguration?: BrowserProfileConfiguration;
  proxyConfiguration?: ProxyConfiguration;
  /** A list of files containing enterprise policies for the browser. */
  enterprisePolicies?: BrowserEnterprisePolicy[];
  /** A list of certificates to install in the browser session. */
  certificates?: Certificate[];
  /**
   * The file system configurations to mount into the browser session. Use these configurations to
   * mount your own Amazon Simple Storage Service (Amazon S3) Files or Amazon Elastic File System
   * (Amazon EFS) access points. Your session can then read and write your data. If you don't
   * specify this field, no additional file systems are mounted.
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

export const browsersSessionsStartRequestSchema: Schema<BrowsersSessionsStartRequest> =
  s.object<BrowsersSessionsStartRequest>(
    {
      name: s.optional(s.string()),
      sessionTimeoutSeconds: s.optional(s.int()),
      viewPort: s.optional(s.lazy(() => viewPortSchema)),
      extensions: s.optional(s.array(s.lazy(() => browserExtensionSchema))),
      profileConfiguration: s.optional(s.lazy(() => browserProfileConfigurationSchema)),
      proxyConfiguration: s.optional(s.lazy(() => proxyConfigurationSchema)),
      enterprisePolicies: s.optional(s.array(s.lazy(() => browserEnterprisePolicySchema))),
      certificates: s.optional(s.array(s.lazy(() => certificateSchema))),
      filesystemConfigurations: s.optional(s.array(s.lazy(() => toolsFileSystemConfigurationSchema))),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
