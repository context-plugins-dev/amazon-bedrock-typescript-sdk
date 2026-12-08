import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  modePutAccountDataRetentionResponseSchema,
  type ModePutAccountDataRetentionResponse,
} from "./mode-put-account-data-retention-response.js";

export type PutAccountDataRetentionResponse = {
  /** The data retention mode set for the account. */
  mode: ModePutAccountDataRetentionResponse;
  /** The time at which the data retention mode was last updated. */
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putAccountDataRetentionResponseSchema: Schema<PutAccountDataRetentionResponse> =
  s.object<PutAccountDataRetentionResponse>(
    {
      mode: modePutAccountDataRetentionResponseSchema,
      updatedAt: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
