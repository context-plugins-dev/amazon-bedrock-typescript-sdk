import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  protocolKnowledgebasesVpcconfigurationsRequestSchema,
  type ProtocolKnowledgebasesVpcconfigurationsRequest,
} from "./protocol-knowledgebases-vpcconfigurations-request.js";
import {
  resolutionModeKnowledgebasesVpcconfigurationsRequestSchema,
  type ResolutionModeKnowledgebasesVpcconfigurationsRequest,
} from "./resolution-mode-knowledgebases-vpcconfigurations-request.js";

export type KnowledgebasesVpcconfigurationsRequest = {
  /**
   * A unique, case-sensitive identifier to ensure that the operation completes no more than one
   * time. If this token matches a previous request, the service ignores the request but does not
   * return an error.
   */
  clientToken?: string;
  /** The identifier of the VPC that the knowledge base connects through to reach the resource. */
  vpcId: string;
  /**
   * The subnets, in the VPC identified by vpcId, that the knowledge base uses to connect to the
   * resource.
   */
  subnetIds: string[];
  /**
   * The private IPv4 address or DNS name of the resource you want the knowledge base to reach. The
   * target must be privately reachable from inside your VPC, such as an internal load balancer or a
   * private IP. The following are not supported: Internet-facing endpoints Loopback addresses
   * Link-local addresses Wildcard addresses Multicast addresses IPv6 literals
   */
  resourceTarget: string;
  /** The port on which to reach the resource. */
  port: number;
  /**
   * The protocol used to connect to the resource. Specify HTTP for plaintext or HTTPS for TLS. When
   * you specify HTTPS, you must also provide tlsServerName.
   */
  protocol: ProtocolKnowledgebasesVpcconfigurationsRequest;
  /**
   * Controls how a domain-name resourceTarget is resolved. This applies only when the target is a
   * domain name; it has no effect for IP-address targets, which have no name to resolve. In all
   * cases the resolved address must be reachable from inside your VPC. Valid values: IN_VPC
   * (default, recommended) – The target domain name is resolved privately, using the DNS resolvers
   * of the VPC, such as private Route 53 hosted zones or on-premises DNS reachable from the VPC.
   * Use this for targets that are private to your VPC, such as internal load balancers, private
   * hosted-zone names, or on-premises hosts. PUBLI
   */
  resolutionMode: ResolutionModeKnowledgebasesVpcconfigurationsRequest;
  /**
   * An optional HTTP Host header value to send when invoking the resource. Set this only if your
   * resource (or an upstream router or ingress) routes by the Host header and that host differs
   * from the target. This setting is independent of tlsServerName.
   */
  hostHeader?: string;
  /**
   * The expected TLS server name. The service matches this value against the Subject Alternative
   * Names on your resource's TLS certificate during invocation. This field is required when
   * protocol is HTTPS. Set it to a hostname on your certificate, such as app.internal.example.com.
   * You can use a single leftmost wildcard, such as *.example.com. The value must be a hostname
   * without a port.
   */
  tlsServerName?: string;
  /**
   * An optional human-readable name for the VPC configuration. If you don't specify a name, the VPC
   * configuration has no name.
   */
  name?: string;
  /**
   * An optional description of the VPC configuration. If you don't specify a description, the VPC
   * configuration has no description.
   */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const knowledgebasesVpcconfigurationsRequestSchema: Schema<KnowledgebasesVpcconfigurationsRequest> =
  s.object<KnowledgebasesVpcconfigurationsRequest>(
    {
      clientToken: s.optional(s.string()),
      vpcId: s.string(),
      subnetIds: s.array(s.string()),
      resourceTarget: s.string(),
      port: s.int(),
      protocol: protocolKnowledgebasesVpcconfigurationsRequestSchema,
      resolutionMode: resolutionModeKnowledgebasesVpcconfigurationsRequestSchema,
      hostHeader: s.optional(s.string()),
      tlsServerName: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
