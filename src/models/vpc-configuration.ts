import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { protocolSchema, type Protocol } from "./protocol.js";
import { resolutionModeSchema, type ResolutionMode } from "./resolution-mode.js";
import { statusVariantJpmgtqSchema, type StatusVariantJpmgtq } from "./status-variant-jpmgtq.js";

export type VpcConfiguration = {
  /** The unique identifier of the VPC configuration. */
  vpcConfigurationId: string;
  /** The current lifecycle status of the VPC configuration. */
  status: StatusVariantJpmgtq;
  /**
   * Additional detail about the current status, such as the cause of a CREATE_FAILED or
   * DELETE_FAILED status.
   */
  statusMessage?: string;
  /** The identifier of the VPC that the knowledge base connects through to reach the resource. */
  vpcId: string;
  /** The subnets that the knowledge base uses to connect to the resource. */
  subnetIds: string[];
  /** The private IPv4 address or DNS name of the resource. */
  resourceTarget: string;
  /** The port on which the resource is reached. */
  port: number;
  /** The protocol used to connect to the resource. */
  protocol: Protocol;
  /** Specifies how the resource target is resolved. */
  resolutionMode: ResolutionMode;
  /** The HTTP Host header value sent when invoking the resource, if configured. */
  hostHeader?: string;
  /**
   * The expected TLS server name that the service matches against the Subject Alternative Names on
   * the resource's TLS certificate. Present when protocol is HTTPS.
   */
  tlsServerName?: string;
  /** The human-readable name of the VPC configuration, if provided. */
  name?: string;
  /** The description of the VPC configuration, if provided. */
  description?: string;
  /** The time at which the VPC configuration was created. */
  createdAt: Date;
  /** The time at which the VPC configuration was last updated. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcConfigurationSchema: Schema<VpcConfiguration> = s.object<VpcConfiguration>(
  {
    vpcConfigurationId: s.string(),
    status: statusVariantJpmgtqSchema,
    statusMessage: s.optional(s.string()),
    vpcId: s.string(),
    subnetIds: s.array(s.string()),
    resourceTarget: s.string(),
    port: s.int(),
    protocol: protocolSchema,
    resolutionMode: resolutionModeSchema,
    hostHeader: s.optional(s.string()),
    tlsServerName: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
