import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { insightsFailureSignalSchema, type InsightsFailureSignal } from "./insights-failure-signal.js";

export type FailureSpanDetail = {
  /** The unique identifier of the span where the failure occurred. */
  spanId: string;
  /** The trace identifier associated with the failure span. */
  traceId: string;
  /** The failure signals detected in this span. */
  signals: InsightsFailureSignal[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failureSpanDetailSchema: Schema<FailureSpanDetail> = s.object<FailureSpanDetail>(
  {
    spanId: s.string(),
    traceId: s.string(),
    signals: s.array(s.lazy(() => insightsFailureSignalSchema)),
  },
  { additionalProperties: s.json() },
);
