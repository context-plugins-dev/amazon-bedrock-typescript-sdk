import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The IP address type for the resource configuration endpoint. */
export const EndpointIpAddressType = {
  Ipv4: "IPV4",
  Ipv6: "IPV6",
} as const;
export type EndpointIpAddressType =
  | (typeof EndpointIpAddressType)[keyof typeof EndpointIpAddressType]
  | (string & {});

export const endpointIpAddressTypeSchema: EnumSchema<EndpointIpAddressType> =
  s.enumOf<EndpointIpAddressType>(EndpointIpAddressType);
