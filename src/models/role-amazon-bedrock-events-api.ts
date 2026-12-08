import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The role of the participant in the conversation (for example, "user" or "assistant"). */
export const RoleAmazonBedrockEventsApi = {
  Assistant: "ASSISTANT",
  User: "USER",
  Tool: "TOOL",
  Other: "OTHER",
} as const;
export type RoleAmazonBedrockEventsApi =
  | (typeof RoleAmazonBedrockEventsApi)[keyof typeof RoleAmazonBedrockEventsApi]
  | (string & {});

export const roleAmazonBedrockEventsApiSchema: EnumSchema<RoleAmazonBedrockEventsApi> =
  s.enumOf<RoleAmazonBedrockEventsApi>(RoleAmazonBedrockEventsApi);
