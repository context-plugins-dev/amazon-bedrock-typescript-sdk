import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The network mode for the browser. This field specifies how the browser connects to the network.
 */
export const NetworkMode = {
  Public: "PUBLIC",
  Vpc: "VPC",
} as const;
export type NetworkMode = (typeof NetworkMode)[keyof typeof NetworkMode] | (string & {});

export const networkModeSchema: EnumSchema<NetworkMode> = s.enumOf<NetworkMode>(NetworkMode);
