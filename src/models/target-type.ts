import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of location that targetId refers to. */
export const TargetType = {
  SpanId: "SPAN_ID",
  TraceId: "TRACE_ID",
  SpanName: "SPAN_NAME",
} as const;
export type TargetType = (typeof TargetType)[keyof typeof TargetType] | (string & {});

export const targetTypeSchema: EnumSchema<TargetType> = s.enumOf<TargetType>(TargetType);
