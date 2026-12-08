import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the flow execution. Flow executions time out after 24 hours. */
export const StatusAmazonBedrockExecutionsApi = {
  Running: "Running",
  Succeeded: "Succeeded",
  Failed: "Failed",
  TimedOut: "TimedOut",
  Aborted: "Aborted",
} as const;
export type StatusAmazonBedrockExecutionsApi =
  | (typeof StatusAmazonBedrockExecutionsApi)[keyof typeof StatusAmazonBedrockExecutionsApi]
  | (string & {});

export const statusAmazonBedrockExecutionsApiSchema: EnumSchema<StatusAmazonBedrockExecutionsApi> =
  s.enumOf<StatusAmazonBedrockExecutionsApi>(StatusAmazonBedrockExecutionsApi);
