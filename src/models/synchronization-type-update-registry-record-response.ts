import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The synchronization type of the updated registry record. */
export const SynchronizationTypeUpdateRegistryRecordResponse = {
  Url: "URL",
} as const;
export type SynchronizationTypeUpdateRegistryRecordResponse =
  | (typeof SynchronizationTypeUpdateRegistryRecordResponse)[keyof typeof SynchronizationTypeUpdateRegistryRecordResponse]
  | (string & {});

export const synchronizationTypeUpdateRegistryRecordResponseSchema: EnumSchema<SynchronizationTypeUpdateRegistryRecordResponse> =
  s.enumOf<SynchronizationTypeUpdateRegistryRecordResponse>(SynchronizationTypeUpdateRegistryRecordResponse);
