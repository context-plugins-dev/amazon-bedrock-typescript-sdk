import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The role that the message belongs to. */
export const RoleAmazonBedrockFlowsApi = {
  User: "user",
  Assistant: "assistant",
} as const;
export type RoleAmazonBedrockFlowsApi =
  | (typeof RoleAmazonBedrockFlowsApi)[keyof typeof RoleAmazonBedrockFlowsApi]
  | (string & {});

export const roleAmazonBedrockFlowsApiSchema: EnumSchema<RoleAmazonBedrockFlowsApi> =
  s.enumOf<RoleAmazonBedrockFlowsApi>(RoleAmazonBedrockFlowsApi);
