import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the deletion. Always DELETED for successful hard delete. */
export const StatusDeletePaymentSessionResponse = {
  Active: "ACTIVE",
  Expired: "EXPIRED",
  Deleted: "DELETED",
} as const;
export type StatusDeletePaymentSessionResponse =
  | (typeof StatusDeletePaymentSessionResponse)[keyof typeof StatusDeletePaymentSessionResponse]
  | (string & {});

export const statusDeletePaymentSessionResponseSchema: EnumSchema<StatusDeletePaymentSessionResponse> =
  s.enumOf<StatusDeletePaymentSessionResponse>(StatusDeletePaymentSessionResponse);
