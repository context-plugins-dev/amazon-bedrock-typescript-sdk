import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The role of the message sender. */
export const RoleAmazonBedrockHarnessesApi = {
  User: "user",
  Assistant: "assistant",
} as const;
export type RoleAmazonBedrockHarnessesApi =
  | (typeof RoleAmazonBedrockHarnessesApi)[keyof typeof RoleAmazonBedrockHarnessesApi]
  | (string & {});

export const roleAmazonBedrockHarnessesApiSchema: EnumSchema<RoleAmazonBedrockHarnessesApi> =
  s.enumOf<RoleAmazonBedrockHarnessesApi>(RoleAmazonBedrockHarnessesApi);
