import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { paymentConnectorSummarySchema, type PaymentConnectorSummary } from "./payment-connector-summary.js";

export type ListPaymentConnectorsResponse = {
  /**
   * The list of payment connector summaries. For details about the fields in each summary, see the
   * PaymentConnectorSummary data type.
   */
  paymentConnectors: PaymentConnectorSummary[];
  /**
   * If the total number of results is greater than the maxResults value provided in the request,
   * use this token when making another request in the nextToken field to return the next batch of
   * results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPaymentConnectorsResponseSchema: Schema<ListPaymentConnectorsResponse> =
  s.object<ListPaymentConnectorsResponse>(
    {
      paymentConnectors: s.array(s.lazy(() => paymentConnectorSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
