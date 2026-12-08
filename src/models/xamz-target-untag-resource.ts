import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUntagResource = {
  AmazonBedrockKeystoneRuntimeServiceUntagResource: "AmazonBedrockKeystoneRuntimeService.UntagResource",
} as const;
export type XAmzTargetUntagResource =
  | (typeof XAmzTargetUntagResource)[keyof typeof XAmzTargetUntagResource]
  | (string & {});

export const xAmzTargetUntagResourceSchema: EnumSchema<XAmzTargetUntagResource> =
  s.enumOf<XAmzTargetUntagResource>(XAmzTargetUntagResource);
