import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of synchronization to use for keeping the record metadata up to date from an external
 * source. Possible values include FROM_URL and NONE.
 */
export const SynchronizationTypeRegistriesRecordsRequest = {
  Url: "URL",
} as const;
export type SynchronizationTypeRegistriesRecordsRequest =
  | (typeof SynchronizationTypeRegistriesRecordsRequest)[keyof typeof SynchronizationTypeRegistriesRecordsRequest]
  | (string & {});

export const synchronizationTypeRegistriesRecordsRequestSchema: EnumSchema<SynchronizationTypeRegistriesRecordsRequest> =
  s.enumOf<SynchronizationTypeRegistriesRecordsRequest>(SynchronizationTypeRegistriesRecordsRequest);
