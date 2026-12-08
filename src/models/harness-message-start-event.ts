import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  roleAmazonBedrockHarnessesApiSchema,
  type RoleAmazonBedrockHarnessesApi,
} from "./role-amazon-bedrock-harnesses-api.js";

export type HarnessMessageStartEvent = {
  /** The role of the message sender. */
  role: RoleAmazonBedrockHarnessesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessMessageStartEventSchema: Schema<HarnessMessageStartEvent> =
  s.object<HarnessMessageStartEvent>(
    {
      role: roleAmazonBedrockHarnessesApiSchema,
    },
    { additionalProperties: s.json() },
  );
