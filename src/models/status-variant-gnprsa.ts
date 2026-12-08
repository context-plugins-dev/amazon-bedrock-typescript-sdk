import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the flow. The following statuses are possible: NotPrepared – The flow has been
 * created or updated, but hasn't been prepared. If you just created the flow, you can't test it. If
 * you updated the flow, the DRAFT version won't contain the latest changes for testing. Send a
 * PrepareFlow request to package the latest changes into the DRAFT version. Preparing – The flow is
 * being prepared so that the DRAFT version contains the latest changes for testing. Prepared – The
 * flow is prepared and the DRAFT version contains the latest changes for testing. Failed – The last
 * API operation that you
 */
export const StatusVariantGnprsa = {
  Failed: "Failed",
  Prepared: "Prepared",
  Preparing: "Preparing",
  NotPrepared: "NotPrepared",
} as const;
export type StatusVariantGnprsa =
  | (typeof StatusVariantGnprsa)[keyof typeof StatusVariantGnprsa]
  | (string & {});

export const statusVariantGnprsaSchema: EnumSchema<StatusVariantGnprsa> =
  s.enumOf<StatusVariantGnprsa>(StatusVariantGnprsa);
