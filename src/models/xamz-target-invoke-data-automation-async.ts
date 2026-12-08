import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetInvokeDataAutomationAsync = {
  AmazonBedrockKeystoneRuntimeServiceInvokeDataAutomationAsync:
    "AmazonBedrockKeystoneRuntimeService.InvokeDataAutomationAsync",
} as const;
export type XAmzTargetInvokeDataAutomationAsync =
  | (typeof XAmzTargetInvokeDataAutomationAsync)[keyof typeof XAmzTargetInvokeDataAutomationAsync]
  | (string & {});

export const xAmzTargetInvokeDataAutomationAsyncSchema: EnumSchema<XAmzTargetInvokeDataAutomationAsync> =
  s.enumOf<XAmzTargetInvokeDataAutomationAsync>(XAmzTargetInvokeDataAutomationAsync);
