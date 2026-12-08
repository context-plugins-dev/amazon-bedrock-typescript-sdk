import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetDataAutomationStatus = {
  AmazonBedrockKeystoneRuntimeServiceGetDataAutomationStatus:
    "AmazonBedrockKeystoneRuntimeService.GetDataAutomationStatus",
} as const;
export type XAmzTargetGetDataAutomationStatus =
  | (typeof XAmzTargetGetDataAutomationStatus)[keyof typeof XAmzTargetGetDataAutomationStatus]
  | (string & {});

export const xAmzTargetGetDataAutomationStatusSchema: EnumSchema<XAmzTargetGetDataAutomationStatus> =
  s.enumOf<XAmzTargetGetDataAutomationStatus>(XAmzTargetGetDataAutomationStatus);
