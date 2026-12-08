import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The role that the message plays in the message. */
export const RoleAmazonBedrockConverseApi = {
  User: "user",
  Assistant: "assistant",
  System: "system",
} as const;
export type RoleAmazonBedrockConverseApi =
  | (typeof RoleAmazonBedrockConverseApi)[keyof typeof RoleAmazonBedrockConverseApi]
  | (string & {});

export const roleAmazonBedrockConverseApiSchema: EnumSchema<RoleAmazonBedrockConverseApi> =
  s.enumOf<RoleAmazonBedrockConverseApi>(RoleAmazonBedrockConverseApi);
