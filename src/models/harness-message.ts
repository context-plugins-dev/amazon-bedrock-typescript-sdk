import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { harnessContentBlockSchema, type HarnessContentBlock } from "./harness-content-block.js";
import {
  roleAmazonBedrockHarnessesApiSchema,
  type RoleAmazonBedrockHarnessesApi,
} from "./role-amazon-bedrock-harnesses-api.js";

export type HarnessMessage = {
  /** The role of the message sender. */
  role: RoleAmazonBedrockHarnessesApi;
  /** The content blocks of the message. */
  content: HarnessContentBlock[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessMessageSchema: Schema<HarnessMessage> = s.object<HarnessMessage>(
  {
    role: roleAmazonBedrockHarnessesApiSchema,
    content: s.array(s.lazy(() => harnessContentBlockSchema)),
  },
  { additionalProperties: s.json() },
);
