import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { paymentOutputSchema, type PaymentOutput } from "./payment-output.js";
import { paymentTypeSchema, type PaymentType } from "./payment-type.js";

export type ProcessPaymentResponse = {
  /** The unique identifier of the processed payment. */
  processPaymentId: string;
  /** The ARN of the payment manager. */
  paymentManagerArn: string;
  /** The ID of the payment session used. */
  paymentSessionId: string;
  /** The ID of the payment instrument used. */
  paymentInstrumentId: string;
  /** The type of payment processed. */
  paymentType: PaymentType;
  /** The status of the payment. @default "PROOF_GENERATED" */
  status?: "PROOF_GENERATED";
  /** Exactly one member is set. */
  paymentOutput: PaymentOutput;
  /** The timestamp when the payment was created. */
  createdAt: Date;
  /** The timestamp when the payment was last updated. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const processPaymentResponseSchema: Schema<ProcessPaymentResponse> = s.object<ProcessPaymentResponse>(
  {
    processPaymentId: s.string(),
    paymentManagerArn: s.string(),
    paymentSessionId: s.string(),
    paymentInstrumentId: s.string(),
    paymentType: paymentTypeSchema,
    status: s.defaulted(s.literal("PROOF_GENERATED"), "PROOF_GENERATED"),
    paymentOutput: paymentOutputSchema,
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
