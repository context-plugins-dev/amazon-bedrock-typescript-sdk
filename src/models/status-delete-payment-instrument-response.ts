import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the instrument after deletion. Always DELETED for successful soft delete. */
export const StatusDeletePaymentInstrumentResponse = {
  Initiated: "INITIATED",
  Active: "ACTIVE",
  Failed: "FAILED",
  Deleted: "DELETED",
  Blocked: "BLOCKED",
} as const;
export type StatusDeletePaymentInstrumentResponse =
  | (typeof StatusDeletePaymentInstrumentResponse)[keyof typeof StatusDeletePaymentInstrumentResponse]
  | (string & {});

export const statusDeletePaymentInstrumentResponseSchema: EnumSchema<StatusDeletePaymentInstrumentResponse> =
  s.enumOf<StatusDeletePaymentInstrumentResponse>(StatusDeletePaymentInstrumentResponse);
