import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The role of the message sender (e.g., user or assistant). */
export const RoleAmazonBedrockOperationsApi = {
  User: "user",
  Assistant: "assistant",
} as const;
export type RoleAmazonBedrockOperationsApi =
  | (typeof RoleAmazonBedrockOperationsApi)[keyof typeof RoleAmazonBedrockOperationsApi]
  | (string & {});

export const roleAmazonBedrockOperationsApiSchema: EnumSchema<RoleAmazonBedrockOperationsApi> =
  s.enumOf<RoleAmazonBedrockOperationsApi>(RoleAmazonBedrockOperationsApi);
