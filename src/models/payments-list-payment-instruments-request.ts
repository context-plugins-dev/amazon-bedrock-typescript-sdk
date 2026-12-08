import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PaymentsListPaymentInstrumentsRequest = {
  /** The ARN of the payment manager that owns the payment instruments. */
  paymentManagerArn: string;
  /** The ID of the payment connector to filter by. */
  paymentConnectorId?: string;
  /** Token for pagination to retrieve the next set of results. */
  nextToken?: string;
  /** Maximum number of results to return in a single response. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paymentsListPaymentInstrumentsRequestSchema: Schema<PaymentsListPaymentInstrumentsRequest> =
  s.object<PaymentsListPaymentInstrumentsRequest>(
    {
      paymentManagerArn: s.string(),
      paymentConnectorId: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
