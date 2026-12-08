import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Publish synchronization state. Only authoritative when status is ACTIVE. MODIFIED indicates DRAFT
 * has unpublished changes. UNMODIFIED indicates DRAFT matches the latest published version.
 */
export const DraftStatusGetDatasetResponse = {
  Modified: "MODIFIED",
  Unmodified: "UNMODIFIED",
} as const;
export type DraftStatusGetDatasetResponse =
  | (typeof DraftStatusGetDatasetResponse)[keyof typeof DraftStatusGetDatasetResponse]
  | (string & {});

export const draftStatusGetDatasetResponseSchema: EnumSchema<DraftStatusGetDatasetResponse> =
  s.enumOf<DraftStatusGetDatasetResponse>(DraftStatusGetDatasetResponse);
