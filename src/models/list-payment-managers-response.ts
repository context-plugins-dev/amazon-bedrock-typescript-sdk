import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { paymentManagerSummarySchema, type PaymentManagerSummary } from "./payment-manager-summary.js";

export type ListPaymentManagersResponse = {
  /**
   * The list of payment manager summaries. For details about the fields in each summary, see the
   * PaymentManagerSummary data type.
   */
  paymentManagers: PaymentManagerSummary[];
  /**
   * If the total number of results is greater than the maxResults value provided in the request,
   * use this token when making another request in the nextToken field to return the next batch of
   * results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPaymentManagersResponseSchema: Schema<ListPaymentManagersResponse> =
  s.object<ListPaymentManagersResponse>(
    {
      paymentManagers: s.array(s.lazy(() => paymentManagerSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
