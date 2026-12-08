import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of synchronization used for this record. */
export const SynchronizationType = {
  Url: "URL",
} as const;
export type SynchronizationType =
  | (typeof SynchronizationType)[keyof typeof SynchronizationType]
  | (string & {});

export const synchronizationTypeSchema: EnumSchema<SynchronizationType> =
  s.enumOf<SynchronizationType>(SynchronizationType);
