import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionAmazonBedrockMemoryrecordsApiSchema,
  type ActionAmazonBedrockMemoryrecordsApi,
} from "./action-amazon-bedrock-memoryrecords-api.js";

/** Exactly one member is set. */
export type RecordExpirySpecification = {
  /**
   * The duration, in days, after which the records in this request expire. The minimum is 31 days.
   */
  recordExpiryDurationDays?: number;
  /**
   * The action to apply to the existing record expiry configuration. Set to REMOVE to remove a
   * previously configured expiry so that the records no longer expire. This value does not apply
   * when creating records.
   */
  action?: ActionAmazonBedrockMemoryrecordsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recordExpirySpecificationSchema: Schema<RecordExpirySpecification> =
  s.object<RecordExpirySpecification>(
    {
      recordExpiryDurationDays: s.optional(s.int()),
      action: s.optional(s.lazy(() => actionAmazonBedrockMemoryrecordsApiSchema)),
    },
    { additionalProperties: s.json() },
  );
