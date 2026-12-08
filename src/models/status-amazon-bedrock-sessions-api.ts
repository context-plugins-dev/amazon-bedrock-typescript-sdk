import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the action execution. */
export const StatusAmazonBedrockSessionsApi = {
  Success: "SUCCESS",
  Failed: "FAILED",
} as const;
export type StatusAmazonBedrockSessionsApi =
  | (typeof StatusAmazonBedrockSessionsApi)[keyof typeof StatusAmazonBedrockSessionsApi]
  | (string & {});

export const statusAmazonBedrockSessionsApiSchema: EnumSchema<StatusAmazonBedrockSessionsApi> =
  s.enumOf<StatusAmazonBedrockSessionsApi>(StatusAmazonBedrockSessionsApi);
