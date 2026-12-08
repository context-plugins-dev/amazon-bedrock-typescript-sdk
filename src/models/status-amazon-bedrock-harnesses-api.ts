import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the harness. */
export const StatusAmazonBedrockHarnessesApi = {
  Creating: "CREATING",
  CreateFailed: "CREATE_FAILED",
  Updating: "UPDATING",
  UpdateFailed: "UPDATE_FAILED",
  Ready: "READY",
  Deleting: "DELETING",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusAmazonBedrockHarnessesApi =
  | (typeof StatusAmazonBedrockHarnessesApi)[keyof typeof StatusAmazonBedrockHarnessesApi]
  | (string & {});

export const statusAmazonBedrockHarnessesApiSchema: EnumSchema<StatusAmazonBedrockHarnessesApi> =
  s.enumOf<StatusAmazonBedrockHarnessesApi>(StatusAmazonBedrockHarnessesApi);
