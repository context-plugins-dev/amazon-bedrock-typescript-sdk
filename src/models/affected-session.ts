import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failureSpanDetailSchema, type FailureSpanDetail } from "./failure-span-detail.js";

export type AffectedSession = {
  /** The unique identifier of the affected session. */
  sessionId: string;
  /** An explanation of how the failure manifested in this session. */
  explanation: string;
  /** The type of fix recommended for this failure. */
  fixType: string;
  /** The specific fix recommendation for this session. */
  recommendation: string;
  /** The list of spans where failures were detected in this session. */
  failureSpans: FailureSpanDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const affectedSessionSchema: Schema<AffectedSession> = s.object<AffectedSession>(
  {
    sessionId: s.string(),
    explanation: s.string(),
    fixType: s.string(),
    recommendation: s.string(),
    failureSpans: s.array(s.lazy(() => failureSpanDetailSchema)),
  },
  { additionalProperties: s.json() },
);
