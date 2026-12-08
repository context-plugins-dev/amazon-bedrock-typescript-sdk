import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusRotatePaymentConnectorCredentialsResponseSchema,
  type StatusRotatePaymentConnectorCredentialsResponse,
} from "./status-rotate-payment-connector-credentials-response.js";

export type RotatePaymentConnectorCredentialsResponse = {
  /** The unique identifier of the payment connector. */
  paymentConnectorId: string;
  /** The unique identifier of the parent payment manager. */
  paymentManagerId: string;
  /**
   * The timestamp when the payment connector was last updated, which is when the rotation
   * completed.
   */
  lastUpdatedAt: Date;
  /** The current status of the payment connector, which is READY after a successful rotation. */
  status: StatusRotatePaymentConnectorCredentialsResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rotatePaymentConnectorCredentialsResponseSchema: Schema<RotatePaymentConnectorCredentialsResponse> =
  s.object<RotatePaymentConnectorCredentialsResponse>(
    {
      paymentConnectorId: s.string(),
      paymentManagerId: s.string(),
      lastUpdatedAt: s.dateTime(),
      status: statusRotatePaymentConnectorCredentialsResponseSchema,
    },
    { additionalProperties: s.json() },
  );
