import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of this payment instrument. */
export const StatusAmazonBedrockPaymentsApi = {
  Initiated: "INITIATED",
  Active: "ACTIVE",
  Failed: "FAILED",
  Deleted: "DELETED",
  Blocked: "BLOCKED",
} as const;
export type StatusAmazonBedrockPaymentsApi =
  | (typeof StatusAmazonBedrockPaymentsApi)[keyof typeof StatusAmazonBedrockPaymentsApi]
  | (string & {});

export const statusAmazonBedrockPaymentsApiSchema: EnumSchema<StatusAmazonBedrockPaymentsApi> =
  s.enumOf<StatusAmazonBedrockPaymentsApi>(StatusAmazonBedrockPaymentsApi);
