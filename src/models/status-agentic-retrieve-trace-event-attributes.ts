import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the current step. */
export const StatusAgenticRetrieveTraceEventAttributes = {
  InProgress: "IN_PROGRESS",
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
} as const;
export type StatusAgenticRetrieveTraceEventAttributes =
  | (typeof StatusAgenticRetrieveTraceEventAttributes)[keyof typeof StatusAgenticRetrieveTraceEventAttributes]
  | (string & {});

export const statusAgenticRetrieveTraceEventAttributesSchema: EnumSchema<StatusAgenticRetrieveTraceEventAttributes> =
  s.enumOf<StatusAgenticRetrieveTraceEventAttributes>(StatusAgenticRetrieveTraceEventAttributes);
