import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusVariantGnprsaSchema, type StatusVariantGnprsa } from "./status-variant-gnprsa.js";

export type FlowSummary = {
  /** The name of the flow. */
  name: string;
  /** A description of the flow. */
  description?: string;
  /** The unique identifier of the flow. */
  id: string;
  /** The Amazon Resource Name (ARN) of the flow. */
  arn: string;
  /**
   * The status of the flow. The following statuses are possible: NotPrepared – The flow has been
   * created or updated, but hasn't been prepared. If you just created the flow, you can't test it.
   * If you updated the flow, the DRAFT version won't contain the latest changes for testing. Send a
   * PrepareFlow request to package the latest changes into the DRAFT version. Preparing – The flow
   * is being prepared so that the DRAFT version contains the latest changes for testing. Prepared –
   * The flow is prepared and the DRAFT version contains the latest changes for testing. Failed –
   * The last API operation that you
   */
  status: StatusVariantGnprsa;
  /** The time at which the flow was created. */
  createdAt: Date;
  /** The time at which the flow was last updated. */
  updatedAt: Date;
  /** The latest version of the flow. */
  version: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowSummarySchema: Schema<FlowSummary> = s.object<FlowSummary>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    id: s.string(),
    arn: s.string(),
    status: statusVariantGnprsaSchema,
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    version: s.string(),
  },
  { additionalProperties: s.json() },
);
