import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { endpointIpAddressTypeSchema, type EndpointIpAddressType } from "./endpoint-ip-address-type.js";

export type ManagedVpcResource = {
  /** The ID of the VPC that contains your private resource. */
  vpcIdentifier: string;
  /** The subnet IDs within the VPC where the VPC Lattice resource gateway is placed. */
  subnetIds: string[];
  /** The IP address type for the resource configuration endpoint. */
  endpointIpAddressType: EndpointIpAddressType;
  /**
   * The security group IDs to associate with the VPC Lattice resource gateway. If not specified,
   * the default security group for the VPC is used.
   */
  securityGroupIds?: string[];
  /** Tags to apply to the managed VPC Lattice resource gateway. */
  tags?: Record<string, string>;
  /**
   * An intermediate domain to use as the resource configuration endpoint instead of the actual
   * target domain. Use this when you want to route traffic through an intermediate component such
   * as a VPC endpoint or internal load balancer. For more information, see
   * xref:lattice-vpc-egress-routing-domain[Route traffic through an intermediate domain].
   */
  routingDomain?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedVpcResourceSchema: Schema<ManagedVpcResource> = s.object<ManagedVpcResource>(
  {
    vpcIdentifier: s.string(),
    subnetIds: s.array(s.string()),
    endpointIpAddressType: endpointIpAddressTypeSchema,
    securityGroupIds: s.optional(s.array(s.string())),
    tags: s.optional(s.record(s.string(), s.string())),
    routingDomain: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
