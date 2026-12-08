import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  modeDataRetentionRequestSchema,
  type ModeDataRetentionRequest,
} from "./mode-data-retention-request.js";

export type DataRetentionRequest = {
  /** The data retention mode to set for the account. */
  mode: ModeDataRetentionRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataRetentionRequestSchema: Schema<DataRetentionRequest> = s.object<DataRetentionRequest>(
  {
    mode: modeDataRetentionRequestSchema,
  },
  { additionalProperties: s.json() },
);
