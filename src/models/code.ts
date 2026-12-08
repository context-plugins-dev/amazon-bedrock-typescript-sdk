import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Stable, machine-readable classification by fault attribution. Valid values: CONTENT_REJECTED –
 * The review rejected the named field's content; revise the text and resubmit. CLIENT_ERROR – The
 * review could not run for a customer-side reason, for example the customer managed AWS KMS key
 * could not be used; fix the configuration and resubmit. INTERNAL_ERROR – The review could not
 * complete due to a service fault; retry the create or update. New values may be added over time;
 * your client should tolerate values it does not recognize and treat them as a failure.
 */
export const Code = {
  ContentRejected: "CONTENT_REJECTED",
  ClientError: "CLIENT_ERROR",
  InternalError: "INTERNAL_ERROR",
} as const;
export type Code = (typeof Code)[keyof typeof Code] | (string & {});

export const codeSchema: EnumSchema<Code> = s.enumOf<Code>(Code);
