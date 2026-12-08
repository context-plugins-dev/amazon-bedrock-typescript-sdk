import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the code interpreter. */
export const StatusAmazonBedrockCodeInterpretersApi = {
  Creating: "CREATING",
  CreateFailed: "CREATE_FAILED",
  Ready: "READY",
  Deleting: "DELETING",
  DeleteFailed: "DELETE_FAILED",
  Deleted: "DELETED",
} as const;
export type StatusAmazonBedrockCodeInterpretersApi =
  | (typeof StatusAmazonBedrockCodeInterpretersApi)[keyof typeof StatusAmazonBedrockCodeInterpretersApi]
  | (string & {});

export const statusAmazonBedrockCodeInterpretersApiSchema: EnumSchema<StatusAmazonBedrockCodeInterpretersApi> =
  s.enumOf<StatusAmazonBedrockCodeInterpretersApi>(StatusAmazonBedrockCodeInterpretersApi);
