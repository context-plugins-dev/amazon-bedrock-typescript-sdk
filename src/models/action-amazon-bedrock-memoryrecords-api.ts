import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The action to apply to the existing record expiry configuration. Set to REMOVE to remove a
 * previously configured expiry so that the records no longer expire. This value does not apply when
 * creating records.
 */
export const ActionAmazonBedrockMemoryrecordsApi = {
  Remove: "REMOVE",
} as const;
export type ActionAmazonBedrockMemoryrecordsApi =
  | (typeof ActionAmazonBedrockMemoryrecordsApi)[keyof typeof ActionAmazonBedrockMemoryrecordsApi]
  | (string & {});

export const actionAmazonBedrockMemoryrecordsApiSchema: EnumSchema<ActionAmazonBedrockMemoryrecordsApi> =
  s.enumOf<ActionAmazonBedrockMemoryrecordsApi>(ActionAmazonBedrockMemoryrecordsApi);
