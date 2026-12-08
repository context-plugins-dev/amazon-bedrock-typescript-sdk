import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  paymentInstrumentSummarySchema,
  type PaymentInstrumentSummary,
} from "./payment-instrument-summary.js";

export type ListPaymentInstrumentsResponse = {
  /** List of payment instrument summaries matching the request criteria. */
  paymentInstruments: PaymentInstrumentSummary[];
  /** Token for pagination to retrieve the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPaymentInstrumentsResponseSchema: Schema<ListPaymentInstrumentsResponse> =
  s.object<ListPaymentInstrumentsResponse>(
    {
      paymentInstruments: s.array(s.lazy(() => paymentInstrumentSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
