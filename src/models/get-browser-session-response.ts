import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { browserEnterprisePolicySchema, type BrowserEnterprisePolicy } from "./browser-enterprise-policy.js";
import { browserExtensionSchema, type BrowserExtension } from "./browser-extension.js";
import {
  browserProfileConfigurationSchema,
  type BrowserProfileConfiguration,
} from "./browser-profile-configuration.js";
import { browserSessionStreamSchema, type BrowserSessionStream } from "./browser-session-stream.js";
import { certificateSchema, type Certificate } from "./certificate.js";
import { proxyConfigurationSchema, type ProxyConfiguration } from "./proxy-configuration.js";
import { statusReadySchema, type StatusReady } from "./status-ready.js";
import {
  toolsFileSystemConfigurationSchema,
  type ToolsFileSystemConfiguration,
} from "./tools-file-system-configuration.js";
import { viewPortSchema, type ViewPort } from "./view-port.js";

export type GetBrowserSessionResponse = {
  /** The identifier of the browser. */
  browserIdentifier: string;
  /** The identifier of the browser session. */
  sessionId: string;
  /** The name of the browser session. */
  name?: string;
  /** The time at which the browser session was created. */
  createdAt: Date;
  viewPort?: ViewPort;
  /** The list of browser extensions that are configured in the browser session. */
  extensions?: BrowserExtension[];
  /** A list of files containing enterprise policies for the browser session. */
  enterprisePolicies?: BrowserEnterprisePolicy[];
  profileConfiguration?: BrowserProfileConfiguration;
  /** The timeout period for the browser session in seconds. */
  sessionTimeoutSeconds?: number;
  /**
   * The current status of the browser session. Possible values include ACTIVE, STOPPING, and
   * STOPPED.
   */
  status?: StatusReady;
  streams?: BrowserSessionStream;
  proxyConfiguration?: ProxyConfiguration;
  /** The list of certificates installed in the browser session. */
  certificates?: Certificate[];
  /**
   * The file system configurations for the browser session. Each entry describes an access point
   * and its mount path.
   */
  filesystemConfigurations?: ToolsFileSystemConfiguration[];
  /** The artifact containing the session replay information. */
  sessionReplayArtifact?: string;
  /** The time at which the browser session was last updated. */
  lastUpdatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBrowserSessionResponseSchema: Schema<GetBrowserSessionResponse> =
  s.object<GetBrowserSessionResponse>(
    {
      browserIdentifier: s.string(),
      sessionId: s.string(),
      name: s.optional(s.string()),
      createdAt: s.dateTime(),
      viewPort: s.optional(s.lazy(() => viewPortSchema)),
      extensions: s.optional(s.array(s.lazy(() => browserExtensionSchema))),
      enterprisePolicies: s.optional(s.array(s.lazy(() => browserEnterprisePolicySchema))),
      profileConfiguration: s.optional(s.lazy(() => browserProfileConfigurationSchema)),
      sessionTimeoutSeconds: s.optional(s.int()),
      status: s.optional(s.lazy(() => statusReadySchema)),
      streams: s.optional(s.lazy(() => browserSessionStreamSchema)),
      proxyConfiguration: s.optional(s.lazy(() => proxyConfigurationSchema)),
      certificates: s.optional(s.array(s.lazy(() => certificateSchema))),
      filesystemConfigurations: s.optional(s.array(s.lazy(() => toolsFileSystemConfigurationSchema))),
      sessionReplayArtifact: s.optional(s.string()),
      lastUpdatedAt: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
