import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contentSchema, type Content } from "./content.js";
import {
  roleAmazonBedrockEventsApiSchema,
  type RoleAmazonBedrockEventsApi,
} from "./role-amazon-bedrock-events-api.js";

export type Conversational = {
  /** Exactly one member is set. */
  content: Content;
  /** The role of the participant in the conversation (for example, "user" or "assistant"). */
  role: RoleAmazonBedrockEventsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conversationalSchema: Schema<Conversational> = s.object<Conversational>(
  {
    content: contentSchema,
    role: roleAmazonBedrockEventsApiSchema,
  },
  { additionalProperties: s.json() },
);
