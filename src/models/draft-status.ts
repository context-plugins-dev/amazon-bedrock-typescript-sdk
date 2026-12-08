import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Publish synchronization state. Only authoritative when status is ACTIVE. */
export const DraftStatus = {
  Modified: "MODIFIED",
  Unmodified: "UNMODIFIED",
} as const;
export type DraftStatus = (typeof DraftStatus)[keyof typeof DraftStatus] | (string & {});

export const draftStatusSchema: EnumSchema<DraftStatus> = s.enumOf<DraftStatus>(DraftStatus);
