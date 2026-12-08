import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { paymentSessionSummarySchema, type PaymentSessionSummary } from "./payment-session-summary.js";

export type ListPaymentSessionsResponse = {
  /** List of payment session summaries matching the request criteria. */
  paymentSessions: PaymentSessionSummary[];
  /** Token for pagination to retrieve the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPaymentSessionsResponseSchema: Schema<ListPaymentSessionsResponse> =
  s.object<ListPaymentSessionsResponse>(
    {
      paymentSessions: s.array(s.lazy(() => paymentSessionSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
