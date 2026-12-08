import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonBedrockSessionsApiSchema,
  type StatusAmazonBedrockSessionsApi,
} from "./status-amazon-bedrock-sessions-api.js";

export type MouseClickResult = {
  /** The status of the action execution. */
  status: StatusAmazonBedrockSessionsApi;
  /** The error message. Present only when the action failed. */
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mouseClickResultSchema: Schema<MouseClickResult> = s.object<MouseClickResult>(
  {
    status: statusAmazonBedrockSessionsApiSchema,
    error: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
